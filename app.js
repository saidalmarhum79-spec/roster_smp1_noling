// Aplikasi Roster Digital SMP Negeri 1 Noling (2026/2027)
(function () {
  const DAYS_ORDER = ["SENIN", "SELASA", "RABU", "KAMIS", "JUM'AT", "SABTU"];
  const JS_DAY_TO_ROSTER = {
    1: "SENIN",
    2: "SELASA",
    3: "RABU",
    4: "KAMIS",
    5: "JUM'AT",
    6: "SABTU"
  };

  // Deep clone data bawaan + gabungkan editan lokal jika ada
  let allSheets = JSON.parse(JSON.stringify(window.ROSTER_SHEETS));
  const savedLocal = window.RosterSync.loadLocalEdits();
  if (savedLocal && Object.keys(savedLocal).length > 0) {
    allSheets = savedLocal;
  }

  let state = {
    activeSheetKey: Object.keys(allSheets)[0],
    activeTab: "master",
    selectedClass: "VII.1",
    selectedTeacher: "06",
    selectedDay: "SENIN",
    filterTeacher: "",
    filterSubject: "",
    filterDay: "",
    searchText: "",
    showDetailsInGrid: true,
    syncConfig: window.RosterSync.getConfig(),
    lastSyncLabel: null,
    editingTarget: null,
    autoRefreshTimer: null
  };

  // Helper: Ambil sheet aktif
  function getSheet() {
    return allSheets[state.activeSheetKey] || allSheets[Object.keys(allSheets)[0]];
  }

  // Helper: Parse kode sel "E.06" -> { subjectCode, teacherCode, subject, teacher }
  function parseCellCode(code, sheet) {
    if (!code) return null;
    const norm = window.RosterSync.normalizeCode(code);
    const parts = norm.split(".");
    if (parts.length !== 2) return null;
    const subjectCode = parts[0];
    const teacherCode = parts[1];
    const subject = window.ROSTER_SUBJECTS[subjectCode] || {
      code: subjectCode, name: "Mapel " + subjectCode, short: subjectCode,
      bg: "#f1f5f9", border: "#94a3b8", text: "#0f172a", pill: "#475569"
    };
    const teacher = (sheet.teachers && sheet.teachers[teacherCode]) || {
      code: teacherCode, name: "Guru #" + teacherCode, declaredJp: 0
    };
    return { code: norm, subjectCode, teacherCode, subject, teacher };
  }

  // Helper: Nama pendek guru untuk tampilan sel yang rapi
  function shortTeacherName(fullName) {
    if (!fullName) return "";
    return fullName.split(",")[0].replace(/^Drs\.\s*/i, "Drs. ").trim();
  }

  // Deteksi Bentrok Guru di seluruh jadwal
  function detectConflicts(sheet) {
    const conflicts = [];
    const conflictCellSet = new Set(); // "rowIdx:colIdx"
    const classes = window.ROSTER_SCHOOL_INFO.classes;

    sheet.schedule.forEach((rowObj, rIdx) => {
      if (rowObj.type !== "class" || !rowObj.cells) return;
      const teacherMap = {};
      rowObj.cells.forEach((cellVal, cIdx) => {
        const parsed = parseCellCode(cellVal, sheet);
        if (!parsed) return;
        const tCode = parsed.teacherCode;
        if (!teacherMap[tCode]) teacherMap[tCode] = [];
        teacherMap[tCode].push({ cIdx, className: classes[cIdx], parsed });
      });

      Object.keys(teacherMap).forEach((tCode) => {
        if (teacherMap[tCode].length > 1) {
          const items = teacherMap[tCode];
          items.forEach((it) => conflictCellSet.add(`${rIdx}:${it.cIdx}`));
          conflicts.push({
            day: rowObj.day,
            time: rowObj.time,
            jam: rowObj.jam,
            teacherCode: tCode,
            teacherName: items[0].parsed.teacher.name,
            classes: items.map((i) => `${i.className} (${i.parsed.subject.short})`)
          });
        }
      });
    });

    return { conflicts, conflictCellSet };
  }

  // Hitung JP aktual setiap guru dari grid jadwal
  function computeTeacherActualJP(sheet) {
    const counts = {};
    const classSets = {};
    const subjectSets = {};
    const classes = window.ROSTER_SCHOOL_INFO.classes;

    sheet.schedule.forEach((rowObj) => {
      if (rowObj.type !== "class" || !rowObj.cells) return;
      rowObj.cells.forEach((cellVal, cIdx) => {
        const parsed = parseCellCode(cellVal, sheet);
        if (!parsed) return;
        const tc = parsed.teacherCode;
        counts[tc] = (counts[tc] || 0) + 1;
        if (!classSets[tc]) classSets[tc] = new Set();
        classSets[tc].add(classes[cIdx]);
        if (!subjectSets[tc]) subjectSets[tc] = new Set();
        subjectSets[tc].add(parsed.subject.short);
      });
    });

    return { counts, classSets, subjectSets };
  }

  // Waktu WITA (UTC+8) saat ini
  function getWitaNow() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    return new Date(utcMs + 8 * 3600000);
  }

  function parseTimeRangeToMinutes(timeStr) {
    if (!timeStr) return null;
    const m = timeStr.match(/(\d{1,2})[.:](\d{2})\s*-\s*(\d{1,2})[.:](\d{2})/);
    if (!m) return null;
    return {
      start: parseInt(m[1], 10) * 60 + parseInt(m[2], 10),
      end: parseInt(m[3], 10) * 60 + parseInt(m[4], 10)
    };
  }

  function getLivePeriodInfo(sheet) {
    const wita = getWitaNow();
    const dayName = JS_DAY_TO_ROSTER[wita.getDay()] || null;
    const mins = wita.getHours() * 60 + wita.getMinutes();
    if (!dayName) return { dayName: "MINGGU", activeRowIdx: -1, statusText: "Hari Libur (Minggu)" };

    for (let i = 0; i < sheet.schedule.length; i++) {
      const row = sheet.schedule[i];
      if (row.day !== dayName) continue;
      const range = parseTimeRangeToMinutes(row.time);
      if (range && mins >= range.start && mins < range.end) {
        const label = row.type === "class" ? `Jam ke-${row.jam} (${row.time})` : `${row.label} (${row.time})`;
        return { dayName, activeRowIdx: i, statusText: `Sedang Berlangsung: ${dayName} • ${label}` };
      }
    }
    return { dayName, activeRowIdx: -1, statusText: `${dayName} • Di luar jam pelajaran` };
  }

  function updateClockUI() {
    const wita = getWitaNow();
    const daysId = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jum'at", "Sabtu"];
    const hh = String(wita.getHours()).padStart(2, "0");
    const mm = String(wita.getMinutes()).padStart(2, "0");
    const ss = String(wita.getSeconds()).padStart(2, "0");
    document.getElementById("liveClockText").textContent = `${daysId[wita.getDay()]}, ${hh}:${mm}:${ss} WITA`;

    const info = getLivePeriodInfo(getSheet());
    const badge = document.getElementById("activePeriodBadge");
    badge.textContent = info.statusText;
    badge.className = info.activeRowIdx >= 0 ? "badge badge-success" : "badge badge-info";
  }

  // Toast notification
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  // Populate Revision dropdown
  function renderRevisionSelect() {
    const sel = document.getElementById("revisionSelect");
    sel.innerHTML = "";
    Object.keys(allSheets).forEach((key) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = allSheets[key].label || key;
      if (key === state.activeSheetKey) opt.selected = true;
      sel.appendChild(opt);
    });
  }

  // Render seluruh tampilan sesuai tab aktif
  function render() {
    const sheet = getSheet();
    const { conflicts, conflictCellSet } = detectConflicts(sheet);

    // Update badge bentrok di tab
    const cBadge = document.getElementById("conflictCountBadge");
    cBadge.textContent = conflicts.length;
    cBadge.className = "tab-count" + (conflicts.length > 0 ? " has-alert" : "");

    // Update print subtitle
    document.getElementById("printSubtitle").textContent =
      `JADWAL PELAJARAN SEMESTER GANJIL 2026/2027 — ${sheet.label || state.activeSheetKey}`;

    const root = document.getElementById("viewRoot");
    if (state.activeTab === "master") renderMasterView(root, sheet, conflictCellSet);
    else if (state.activeTab === "class") renderClassView(root, sheet, conflictCellSet);
    else if (state.activeTab === "teacher") renderTeacherView(root, sheet);
    else if (state.activeTab === "today") renderTodayView(root, sheet);
    else if (state.activeTab === "rekap") renderRekapView(root, sheet, conflicts);
    else if (state.activeTab === "info") renderInfoView(root, sheet);
  }

  // =========================================================================
  // VIEW 1: MATRIKS LENGKAP
  // =========================================================================
  function renderMasterView(root, sheet, conflictCellSet) {
    const classes = window.ROSTER_SCHOOL_INFO.classes;
    const liveInfo = getLivePeriodInfo(sheet);
    const hasFilter = !!(state.filterTeacher || state.filterSubject || state.searchText.trim());
    const q = state.searchText.trim().toLowerCase();

    // Filter Toolbar
    const teacherOpts = Object.values(sheet.teachers || {})
      .sort((a, b) => a.code.localeCompare(b.code))
      .map((t) => `<option value="${t.code}" ${state.filterTeacher === t.code ? "selected" : ""}>${t.code} — ${t.name}</option>`)
      .join("");

    const subjectOpts = Object.values(window.ROSTER_SUBJECTS)
      .map((s) => `<option value="${s.code}" ${state.filterSubject === s.code ? "selected" : ""}>${s.code} — ${s.name}</option>`)
      .join("");

    const dayOpts = DAYS_ORDER
      .map((d) => `<option value="${d}" ${state.filterDay === d ? "selected" : ""}>${d}</option>`)
      .join("");

    let html = `
      <div class="toolbar no-print">
        <div class="toolbar-group">
          <input type="text" id="masterSearch" class="input" placeholder="🔍 Cari guru / mapel / kode..." value="${state.searchText}" style="min-width:210px;" />
          <select id="masterFilterTeacher" class="select">
            <option value="">Semua Guru</option>
            ${teacherOpts}
          </select>
          <select id="masterFilterSubject" class="select">
            <option value="">Semua Mapel</option>
            ${subjectOpts}
          </select>
          <select id="masterFilterDay" class="select">
            <option value="">Semua Hari</option>
            ${dayOpts}
          </select>
          ${hasFilter || state.filterDay ? `<button class="btn btn-outline btn-sm" id="btnClearFilters">✕ Reset Filter</button>` : ""}
        </div>
        <div class="toolbar-group">
          <label class="checkbox-label">
            <input type="checkbox" id="toggleDetailGrid" ${state.showDetailsInGrid ? "checked" : ""} />
            Tampilkan Nama Mapel & Guru
          </label>
        </div>
      </div>

      <div class="card">
        <div class="card-header no-print">
          <div class="card-title">Matriks Jadwal Pelajaran — ${sheet.label || state.activeSheetKey}</div>
          <div style="font-size:12px; color:var(--text-soft);">💡 Klik sel mana saja untuk mengedit jadwal & cek bentrok otomatis</div>
        </div>
        <div class="table-wrap">
          <table class="roster-table">
            <thead>
              <tr>
                <th>HARI</th>
                <th>WAKTU</th>
                <th>JAM</th>
                ${classes.map((c) => `<th class="col-class">${c}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
    `;

    // Kelompokkan berdasarkan hari agar rowspan hari rapi
    const daysToShow = state.filterDay ? [state.filterDay] : DAYS_ORDER;
    daysToShow.forEach((dayName) => {
      const dayRows = sheet.schedule
        .map((r, idx) => ({ ...r, _idx: idx }))
        .filter((r) => r.day === dayName);

      dayRows.forEach((row, i) => {
        const isLive = row._idx === liveInfo.activeRowIdx;
        const rowClass =
          (row.type === "break" ? "row-break " : row.type === "event" ? "row-event " : row.type === "footer" ? "row-footer " : "") +
          (isLive ? "row-active-now" : "");

        html += `<tr class="${rowClass.trim()}">`;
        if (i === 0) {
          html += `<td class="day-cell" rowspan="${dayRows.length}">${dayName}</td>`;
        }
        html += `<td class="time-cell">${row.time || ""}</td>`;
        html += `<td class="jam-cell">${row.jam || ""}</td>`;

        if (row.type !== "class") {
          html += `<td colspan="${classes.length}">${row.label}</td>`;
        } else {
          row.cells.forEach((cellVal, cIdx) => {
            const parsed = parseCellCode(cellVal, sheet);
            const isConflict = conflictCellSet.has(`${row._idx}:${cIdx}`);

            let matched = true;
            if (hasFilter) {
              if (!parsed) {
                matched = false;
              } else {
                if (state.filterTeacher && parsed.teacherCode !== state.filterTeacher) matched = false;
                if (state.filterSubject && parsed.subjectCode !== state.filterSubject) matched = false;
                if (q) {
                  const hay = `${parsed.code} ${parsed.subject.name} ${parsed.subject.short} ${parsed.teacher.name}`.toLowerCase();
                  if (!hay.includes(q)) matched = false;
                }
              }
            }

            const tdClasses = ["sched-cell"];
            if (hasFilter && !matched) tdClasses.push("dimmed");
            if (hasFilter && matched) tdClasses.push("highlighted");
            if (isConflict) tdClasses.push("conflict");

            if (!parsed) {
              html += `<td class="${tdClasses.join(" ")}" data-ridx="${row._idx}" data-cidx="${cIdx}" title="Klik untuk mengisi jadwal"><span class="cell-empty">—</span></td>`;
            } else {
              const s = parsed.subject;
              const tooltip = `${classes[cIdx]} • ${row.day} Jam ${row.jam} (${row.time})\n${s.name} (${parsed.code})\nGuru: ${parsed.teacher.name}${isConflict ? "\n⚠️ BENTROK GURU!" : ""}`;
              html += `
                <td class="${tdClasses.join(" ")}" data-ridx="${row._idx}" data-cidx="${cIdx}" title="${tooltip}">
                  <div class="cell-box" style="background:${s.bg}; border-color:${s.border}; color:${s.text};">
                    <div class="cell-code">${parsed.code}</div>
                    ${state.showDetailsInGrid ? `<div class="cell-sub">${s.short}</div><div class="cell-teacher">${shortTeacherName(parsed.teacher.name)}</div>` : ""}
                    ${isConflict ? `<span class="conflict-tag">BENTROK</span>` : ""}
                  </div>
                </td>
              `;
            }
          });
        }
        html += `</tr>`;
      });
    });

    html += `
            </tbody>
          </table>
        </div>
        <div class="card-body no-print" style="border-top:1px solid var(--border); background:var(--surface-2);">
          <div style="font-size:12px; font-weight:700; color:var(--text-muted); margin-bottom:6px;">KODE MATA PELAJARAN (Klik untuk filter cepat):</div>
          <div class="legend-grid">
            ${Object.values(window.ROSTER_SUBJECTS).map((s) => `
              <button class="legend-item" data-legend-subj="${s.code}" style="background:${s.bg}; border-color:${s.border}; color:${s.text};">
                <strong>${s.code}</strong> ${s.name} (${s.jp} JP)
              </button>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    root.innerHTML = html;

    // Bind events
    document.getElementById("masterSearch").addEventListener("input", (e) => {
      state.searchText = e.target.value;
      render();
      const el = document.getElementById("masterSearch");
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
    document.getElementById("masterFilterTeacher").addEventListener("change", (e) => {
      state.filterTeacher = e.target.value;
      render();
    });
    document.getElementById("masterFilterSubject").addEventListener("change", (e) => {
      state.filterSubject = e.target.value;
      render();
    });
    document.getElementById("masterFilterDay").addEventListener("change", (e) => {
      state.filterDay = e.target.value;
      render();
    });
    document.getElementById("toggleDetailGrid").addEventListener("change", (e) => {
      state.showDetailsInGrid = e.target.checked;
      render();
    });
    const clearBtn = document.getElementById("btnClearFilters");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.filterTeacher = "";
        state.filterSubject = "";
        state.filterDay = "";
        state.searchText = "";
        render();
      });
    }
    root.querySelectorAll("[data-legend-subj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.getAttribute("data-legend-subj");
        state.filterSubject = state.filterSubject === code ? "" : code;
        render();
      });
    });
    root.querySelectorAll(".sched-cell").forEach((td) => {
      td.addEventListener("click", () => {
        openEditModal(Number(td.dataset.ridx), Number(td.dataset.cidx));
      });
    });
  }

  // =========================================================================
  // VIEW 2: PER KELAS
  // =========================================================================
  function renderClassView(root, sheet, conflictCellSet) {
    const classes = window.ROSTER_SCHOOL_INFO.classes;
    const cIdx = Math.max(0, classes.indexOf(state.selectedClass));
    const clsName = classes[cIdx];
    const wali = (sheet.waliKelas && sheet.waliKelas[clsName]) || "-";
    const tingkat = clsName.startsWith("VII.") ? "Kelas VII" : clsName.startsWith("VIII.") ? "Kelas VIII" : "Kelas IX";
    const bkObj = (sheet.guruBK || []).find((b) => b.kelas === tingkat);

    // Hitung total JP per mapel untuk kelas ini
    const subjCount = {};
    let totalJp = 0;
    sheet.schedule.forEach((row) => {
      if (row.type !== "class") return;
      const p = parseCellCode(row.cells[cIdx], sheet);
      if (p) {
        subjCount[p.subjectCode] = (subjCount[p.subjectCode] || 0) + 1;
        totalJp++;
      }
    });

    let html = `
      <div class="toolbar no-print">
        <div class="toolbar-group">
          <strong style="font-size:13.5px;">Pilih Kelas:</strong>
          ${classes.map((c) => `
            <button class="btn ${c === clsName ? "btn-primary" : "btn-outline"} btn-sm" data-pick-class="${c}">${c}</button>
          `).join("")}
        </div>
        <button class="btn btn-outline btn-sm" onclick="window.print()">🖨️ Cetak Jadwal Kelas ${clsName}</button>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Kelas Terpilih</div>
          <div class="stat-value">${clsName}</div>
          <div class="stat-sub">${tingkat.includes("IX") ? "Kurikulum 2013" : "Kurikulum Merdeka Belajar"}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Wali Kelas</div>
          <div class="stat-value" style="font-size:18px;">${wali}</div>
          <div class="stat-sub">Guru BK: ${bkObj ? bkObj.nama : "-"}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Total Jam Pelajaran</div>
          <div class="stat-value">${totalJp} JP</div>
          <div class="stat-sub">Target kurikulum: 38 JP / pekan</div>
        </div>
      </div>

      <div class="info-grid">
    `;

    DAYS_ORDER.forEach((dayName) => {
      const dayRows = sheet.schedule
        .map((r, idx) => ({ ...r, _idx: idx }))
        .filter((r) => r.day === dayName);

      html += `
        <div class="card">
          <div class="card-header">
            <div class="card-title">${dayName} — Kelas ${clsName}</div>
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:95px;">Waktu</th>
                <th style="width:42px;">Jam</th>
                <th>Mata Pelajaran & Guru</th>
              </tr>
            </thead>
            <tbody>
      `;

      dayRows.forEach((row) => {
        if (row.type !== "class") {
          const bg = row.type === "break" ? "#fff7ed" : row.type === "event" ? "#ecfdf5" : "#f8fafc";
          html += `
            <tr style="background:${bg};">
              <td style="font-size:12px; font-weight:600;">${row.time}</td>
              <td>${row.jam || "-"}</td>
              <td style="font-weight:700; font-size:12.5px;">${row.label}</td>
            </tr>
          `;
        } else {
          const parsed = parseCellCode(row.cells[cIdx], sheet);
          const isConflict = conflictCellSet.has(`${row._idx}:${cIdx}`);
          html += `
            <tr style="cursor:pointer;" data-edit-r="${row._idx}" data-edit-c="${cIdx}" title="Klik untuk edit">
              <td style="font-size:12px; font-weight:600; color:var(--text-muted);">${row.time}</td>
              <td style="font-weight:700;">${row.jam}</td>
              <td>
                ${parsed ? `
                  <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                    <div>
                      <div style="font-weight:700; color:${parsed.subject.text};">${parsed.subject.name}</div>
                      <div style="font-size:12px; color:var(--text-muted);">${parsed.teacher.name}</div>
                    </div>
                    <span class="badge" style="background:${parsed.subject.bg}; color:${parsed.subject.text}; border:1px solid ${parsed.subject.border};">${parsed.code}</span>
                  </div>
                  ${isConflict ? `<span class="conflict-tag">⚠️ BENTROK GURU</span>` : ""}
                ` : `<span style="color:#94a3b8;">(Kosong)</span>`}
              </td>
            </tr>
          `;
        }
      });

      html += `</tbody></table></div>`;
    });

    html += `</div>`;

    // Ringkasan JP per Mapel
    html += `
      <div class="card no-print">
        <div class="card-header"><div class="card-title">Distribusi Jam Pelajaran Kelas ${clsName}</div></div>
        <div class="card-body">
          <div class="legend-grid" style="margin-top:0;">
            ${Object.keys(subjCount).sort().map((sc) => {
              const s = window.ROSTER_SUBJECTS[sc];
              return `<div class="legend-item" style="background:${s.bg}; border-color:${s.border}; color:${s.text}; cursor:default;">
                <strong>${s.code}</strong> ${s.name}: <strong>${subjCount[sc]} JP</strong>
              </div>`;
            }).join("")}
          </div>
        </div>
      </div>
    `;

    root.innerHTML = html;

    root.querySelectorAll("[data-pick-class]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedClass = btn.getAttribute("data-pick-class");
        render();
      });
    });
    root.querySelectorAll("[data-edit-r]").forEach((tr) => {
      tr.addEventListener("click", () => {
        openEditModal(Number(tr.dataset.editR), Number(tr.dataset.editC));
      });
    });
  }

  // =========================================================================
  // VIEW 3: PER GURU
  // =========================================================================
  function renderTeacherView(root, sheet) {
    const teachersList = Object.values(sheet.teachers || {}).sort((a, b) => a.code.localeCompare(b.code));
    if (!sheet.teachers[state.selectedTeacher] && teachersList.length > 0) {
      state.selectedTeacher = teachersList[0].code;
    }
    const teacher = sheet.teachers[state.selectedTeacher] || teachersList[0];
    const classes = window.ROSTER_SCHOOL_INFO.classes;

    // Cari jadwal mengajar guru ini per hari
    const byDay = {};
    DAYS_ORDER.forEach((d) => (byDay[d] = []));
    let totalJp = 0;
    const taughtClasses = new Set();
    const taughtSubjects = new Set();

    sheet.schedule.forEach((row) => {
      if (row.type !== "class") return;
      row.cells.forEach((cellVal, cIdx) => {
        const p = parseCellCode(cellVal, sheet);
        if (p && p.teacherCode === teacher.code) {
          byDay[row.day].push({
            time: row.time,
            jam: row.jam,
            className: classes[cIdx],
            subject: p.subject,
            code: p.code
          });
          totalJp++;
          taughtClasses.add(classes[cIdx]);
          taughtSubjects.add(p.subject.name);
        }
      });
    });

    // Cari info tambahan (Wali Kelas & Tugas Tambahan)
    const waliOf = Object.entries(sheet.waliKelas || {}).find(([, n]) =>
      n.toLowerCase().includes(shortTeacherName(teacher.name).toLowerCase().slice(0, 6))
    );
    const tugasObj = (sheet.tugasTambahan || []).find((t) =>
      t.nama.toLowerCase().includes(shortTeacherName(teacher.name).toLowerCase().slice(0, 6))
    );

    let html = `
      <div class="toolbar no-print">
        <div class="toolbar-group">
          <strong style="font-size:13.5px;">Pilih Guru:</strong>
          <select id="pickTeacherSelect" class="select" style="min-width:280px;">
            ${teachersList.map((t) => `<option value="${t.code}" ${t.code === teacher.code ? "selected" : ""}>[${t.code}] ${t.name}</option>`).join("")}
          </select>
        </div>
        <button class="btn btn-outline btn-sm" onclick="window.print()">🖨️ Cetak Jadwal Guru</button>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-label">Guru Pengampu (Kode ${teacher.code})</div>
          <div class="stat-value" style="font-size:18px;">${teacher.name}</div>
          <div class="stat-sub">${Array.from(taughtSubjects).join(", ") || "Tidak ada jam mengajar di grid"}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Total Jam di Roster</div>
          <div class="stat-value">${totalJp} JP</div>
          <div class="stat-sub">Kelas diajar: ${Array.from(taughtClasses).join(", ") || "-"}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Tugas Tambahan / Wali Kelas</div>
          <div class="stat-value" style="font-size:16px;">${tugasObj ? tugasObj.jabatan : (waliOf ? "Wali Kelas " + waliOf[0] : "-")}</div>
          <div class="stat-sub">${waliOf && tugasObj ? "Juga Wali Kelas " + waliOf[0] : "SMP Negeri 1 Noling"}</div>
        </div>
      </div>

      <div class="info-grid">
    `;

    DAYS_ORDER.forEach((dayName) => {
      const items = byDay[dayName];
      html += `
        <div class="card">
          <div class="card-header">
            <div class="card-title">${dayName}</div>
            <span class="badge ${items.length > 0 ? "badge-info" : "badge-success"}">${items.length} JP</span>
          </div>
          <div class="card-body" style="padding: ${items.length ? "0" : "18px"};">
            ${items.length === 0 ? `<div style="color:var(--text-soft); font-size:13px; text-align:center;">Tidak ada jadwal mengajar (Hari Kosong)</div>` : `
              <table class="data-table">
                <thead>
                  <tr><th>Waktu</th><th>Jam</th><th>Kelas</th><th>Mapel</th></tr>
                </thead>
                <tbody>
                  ${items.map((it) => `
                    <tr>
                      <td style="font-size:12px; font-weight:600;">${it.time}</td>
                      <td style="font-weight:700;">${it.jam}</td>
                      <td><strong>${it.className}</strong></td>
                      <td>
                        <span class="badge" style="background:${it.subject.bg}; color:${it.subject.text}; border:1px solid ${it.subject.border};">
                          ${it.subject.short} (${it.code})
                        </span>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            `}
          </div>
        </div>
      `;
    });

    html += `</div>`;
    root.innerHTML = html;

    document.getElementById("pickTeacherSelect").addEventListener("change", (e) => {
      state.selectedTeacher = e.target.value;
      render();
    });
  }

  // =========================================================================
  // VIEW 4: JADWAL HARI INI (LIVE FOCUS)
  // =========================================================================
  function renderTodayView(root, sheet) {
    const liveInfo = getLivePeriodInfo(sheet);
    const classes = window.ROSTER_SCHOOL_INFO.classes;
    const activeDay = DAYS_ORDER.includes(state.selectedDay) ? state.selectedDay : (DAYS_ORDER.includes(liveInfo.dayName) ? liveInfo.dayName : "SENIN");
    const dayRows = sheet.schedule
      .map((r, idx) => ({ ...r, _idx: idx }))
      .filter((r) => r.day === activeDay);

    let html = `
      <div class="toolbar no-print">
        <div class="toolbar-group">
          <strong style="font-size:13.5px;">Pilih Hari:</strong>
          ${DAYS_ORDER.map((d) => `
            <button class="btn ${d === activeDay ? "btn-primary" : "btn-outline"} btn-sm" data-pick-day="${d}">
              ${d} ${d === liveInfo.dayName ? "• Hari Ini" : ""}
            </button>
          `).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">Jadwal Harian — ${activeDay}</div>
          <span class="badge badge-info">${liveInfo.statusText}</span>
        </div>
        <div class="table-wrap">
          <table class="roster-table">
            <thead>
              <tr>
                <th>WAKTU</th>
                <th>JAM</th>
                ${classes.map((c) => `<th class="col-class">${c}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
    `;

    dayRows.forEach((row) => {
      const isLive = row._idx === liveInfo.activeRowIdx;
      const rowClass =
        (row.type === "break" ? "row-break " : row.type === "event" ? "row-event " : row.type === "footer" ? "row-footer " : "") +
        (isLive ? "row-active-now" : "");
      html += `<tr class="${rowClass.trim()}">`;
      html += `<td class="time-cell">${row.time}${isLive ? `<div style="font-size:9px; color:#0f766e;">● SEKARANG</div>` : ""}</td>`;
      html += `<td class="jam-cell">${row.jam || ""}</td>`;

      if (row.type !== "class") {
        html += `<td colspan="${classes.length}">${row.label}</td>`;
      } else {
        row.cells.forEach((cellVal, cIdx) => {
          const p = parseCellCode(cellVal, sheet);
          if (!p) {
            html += `<td class="sched-cell" data-ridx="${row._idx}" data-cidx="${cIdx}"><span class="cell-empty">—</span></td>`;
          } else {
            html += `
              <td class="sched-cell" data-ridx="${row._idx}" data-cidx="${cIdx}">
                <div class="cell-box" style="background:${p.subject.bg}; border-color:${p.subject.border}; color:${p.subject.text};">
                  <div class="cell-code">${p.subject.short} (${p.code})</div>
                  <div class="cell-teacher">${shortTeacherName(p.teacher.name)}</div>
                </div>
              </td>
            `;
          }
        });
      }
      html += `</tr>`;
    });

    html += `</tbody></table></div></div>`;
    root.innerHTML = html;

    root.querySelectorAll("[data-pick-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedDay = btn.getAttribute("data-pick-day");
        render();
      });
    });
    root.querySelectorAll(".sched-cell").forEach((td) => {
      td.addEventListener("click", () => openEditModal(Number(td.dataset.ridx), Number(td.dataset.cidx)));
    });
  }

  // =========================================================================
  // VIEW 5: REKAP GURU & DETEKSI BENTROK
  // =========================================================================
  function renderRekapView(root, sheet, conflicts) {
    const { counts, classSets, subjectSets } = computeTeacherActualJP(sheet);
    const teachersList = Object.values(sheet.teachers || {}).sort((a, b) => a.code.localeCompare(b.code));

    let html = `
      <div class="card">
        <div class="card-header">
          <div class="card-title">🔍 Pemeriksaan Bentrok Jadwal Guru (Otomatis)</div>
          <span class="badge ${conflicts.length === 0 ? "badge-success" : "badge-danger"}">
            ${conflicts.length === 0 ? "✓ 0 Bentrok — Jadwal Valid!" : `⚠️ Ditemukan ${conflicts.length} Bentrok`}
          </span>
        </div>
        <div class="card-body">
          ${conflicts.length === 0 ? `
            <div class="alert-box alert-success" style="margin-bottom:0;">
              Hebat! Tidak ada guru yang terjadwal mengajar di dua kelas berbeda pada hari dan jam yang sama di <strong>${sheet.label || state.activeSheetKey}</strong>.
            </div>
          ` : `
            <table class="data-table">
              <thead><tr><th>Hari</th><th>Jam / Waktu</th><th>Guru</th><th>Bentrok di Kelas</th></tr></thead>
              <tbody>
                ${conflicts.map((c) => `
                  <tr>
                    <td><strong>${c.day}</strong></td>
                    <td>Jam ${c.jam} (${c.time})</td>
                    <td><strong>[${c.teacherCode}] ${c.teacherName}</strong></td>
                    <td><span class="badge badge-danger">${c.classes.join(" vs ")}</span></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          `}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">📋 Rekap Jam Mengajar Aktual di Roster (${sheet.label || state.activeSheetKey})</div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Kode</th>
                <th>Nama Guru</th>
                <th>Mapel Diampu</th>
                <th>Kelas yang Diajar</th>
                <th>JP Aktual (Grid)</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${teachersList.map((t) => {
                const jp = counts[t.code] || 0;
                const cls = classSets[t.code] ? Array.from(classSets[t.code]).join(", ") : "-";
                const subs = subjectSets[t.code] ? Array.from(subjectSets[t.code]).join(", ") : "-";
                return `
                  <tr>
                    <td><strong>${t.code}</strong></td>
                    <td><strong>${t.name}</strong></td>
                    <td>${subs}</td>
                    <td>${cls}</td>
                    <td><span class="badge ${jp > 0 ? "badge-info" : "badge-warning"}">${jp} JP</span></td>
                    <td><button class="btn btn-outline btn-sm" data-goto-teacher="${t.code}">Lihat Jadwal</button></td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">📑 Data Beban Mengajar & NIP Guru (Tabel Administrasi)</div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>No</th>
                <th>Nama / NIP</th>
                <th>Mapel Inti</th>
                <th>JP Inti</th>
                <th>Mapel Lainnya</th>
                <th>Tugas Tambahan</th>
                <th>Total JP</th>
              </tr>
            </thead>
            <tbody>
              ${window.ROSTER_TEACHER_LOADS.map((r) => `
                <tr>
                  <td>${r.no}</td>
                  <td>
                    <div style="font-weight:700;">${r.nama}</div>
                    <div style="font-size:11.5px; color:var(--text-soft);">NIP: ${r.nip}</div>
                  </td>
                  <td>${r.mapelInti}</td>
                  <td>${r.jpInti}</td>
                  <td>${r.mapelLain ? `${r.mapelLain} (${r.jpLain} JP)` : "-"}</td>
                  <td>${r.tugasTambahan} ${r.jpTambahan ? `(${r.jpTambahan} JP)` : ""}</td>
                  <td><strong>${r.totalJp} JP</strong></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;

    root.innerHTML = html;

    root.querySelectorAll("[data-goto-teacher]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedTeacher = btn.getAttribute("data-goto-teacher");
        switchTab("teacher");
      });
    });
  }

  // =========================================================================
  // VIEW 6: INFO SEKOLAH
  // =========================================================================
  function renderInfoView(root, sheet) {
    const info = window.ROSTER_SCHOOL_INFO;
    root.innerHTML = `
      <div class="info-grid">
        <div class="card">
          <div class="card-header"><div class="card-title">🏫 Daftar Wali Kelas</div></div>
          <div class="card-body">
            <ul class="simple-list">
              ${Object.entries(sheet.waliKelas || {}).map(([k, v]) => `
                <li><span class="badge badge-info">${k}</span><strong>${v}</strong></li>
              `).join("")}
            </ul>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">💼 Tugas Tambahan Guru</div></div>
          <div class="card-body">
            <ul class="simple-list">
              ${(sheet.tugasTambahan || []).map((t) => `
                <li><span>${t.jabatan}</span><strong>${t.nama}</strong></li>
              `).join("")}
            </ul>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">🧭 Guru Bimbingan & Konseling (BK)</div></div>
          <div class="card-body">
            <ul class="simple-list">
              ${(sheet.guruBK || []).map((b) => `
                <li><span class="badge badge-success">${b.kelas}</span><strong>${b.nama}</strong></li>
              `).join("")}
            </ul>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">📚 Kurikulum & Pembiasaan</div></div>
          <div class="card-body">
            <ul class="simple-list">
              ${info.kurikulum.map((k) => `
                <li><span><strong>${k.jenjang}</strong> — ${k.nama}</span><span class="badge badge-info">${k.jpPerPekan} JP/Pekan</span></li>
              `).join("")}
            </ul>
            <div style="margin-top:14px; font-weight:700; font-size:12.5px; color:var(--text-muted); margin-bottom:8px;">KEGIATAN PEMBIASAAN:</div>
            <div class="chip-wrap">
              ${info.pembiasaan.map((p) => `<span class="chip">✓ ${p}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><div class="card-title">⚽ Kegiatan Ekstrakurikuler & Kokurikuler (12 Program)</div></div>
        <div class="card-body">
          <div class="chip-wrap">
            ${info.ekstrakurikuler.map((e, i) => `<span class="chip"><strong>${i + 1}.</strong> ${e}</span>`).join("")}
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // MODAL: EDIT SEL JADWAL + CEK BENTROK LANGSUNG
  // =========================================================================
  function openEditModal(rIdx, cIdx) {
    const sheet = getSheet();
    const row = sheet.schedule[rIdx];
    const classes = window.ROSTER_SCHOOL_INFO.classes;
    const clsName = classes[cIdx];
    const parsed = parseCellCode(row.cells[cIdx], sheet);

    state.editingTarget = { rIdx, cIdx, rowNum: row.row, clsName };
    document.getElementById("editModalTitle").textContent = `Edit Jadwal — ${clsName}`;
    document.getElementById("editCellMeta").innerHTML =
      `<strong>${row.day}</strong> • Jam ke-<strong>${row.jam}</strong> (${row.time}) • Kelas <strong>${clsName}</strong>`;

    const subjSel = document.getElementById("editSubjectSelect");
    subjSel.innerHTML = Object.values(window.ROSTER_SUBJECTS)
      .map((s) => `<option value="${s.code}" ${parsed && parsed.subjectCode === s.code ? "selected" : ""}>${s.code} — ${s.name}</option>`)
      .join("");

    const teachSel = document.getElementById("editTeacherSelect");
    teachSel.innerHTML = Object.values(sheet.teachers || {})
      .sort((a, b) => a.code.localeCompare(b.code))
      .map((t) => `<option value="${t.code}" ${parsed && parsed.teacherCode === t.code ? "selected" : ""}>${t.code} — ${t.name}</option>`)
      .join("");

    updateEditPreview();
    document.getElementById("editModal").classList.add("open");
  }

  function updateEditPreview() {
    if (!state.editingTarget) return;
    const sheet = getSheet();
    const subj = document.getElementById("editSubjectSelect").value;
    const teach = document.getElementById("editTeacherSelect").value;
    const code = `${subj}.${teach}`;
    document.getElementById("editCodePreview").value = code;

    // Cek bentrok langsung pada baris yang sama
    const row = sheet.schedule[state.editingTarget.rIdx];
    const classes = window.ROSTER_SCHOOL_INFO.classes;
    const clashes = [];
    row.cells.forEach((val, idx) => {
      if (idx === state.editingTarget.cIdx) return;
      const p = parseCellCode(val, sheet);
      if (p && p.teacherCode === teach) {
        clashes.push(`${classes[idx]} (${p.subject.short})`);
      }
    });

    const warn = document.getElementById("editConflictWarn");
    if (clashes.length > 0) {
      warn.style.display = "block";
      warn.innerHTML = `⚠️ <strong>Peringatan Bentrok!</strong> Guru kode <strong>${teach}</strong> sudah terjadwal mengajar di kelas <strong>${clashes.join(", ")}</strong> pada ${row.day} Jam ke-${row.jam}.`;
    } else {
      warn.style.display = "none";
    }
  }

  async function saveCellEdit(newVal) {
    if (!state.editingTarget) return;
    const sheet = getSheet();
    const { rIdx, cIdx, rowNum } = state.editingTarget;
    sheet.schedule[rIdx].cells[cIdx] = newVal;
    window.RosterSync.saveLocalEdits(allSheets);

    document.getElementById("editModal").classList.remove("open");
    render();

    // Jika Apps Script URL aktif, langsung push 2-arah ke Google Sheets!
    const cfg = state.syncConfig;
    if (cfg.appsScriptUrl && rowNum) {
      try {
        showToast("Menyimpan ke Google Sheets...");
        await window.RosterSync.pushCellToAppsScript(cfg.appsScriptUrl, sheet.sheetName, rowNum, cIdx, newVal);
        showToast("✅ Tersimpan ke aplikasi & Google Sheets!");
      } catch (err) {
        showToast("⚠️ Tersimpan lokal, gagal push ke Sheets: " + err.message);
      }
    } else {
      showToast("✅ Perubahan jadwal tersimpan di browser.");
    }
  }

  // =========================================================================
  // SINKRONISASI GOOGLE SHEETS (LIFETIME)
  // =========================================================================
  async function performLiveSync(silent) {
    const cfg = state.syncConfig;
    const badge = document.getElementById("syncStatusBadge");
    const detail = document.getElementById("syncStatusDetail");
    const feedback = document.getElementById("syncFeedback");

    try {
      let result = null;
      if (cfg.mode === "apps_script" && cfg.appsScriptUrl) {
        result = await window.RosterSync.syncFromAppsScript(cfg.appsScriptUrl, cfg.sheetName);
      } else if (cfg.mode === "gviz" && cfg.spreadsheetUrl) {
        result = await window.RosterSync.syncFromPublicGoogleSheet(cfg.spreadsheetUrl, cfg.sheetName);
      } else {
        return;
      }

      const key = result.sheetData.sheetName.trim() || "Live Google Sheets";
      allSheets[key] = result.sheetData;
      state.activeSheetKey = key;
      window.RosterSync.saveLocalEdits(allSheets);

      const timeStr = new Date(result.syncedAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      badge.className = "badge badge-success";
      badge.textContent = `● Terhubung Live (${result.source})`;
      detail.innerHTML = `Sinkronisasi terakhir pukul <strong>${timeStr}</strong> • Tab: <strong>${key}</strong>`;
      document.getElementById("btnSyncNow").style.display = "inline-flex";

      renderRevisionSelect();
      render();
      if (!silent) {
        if (feedback) feedback.innerHTML = `<div class="alert-box alert-success">✅ Berhasil terhubung & menarik jadwal terbaru dari Google Sheets!</div>`;
        showToast("✅ Data roster berhasil disinkronkan dari Google Sheets!");
      }
    } catch (err) {
      badge.className = "badge badge-warning";
      badge.textContent = "● Mode Offline / Lokal";
      if (!silent && feedback) {
        feedback.innerHTML = `<div class="alert-box alert-danger">❌ ${err.message}</div>`;
      }
    }
  }

  function setupAutoRefresh() {
    clearInterval(state.autoRefreshTimer);
    const mins = Number(state.syncConfig.autoRefreshMinutes || 0);
    if (mins > 0 && (state.syncConfig.appsScriptUrl || (state.syncConfig.mode === "gviz" && state.syncConfig.spreadsheetUrl))) {
      state.autoRefreshTimer = setInterval(() => performLiveSync(true), mins * 60 * 1000);
    }
  }

  // Tab switcher
  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll("#navTabs .tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tabName);
    });
    render();
  }

  // =========================================================================
  // INITIALIZATION & EVENT BINDINGS
  // =========================================================================
  function init() {
    // Default selectedDay ke hari ini jika Senin-Sabtu
    const todayName = JS_DAY_TO_ROSTER[getWitaNow().getDay()];
    if (todayName) state.selectedDay = todayName;

    renderRevisionSelect();
    updateClockUI();
    setInterval(updateClockUI, 1000);
    render();

    // Revision select
    document.getElementById("revisionSelect").addEventListener("change", (e) => {
      state.activeSheetKey = e.target.value;
      render();
      showToast("Beralih ke: " + (allSheets[state.activeSheetKey].label || state.activeSheetKey));
    });

    // Main Tabs
    document.querySelectorAll("#navTabs .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Print
    document.getElementById("btnPrint").addEventListener("click", () => window.print());

    // Edit Modal controls
    document.getElementById("editSubjectSelect").addEventListener("change", updateEditPreview);
    document.getElementById("editTeacherSelect").addEventListener("change", updateEditPreview);
    document.getElementById("btnSaveCell").addEventListener("click", () => {
      saveCellEdit(document.getElementById("editCodePreview").value);
    });
    document.getElementById("btnClearCell").addEventListener("click", () => saveCellEdit(""));

    // Close modals
    document.querySelectorAll("[data-close]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.getElementById(btn.getAttribute("data-close")).classList.remove("open");
      });
    });
    document.querySelectorAll(".modal-backdrop").forEach((bg) => {
      bg.addEventListener("click", (e) => {
        if (e.target === bg) bg.classList.remove("open");
      });
    });

    // Sync Modal
    document.getElementById("btnOpenSync").addEventListener("click", () => {
      const cfg = state.syncConfig;
      document.getElementById("inputAppsScriptUrl").value = cfg.appsScriptUrl || "";
      document.getElementById("inputAppsScriptSheet").value = cfg.sheetName || "";
      document.getElementById("inputAutoRefresh").value = String(cfg.autoRefreshMinutes || 5);
      document.getElementById("inputGvizUrl").value = cfg.spreadsheetUrl || "";
      document.getElementById("inputGvizSheet").value = cfg.sheetName || "";
      document.getElementById("syncFeedback").innerHTML = "";
      document.getElementById("syncModal").classList.add("open");
    });

    document.querySelectorAll(".sync-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.synctab;
        document.querySelectorAll(".sync-tab").forEach((t) => t.classList.toggle("active", t === tab));
        ["apps_script", "gviz", "excel"].forEach((id) => {
          document.getElementById("syncPanel_" + id).style.display = id === target ? "block" : "none";
        });
      });
    });

    document.getElementById("btnTestAppsScript").addEventListener("click", async () => {
      state.syncConfig = {
        ...state.syncConfig,
        mode: "apps_script",
        appsScriptUrl: document.getElementById("inputAppsScriptUrl").value.trim(),
        sheetName: document.getElementById("inputAppsScriptSheet").value,
        autoRefreshMinutes: Number(document.getElementById("inputAutoRefresh").value)
      };
      window.RosterSync.saveConfig(state.syncConfig);
      setupAutoRefresh();
      await performLiveSync(false);
    });

    document.getElementById("btnTestGviz").addEventListener("click", async () => {
      state.syncConfig = {
        ...state.syncConfig,
        mode: "gviz",
        spreadsheetUrl: document.getElementById("inputGvizUrl").value.trim(),
        sheetName: document.getElementById("inputGvizSheet").value
      };
      window.RosterSync.saveConfig(state.syncConfig);
      setupAutoRefresh();
      await performLiveSync(false);
    });

    document.getElementById("btnSyncNow").addEventListener("click", () => performLiveSync(false));

    // Copy Google Apps Script Code.gs (bekerja baik di http:// maupun file://)
    document.getElementById("btnCopyGasCode").addEventListener("click", async () => {
      let code = "";
      try {
        const res = await fetch("google-apps-script/Code.gs");
        if (res.ok) code = await res.text();
      } catch (e) {}
      if (!code) {
        code = `// Salin kode lengkap dari file google-apps-script/Code.gs di folder proyek Anda\n// Lalu buka Google Sheets -> Ekstensi -> Apps Script -> Paste -> Deploy sebagai Web App.`;
      }
      try {
        await navigator.clipboard.writeText(code);
        showToast("📋 Kode Code.gs berhasil disalin ke clipboard!");
      } catch (e) {
        showToast("Buka file google-apps-script/Code.gs untuk menyalin kode.");
      }
    });

    // Import Excel (.xlsx)
    document.getElementById("inputExcelFile").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const fb = document.getElementById("syncFeedback");
      try {
        const imported = await window.RosterSync.importExcelFile(file);
        const keys = Object.keys(imported);
        if (keys.length === 0) throw new Error("Tidak ada sheet valid ditemukan.");
        allSheets = { ...allSheets, ...imported };
        state.activeSheetKey = keys[keys.length - 1];
        window.RosterSync.saveLocalEdits(allSheets);
        renderRevisionSelect();
        render();
        fb.innerHTML = `<div class="alert-box alert-success">✅ Berhasil mengimpor ${keys.length} tab dari <strong>${file.name}</strong>!</div>`;
        showToast("✅ File Excel berhasil diimpor!");
      } catch (err) {
        fb.innerHTML = `<div class="alert-box alert-danger">❌ ${err.message}</div>`;
      }
    });

    // Reset Local
    document.getElementById("btnResetLocal").addEventListener("click", () => {
      if (!confirm("Reset semua perubahan lokal kembali ke data asli 3 revisi?")) return;
      window.RosterSync.clearLocalEdits();
      allSheets = JSON.parse(JSON.stringify(window.ROSTER_SHEETS));
      state.activeSheetKey = Object.keys(allSheets)[0];
      renderRevisionSelect();
      render();
      showToast("♻️ Data dikembalikan ke bawaan asli.");
    });

    // Otomatis sync live ke Google Sheets saat aplikasi dibuka (lifetime auto-sync)
    if (
      (state.syncConfig.mode === "apps_script" && state.syncConfig.appsScriptUrl) ||
      (state.syncConfig.mode === "gviz" && state.syncConfig.spreadsheetUrl)
    ) {
      document.getElementById("btnSyncNow").style.display = "inline-flex";
      setupAutoRefresh();
      performLiveSync(true);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
