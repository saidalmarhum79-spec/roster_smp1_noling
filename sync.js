// Engine Sinkronisasi Lifetime Google Sheets & Import Excel (.xlsx)
// Mendukung 3 mode:
// 1. Google Apps Script Web App (2-Arah Read + Write, privat/publik, 100% gratis lifetime)
// 2. Google Sheets Public GViz / CSV (1-Arah Read-Only live dari Google Sheets publik)
// 3. Import File Excel (.xlsx) langsung di browser

window.RosterSync = (function () {
  const STORAGE_KEYS = {
    CONFIG: "smpn1_noling_sync_config_v2",
    CUSTOM_DATA: "smpn1_noling_custom_sheets_v2",
    LAST_SYNC: "smpn1_noling_last_sync_v2"
  };

  function getConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CONFIG);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
      mode: "gviz", // "gviz" (Live Publik 1-Arah) | "apps_script" (2-Arah Read+Write)
      appsScriptUrl: "",
      spreadsheetUrl: "https://docs.google.com/spreadsheets/d/1oSn_wdWSemy7Ic5iDDI1rcYEziX1Vadm291o7BIFg8k/edit?usp=sharing",
      sheetName: " REVISI (3) NOVEMBER 2026",
      autoRefreshMinutes: 5
    };
  }

  function saveConfig(cfg) {
    localStorage.setItem(STORAGE_KEYS.CONFIG, JSON.stringify(cfg));
  }

  function extractSpreadsheetId(urlOrId) {
    if (!urlOrId) return "";
    const trimmed = urlOrId.trim();
    const match = trimmed.match(/\/d\/([a-zA-Z0-9-_]+)/);
    return match ? match[1] : trimmed;
  }

  function normalizeCode(raw) {
    if (!raw) return "";
    const cleaned = String(raw).trim().replace(/\s+/g, "");
    const parts = cleaned.split(".");
    if (parts.length === 2) {
      const subj = parts[0].toUpperCase();
      const num = parts[1].length === 1 ? "0" + parts[1] : parts[1];
      return `${subj}.${num}`;
    }
    return cleaned;
  }

  // Parser universal untuk matriks 2D (baik dari CSV/GViz maupun SheetJS .xlsx)
  function parseMatrixToSheet(rows, sheetName, fallbackMeta) {
    // Pastikan setiap baris berupa array string
    const getCell = (r, c) => {
      if (!rows[r] || rows[r][c] === undefined || rows[r][c] === null) return "";
      return String(rows[r][c]).trim();
    };

    // Cari baris header kelas (yang mengandung "VII.1")
    let headerRowIdx = 7;
    let colOffset = 0;
    for (let r = 0; r < Math.min(15, rows.length); r++) {
      for (let c = 0; c < Math.min(10, (rows[r] || []).length); c++) {
        if (getCell(r, c).toUpperCase() === "VII.1") {
          headerRowIdx = r;
          colOffset = c - 4; // Di Excel asli, VII.1 ada di kolom E (index 4 jika A=0)
          break;
        }
      }
    }

    const col = (excelIdx) => excelIdx + colOffset;

    // Parse guru (M20:R28 -> baris headerRowIdx+12 .. headerRowIdx+21)
    const teachers = {};
    for (let r = headerRowIdx + 12; r <= headerRowIdx + 22; r++) {
      const lCode = getCell(r, col(12));
      const lName = getCell(r, col(13));
      const lJp = Number(getCell(r, col(14))) || 0;
      if (lCode && lName && /^\d+$/.test(lCode)) {
        const lc = lCode.length === 1 ? "0" + lCode : lCode;
        teachers[lc] = { code: lc, name: lName, declaredJp: lJp };
      }
      const rCode = getCell(r, col(15));
      const rName = getCell(r, col(16));
      const rJp = Number(getCell(r, col(17))) || 0;
      if (rCode && rName && /^\d+$/.test(rCode)) {
        const rc = rCode.length === 1 ? "0" + rCode : rCode;
        teachers[rc] = { code: rc, name: rName, declaredJp: rJp };
      }
    }

    // Parse jadwal baris headerRowIdx+1 .. headerRowIdx+54
    const schedule = [];
    let currentDay = "";
    for (let r = headerRowIdx + 1; r <= Math.min(rows.length - 1, headerRowIdx + 56); r++) {
      const dayVal = getCell(r, col(1));
      if (dayVal && /^(SENIN|SELASA|RABU|KAMIS|JUM'?AT|SABTU)$/i.test(dayVal)) {
        currentDay = dayVal.toUpperCase();
      }
      if (!currentDay) continue;

      const timeVal = getCell(r, col(2));
      const jamVal = getCell(r, col(3));
      const firstClassVal = getCell(r, col(4));

      if (!timeVal && !jamVal && !firstClassVal) continue;

      const uJam = jamVal.toUpperCase();
      const uFirst = firstClassVal.toUpperCase();

      if (uJam.includes("UPACARA") || (currentDay === "SENIN" && timeVal.includes("07.15") && !jamVal && !firstClassVal)) {
        schedule.push({ day: currentDay, time: timeVal, jam: "", type: "event", label: jamVal || "UPACARA BENDERA", row: r + (headerRowIdx === 0 ? 8 : 1) });
      } else if (uFirst.includes("ISTIRAHAT")) {
        schedule.push({ day: currentDay, time: timeVal, jam: "", type: "break", label: firstClassVal, row: r + (headerRowIdx === 0 ? 8 : 1) });
      } else if (uFirst.includes("SHOLAT") || uFirst.includes("PULANG")) {
        schedule.push({ day: currentDay, time: timeVal, jam: "-", type: "footer", label: firstClassVal, row: r + (headerRowIdx === 0 ? 8 : 1) });
      } else if (uFirst.includes("SKJ") || uFirst.includes("JUM'AT BERSIH") || uFirst.includes("JUMAT BERSIH") || uFirst.includes("AGAMA KRISTEN")) {
        schedule.push({ day: currentDay, time: timeVal, jam: jamVal, type: "event", label: firstClassVal, row: r + (headerRowIdx === 0 ? 8 : 1) });
      } else if (currentDay.startsWith("JUM") && jamVal === "6" && !firstClassVal) {
        continue;
      } else if (timeVal) {
        const cells = [];
        for (let k = 4; k <= 11; k++) {
          cells.push(normalizeCode(getCell(r, col(k))));
        }
        schedule.push({ day: currentDay, time: timeVal, jam: jamVal, type: "class", row: r + (headerRowIdx === 0 ? 8 : 1), cells });
      }
    }

    // Parse Wali Kelas
    const waliKelas = {};
    for (let r = headerRowIdx + 50; r < rows.length; r++) {
      const k1 = getCell(r, col(1));
      const n1 = getCell(r, col(2));
      if (/^(VII|VIII|IX)\.\d$/.test(k1) && n1) waliKelas[k1] = n1;
      const k2 = getCell(r, col(7));
      const n2 = getCell(r, col(8));
      if (/^(VII|VIII|IX)\.\d$/.test(k2) && n2) waliKelas[k2] = n2;
    }

    const base = fallbackMeta || window.ROSTER_SHEETS["REVISI (3) NOVEMBER 2026"];
    return {
      sheetName: sheetName,
      label: `${sheetName.trim()} (Live Sync)`,
      teachers: Object.keys(teachers).length >= 5 ? teachers : base.teachers,
      waliKelas: Object.keys(waliKelas).length >= 4 ? waliKelas : base.waliKelas,
      guruBK: base.guruBK,
      tugasTambahan: base.tugasTambahan,
      schedule: schedule.length >= 20 ? schedule : base.schedule
    };
  }

  // Parse CSV string ke matriks 2D
  function parseCSV(csvText) {
    const rows = [];
    let row = [];
    let val = "";
    let inQuotes = false;
    for (let i = 0; i < csvText.length; i++) {
      const ch = csvText[i];
      const next = csvText[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          val += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          val += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === ",") {
          row.push(val);
          val = "";
        } else if (ch === "\r" && next === "\n") {
          row.push(val);
          rows.push(row);
          row = [];
          val = "";
          i++;
        } else if (ch === "\n") {
          row.push(val);
          rows.push(row);
          row = [];
          val = "";
        } else {
          val += ch;
        }
      }
    }
    if (val.length > 0 || row.length > 0) {
      row.push(val);
      rows.push(row);
    }
    return rows;
  }

  // Sync Mode 1: Google Apps Script Web App
  async function syncFromAppsScript(appsScriptUrl, sheetName) {
    if (!appsScriptUrl) throw new Error("URL Google Apps Script belum diisi.");
    const url = new URL(appsScriptUrl);
    if (sheetName) url.searchParams.set("sheet", sheetName);
    url.searchParams.set("_t", Date.now());

    const res = await fetch(url.toString(), { method: "GET" });
    if (!res.ok) throw new Error(`HTTP ${res.status} saat menghubungi Apps Script.`);
    const json = await res.json();
    if (!json.ok) throw new Error(json.error || "Gagal membaca data dari Apps Script.");

    const base = window.ROSTER_SHEETS["REVISI (3) NOVEMBER 2026"];
    const d = json.data;
    return {
      source: "Google Apps Script (2-Arah Live)",
      syncedAt: json.syncedAt || new Date().toISOString(),
      sheetNames: json.sheetNames || [d.sheetName],
      sheetData: {
        sheetName: d.sheetName,
        label: `${d.sheetName.trim()} (Live Google Sheets)`,
        teachers: Object.keys(d.teachers || {}).length ? d.teachers : base.teachers,
        waliKelas: Object.keys(d.waliKelas || {}).length ? d.waliKelas : base.waliKelas,
        guruBK: base.guruBK,
        tugasTambahan: base.tugasTambahan,
        schedule: d.schedule
      }
    };
  }

  // Push cell edit back to Google Sheets via Apps Script
  async function pushCellToAppsScript(appsScriptUrl, sheetName, row, colIndexZeroBased, newValue) {
    if (!appsScriptUrl) return { skipped: true };
    // colIndexZeroBased: 0 (VII.1) .. 7 (IX.2) -> Excel col E=5 .. L=12
    const excelCol = 5 + colIndexZeroBased;
    const res = await fetch(appsScriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "updateCell",
        sheetName: sheetName,
        row: row,
        col: excelCol,
        value: newValue
      })
    });
    const json = await res.json();
    if (!json.ok) throw new Error(json.error || "Gagal menyimpan ke Google Sheets.");
    return json;
  }

  // Sync Mode 2: Google Sheets Public GViz CSV (Real-time tanpa cache)
  async function syncFromPublicGoogleSheet(spreadsheetUrlOrId, sheetName) {
    const id = extractSpreadsheetId(spreadsheetUrlOrId);
    if (!id) throw new Error("ID/URL Google Sheets tidak valid.");
    let url = `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&_t=${Date.now()}`;
    if (sheetName) {
      url += `&sheet=${encodeURIComponent(sheetName)}`;
    }
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`Akses ditolak (HTTP ${res.status}). Pastikan Share = "Anyone with the link → Viewer", atau gunakan Mode Apps Script.`);
    }
    const text = await res.text();
    if (text.trim().startsWith("<!DOCTYPE html") || text.includes("accounts.google.com")) {
      throw new Error("Spreadsheet masih privat. Aktifkan 'Anyone with the link → Viewer', atau gunakan Mode Apps Script.");
    }
    const matrix = parseCSV(text);
    const parsed = parseMatrixToSheet(matrix, sheetName || "Google Sheets Live");
    return {
      source: "Google Sheets Live (Lifetime)",
      syncedAt: new Date().toISOString(),
      sheetData: parsed
    };
  }

  // Sync Mode 3: Import Excel (.xlsx) menggunakan SheetJS (jika tersedia di window.XLSX)
  async function importExcelFile(file) {
    if (!window.XLSX) {
      throw new Error("Library pembaca Excel (SheetJS) sedang dimuat atau offline. Pastikan koneksi internet aktif.");
    }
    const buffer = await file.arrayBuffer();
    const wb = window.XLSX.read(buffer, { type: "array" });
    const importedSheets = {};
    wb.SheetNames.forEach((name) => {
      const ws = wb.Sheets[name];
      const matrix = window.XLSX.utils.sheet_to_json(ws, { header: 1, defval: "" });
      importedSheets[name.trim()] = parseMatrixToSheet(matrix, name);
    });
    return importedSheets;
  }

  function saveLocalEdits(sheetsObj) {
    try {
      localStorage.setItem(STORAGE_KEYS.CUSTOM_DATA, JSON.stringify(sheetsObj));
    } catch (e) {}
  }

  function loadLocalEdits() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_DATA);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function clearLocalEdits() {
    localStorage.removeItem(STORAGE_KEYS.CUSTOM_DATA);
  }

  return {
    getConfig,
    saveConfig,
    extractSpreadsheetId,
    normalizeCode,
    parseCSV,
    parseMatrixToSheet,
    syncFromAppsScript,
    pushCellToAppsScript,
    syncFromPublicGoogleSheet,
    importExcelFile,
    saveLocalEdits,
    loadLocalEdits,
    clearLocalEdits
  };
})();
