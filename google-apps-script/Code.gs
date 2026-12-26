/**
 * Google Apps Script — Sinkronisasi Lifetime 2-Arah Roster SMPN 1 Noling
 * =========================================================================
 * CARA PASANG (1x saja, berlaku LIFETIME & GRATIS):
 * 1. Buka file Roster di Google Drive. Jika masih berformat .XLSX, klik:
 *    File -> Simpan sebagai Google Spreadsheet (Save as Google Sheets).
 * 2. Di Google Spreadsheet tersebut, klik menu: Ekstensi (Extensions) -> Apps Script.
 * 3. Hapus semua isi kode yang ada, lalu tempel (paste) seluruh kode ini.
 * 4. Klik "Terapkan" (Deploy) -> "Deployment baru" (New deployment).
 * 5. Pilih jenis: "Aplikasi web" (Web app).
 *    - Jalankan sebagai (Execute as): Saya (Me)
 *    - Yang memiliki akses (Who has access): Siapa saja (Anyone)
 * 6. Klik "Terapkan" (Deploy), izinkan akses, lalu salin "URL Aplikasi Web".
 * 7. Tempel URL tersebut di menu "Sinkronisasi Google Sheets" di Aplikasi Roster!
 */

function doGet(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheetParam = e && e.parameter && e.parameter.sheet ? e.parameter.sheet : "";
    var sheets = ss.getSheets();
    var sheetNames = sheets.map(function (s) { return s.getName(); });

    // Jika diminta daftar sheet + seluruh data
    var targetSheet = null;
    if (sheetParam) {
      targetSheet = ss.getSheetByName(sheetParam);
    }
    if (!targetSheet) {
      // Ambil sheet terakhir (biasanya revisi terbaru)
      targetSheet = sheets[sheets.length - 1];
    }

    var values = targetSheet.getRange("A1:AE70").getDisplayValues();
    var parsed = parseRosterSheetValues(values, targetSheet.getName());

    return jsonResponse({
      ok: true,
      spreadsheetId: ss.getId(),
      spreadsheetName: ss.getName(),
      activeSheet: targetSheet.getName(),
      sheetNames: sheetNames,
      syncedAt: new Date().toISOString(),
      data: parsed
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.toString() });
  }
}

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheetName = body.sheetName;
    var sheet = sheetName ? ss.getSheetByName(sheetName) : ss.getSheets()[ss.getSheets().length - 1];
    if (!sheet) {
      return jsonResponse({ ok: false, error: "Sheet tidak ditemukan: " + sheetName });
    }

    if (body.action === "updateCell") {
      // Kolom kelas E=5 (VII.1) sampai L=12 (IX.2)
      var row = Number(body.row);
      var col = Number(body.col); // 5..12
      var value = body.value || "";
      if (row < 9 || row > 62 || col < 5 || col > 12) {
        return jsonResponse({ ok: false, error: "Koordinat sel di luar tabel jadwal." });
      }
      sheet.getRange(row, col).setValue(value);
      return jsonResponse({
        ok: true,
        updated: { sheetName: sheet.getName(), row: row, col: col, value: value },
        syncedAt: new Date().toISOString()
      });
    }

    return jsonResponse({ ok: false, error: "Aksi tidak dikenal." });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.toString() });
  }
}

function parseRosterSheetValues(rows, sheetName) {
  // rows adalah array 0-indexed (rows[0] = baris 1, col 1 = B, col 2 = C, col 3 = D, col 4..11 = E..L)
  var classes = [];
  if (rows[7]) {
    for (var c = 4; c <= 11; c++) {
      classes.push((rows[7][c] || "").trim());
    }
  }

  // Parse daftar guru di M20:R28 (baris 20-28, index 19-27)
  var teachers = {};
  for (var r = 19; r <= 28; r++) {
    if (!rows[r]) continue;
    var leftCode = (rows[r][12] || "").trim(); // M
    var leftName = (rows[r][13] || "").trim(); // N
    var leftJp = Number(rows[r][14] || 0);     // O
    if (leftCode && leftName) {
      var lc = leftCode.length === 1 ? "0" + leftCode : leftCode;
      teachers[lc] = { code: lc, name: leftName, declaredJp: leftJp };
    }
    var rightCode = (rows[r][15] || "").trim(); // P
    var rightName = (rows[r][16] || "").trim(); // Q
    var rightJp = Number(rows[r][17] || 0);     // R
    if (rightCode && rightName) {
      var rc = rightCode.length === 1 ? "0" + rightCode : rightCode;
      teachers[rc] = { code: rc, name: rightName, declaredJp: rightJp };
    }
  }

  // Parse jadwal baris 9..62 (index 8..61)
  var schedule = [];
  var currentDay = "";
  for (var i = 8; i <= 61; i++) {
    if (!rows[i]) continue;
    var dayCell = (rows[i][1] || "").trim(); // B
    if (dayCell) currentDay = dayCell;
    var timeCell = (rows[i][2] || "").trim(); // C
    var jamCell = (rows[i][3] || "").trim();  // D
    var firstClassCell = (rows[i][4] || "").trim(); // E

    if (!timeCell && !jamCell && !firstClassCell) continue;

    // Deteksi baris khusus (Upacara, Istirahat, Sholat, SKJ, Jum'at Bersih, Agama Kristen)
    var upperJam = jamCell.toUpperCase();
    var upperFirst = firstClassCell.toUpperCase();
    if (upperJam.indexOf("UPACARA") !== -1) {
      schedule.push({ day: currentDay, time: timeCell, jam: "", type: "event", label: jamCell, row: i + 1 });
    } else if (upperFirst.indexOf("ISTIRAHAT") !== -1) {
      schedule.push({ day: currentDay, time: timeCell, jam: "", type: "break", label: firstClassCell, row: i + 1 });
    } else if (upperFirst.indexOf("SHOLAT") !== -1 || upperFirst.indexOf("PULANG") !== -1) {
      schedule.push({ day: currentDay, time: timeCell, jam: "-", type: "footer", label: firstClassCell, row: i + 1 });
    } else if (upperFirst.indexOf("SKJ") !== -1 || upperFirst.indexOf("JUM'AT BERSIH") !== -1 || upperFirst.indexOf("AGAMA KRISTEN") !== -1) {
      schedule.push({ day: currentDay, time: timeCell, jam: jamCell, type: "event", label: firstClassCell, row: i + 1 });
    } else if (i === 52 && currentDay === "JUM'AT" && !firstClassCell) {
      // Baris merge kedua Agama Kristen
      continue;
    } else {
      var cells = [];
      for (var k = 4; k <= 11; k++) {
        var raw = (rows[i][k] || "").trim().replace(/\s+/g, "");
        // Normalisasi kode guru 1 digit menjadi 2 digit, misal E.7 -> E.07
        var parts = raw.split(".");
        if (parts.length === 2 && parts[1].length === 1) {
          raw = parts[0].toUpperCase() + ".0" + parts[1];
        } else if (parts.length === 2) {
          raw = parts[0].toUpperCase() + "." + parts[1];
        }
        cells.push(raw);
      }
      schedule.push({ day: currentDay, time: timeCell, jam: jamCell, type: "class", row: i + 1, cells: cells });
    }
  }

  // Parse Wali Kelas (baris 65-68, index 64-67)
  var waliKelas = {};
  for (var w = 64; w <= 67; w++) {
    if (!rows[w]) continue;
    var k1 = (rows[w][1] || "").trim();
    var n1 = (rows[w][2] || "").trim();
    if (k1 && n1) waliKelas[k1] = n1;
    var k2 = (rows[w][7] || "").trim();
    var n2 = (rows[w][8] || "").trim();
    if (k2 && n2) waliKelas[k2] = n2;
  }

  return {
    sheetName: sheetName,
    label: sheetName.trim() + " (Live Google Sheets)",
    classes: classes,
    teachers: teachers,
    waliKelas: waliKelas,
    schedule: schedule
  };
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
