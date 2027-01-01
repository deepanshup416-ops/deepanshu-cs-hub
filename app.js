/* ============================================================
   दीपांशु प्रजापति (Deepanshu Prajapati) — CS स्टडी हब Engine
   Dual-Subject Switcher: Python (M1) <-> Operating System (M2)
   100% Offline-first | Cartoons | Live Tools | OS Simulators | Share
   ============================================================ */

(function () {
  "use strict";

  const STORE_KEY = "dp_cs_hub_v2";

  // Merge Python M1: Official Module I (IKS) + Units 0..12 + PDF Additions + 12 Lab Practicals
  const pyExtras = window.PYTHON_PDF_EXTRAS || [];
  const iksUnit = pyExtras.find((u) => u.id === "m1-iks");
  const pdfAddUnit = pyExtras.find((u) => u.id === "m1-pdf-additions");
  const pyLabsUnit = pyExtras.find((u) => u.id === "m1-practicals");

  const PY_UNITS = [
    ...(iksUnit ? [iksUnit] : []),
    ...(window.HINDI_UNITS_1 || []),
    ...(window.HINDI_UNITS_2 || []),
    ...(pdfAddUnit ? [pdfAddUnit] : []),
    ...(pyLabsUnit ? [pyLabsUnit] : [])
  ];

  const OS_UNITS = window.OS_UNITS || [];

  const SUBJECT_META = {
    python: {
      code: "M1 (S2-COAP2T)",
      label: "M1 • Python Programming",
      shortTitle: "Python",
      toolsBtn: "कोड टूल्स",
      pdfBtn: "Python की PDF सेव करें",
      heroChip: "दीपांशु प्रजापति • M1 Python (2025-26) • कार्टून + लाइव लैब",
      heroTitle: "Python Programming — बिल्कुल ज़ीरो से एक्सपर्ट!",
      heroDesc: "आपकी M1 आधिकारिक सिलेबस PDF के सभी 6 मॉड्यूल (IKS वैदिक गणित व पाणिनि से लेकर OOP, XML, Threading, Tkinter, NumPy, Pandas, MySQL/Flask तक) + सभी 12 Lab Practicals — आसान हिंदी और एनिमेटेड कार्टून के साथ!",
      heroCartoon: "hero",
      stats: [["6 मॉड्यूल", "IKS से Web/AI तक"], ["12 प्रैक्टिकल", "आधिकारिक M1 लैब"], ["14 कार्टून", "एनिमेटेड उदाहरण"], ["100 अंक", "30 CCE + 70 UE"]],
      units: PY_UNITS,
      toolsView: {
        id: "tools", badge: "टूल", group: "इंटरएक्टिव स्टूडियो",
        title: "Python कोड टूल्स & लाइव लैब", short: "कोड टूल्स (Live Lab)", time: "प्रैक्टिस",
        summary: "अपना खुद का Python कोड जोड़ें, सेव करें, ऑफलाइन चलाएँ, डाउनलोड करें व शेयर करें — साथ में मेट्रो स्लाइसर, पैटर्न जनरेटर और रेड एरर डॉक्टर।"
      },
      quizView: {
        id: "quiz", badge: "क्विज़", group: "इंटरएक्टिव स्टूडियो",
        title: "Python हिंदी क्विज़ (20 सवाल)", short: "Python क्विज़ (20)", time: "10 मिनट",
        summary: "M1 Python के 20 आसान हिंदी MCQ सवाल — तुरंत स्कोर व समझ के साथ!"
      },
      quiz: window.HINDI_QUIZ || []
    },
    os: {
      code: "M2 (Theory + Lab)",
      label: "M2 • Operating System",
      shortTitle: "OS",
      toolsBtn: "OS सिमुलेटर",
      pdfBtn: "OS की PDF सेव करें",
      heroChip: "दीपांशु प्रजापति • M2 Operating System (2025-26) • सिमुलेटर + कार्टून",
      heroTitle: "Operating System — आसान हिंदी & लाइव सिमुलेटर!",
      heroDesc: "आपकी M2 आधिकारिक सिलेबस PDF के सभी 6 मॉड्यूल (IKS न्याय-मीमांसा, Booting, CPU Scheduling, Deadlock, Paging/LRU, File/Disk/RAID, Security & Cloud OS) + सभी 20 OS Practical Tasks और लाइव Gantt / Page / Disk / chmod सिमुलेटर!",
      heroCartoon: "osHero",
      stats: [["6 मॉड्यूल", "IKS से Cloud OS तक"], ["20 प्रैक्टिकल", "C, Shell व Python"], ["4 सिमुलेटर", "Gantt, LRU, Disk, chmod"], ["100 अंक", "30 CCE + 70 UE"]],
      units: OS_UNITS,
      toolsView: {
        id: "tools", badge: "सिमु", group: "इंटरएक्टिव OS लैब",
        title: "OS लाइव सिमुलेटर स्टूडियो", short: "OS सिमुलेटर (4 टूल्स)", time: "लैब",
        summary: "अपने खुद के नंबर डालकर तुरंत Gantt Chart (FCFS/SJF/Round Robin), Page Replacement (FIFO/LRU), Disk Scheduling (FCFS/SSTF/SCAN/C-SCAN) और Linux chmod कैलकुलेटर चलाएँ!"
      },
      quizView: {
        id: "quiz", badge: "क्विज़", group: "इंटरएक्टिव OS लैब",
        title: "Operating System क्विज़ (20 सवाल)", short: "OS क्विज़ (20)", time: "10 मिनट",
        summary: "M2 Operating System के 20 सबसे ज़रूरी परीक्षा व वाइवा सवाल!"
      },
      quiz: window.OS_QUIZ || []
    }
  };

  function getStarterScripts() {
    const base = JSON.parse(JSON.stringify(window.DEFAULT_USER_SCRIPTS || []));
    base.push({
      id: "sc-vedic",
      name: "वैदिक_गुणा_Lab11.py",
      code: `# Lab 11: एकाधिकेन पूर्वेण (5 पर अंत वाली संख्या का वर्ग)\nn = 35\nk = n // 10\nprint("35 का वैदिक वर्ग:", k * (k + 1) * 100 + 25)`
    });
    return base;
  }

  function defaultState() {
    return {
      subject: "python",
      view: "home",
      toolTab: "notebook",
      osTab: "cpu",
      theme: "light",
      scale: 1,
      done: { python: [], os: [] },
      quizAns: { python: {}, os: {} },
      scripts: getStarterScripts(),
      activeScriptId: "sc-1"
    };
  }

  let state = loadState();
  let pyodide = null;
  let pyLoading = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return defaultState();
      const p = JSON.parse(raw);
      const b = defaultState();
      return {
        ...b, ...p,
        done: { python: p.done?.python || [], os: p.done?.os || [] },
        quizAns: { python: p.quizAns?.python || {}, os: p.quizAns?.os || {} },
        scripts: Array.isArray(p.scripts) && p.scripts.length ? p.scripts : b.scripts
      };
    } catch { return defaultState(); }
  }

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch {}
  }

  function curMeta() { return SUBJECT_META[state.subject] || SUBJECT_META.python; }
  function curViews() { const m = curMeta(); return [...m.units, m.toolsView, m.quizView]; }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function fmt(s) { return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>"); }

  function hlPy(raw) {
    const toL = (n) => {
      let out = "", x = n;
      do { out = String.fromCharCode(65 + (x % 26)) + out; x = Math.floor(x / 26) - 1; } while (x >= 0);
      return out;
    };
    const kw = /\b(def|class|return|if|elif|else|for|while|in|not|and|or|is|import|from|as|try|except|finally|raise|with|break|continue|pass|lambda|yield|True|False|None|include|int|void)\b/g;
    const bi = /\b(print|printf|input|len|range|type|int|float|str|bool|list|tuple|set|dict|sum|min|max|round|sorted|open|abs|fork|wait|getpid|getppid)\b(?=\()/g;

    return esc(raw).split("\n").map((line) => {
      let code = line, com = "", q = null;
      for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if ((c === "'" || c === '"') && line[i - 1] !== "\\") { if (!q) q = c; else if (q === c) q = null; }
        if ((c === "#" && !q) || (c === "/" && line[i + 1] === "/" && !q)) {
          code = line.slice(0, i); com = line.slice(i); break;
        }
      }
      const strs = [];
      code = code.replace(/(&quot;(?:\\.|(?!&quot;).)*&quot;|'(?:\\.|[^'\\])*')/g, (m) => {
        const idx = strs.length; strs.push(`<span class="tok-str">${m}</span>`);
        return `\u0001${toL(idx)}\u0002`;
      });
      code = code.replace(kw, '<span class="tok-kw">$1</span>')
        .replace(bi, '<span class="tok-bi">$1</span>')
        .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
      code = code.replace(/\u0001([A-Z]+)\u0002/g, (_, ls) => {
        let idx = 0; for (let i = 0; i < ls.length; i++) idx = idx * 26 + (ls.charCodeAt(i) - 64);
        return strs[idx - 1] ?? "";
      });
      return com ? `${code}<span class="tok-com">${com}</span>` : code;
    }).join("\n");
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg; el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { el.hidden = true; }, 2200);
  }

  function applyChrome() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.style.setProperty("--scale", String(state.scale));
    document.body.setAttribute("data-subject", state.subject);

    const m = curMeta();
    document.getElementById("sw-python").classList.toggle("active", state.subject === "python");
    document.getElementById("sw-python").setAttribute("aria-selected", String(state.subject === "python"));
    document.getElementById("sw-os").classList.toggle("active", state.subject === "os");
    document.getElementById("sw-os").setAttribute("aria-selected", String(state.subject === "os"));
    document.getElementById("sidebar-subject-tag").textContent = m.label;
    document.getElementById("quick-tools-label").textContent = m.toolsBtn;
    document.getElementById("full-pdf-btn").textContent = m.pdfBtn;
    document.getElementById("side-progress-title").textContent = `${m.shortTitle} प्रगति`;
  }

  function setSubject(subj, view = "home") {
    state.subject = subj;
    state.view = view;
    saveState();
    applyChrome();
    renderSidebar();
    renderView();
    closeDrawer();
    toast(subj === "os" ? "🖥️ Operating System (M2) खुल गया!" : "🐍 Python Programming (M1) खुल गया!");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderSidebar() {
    const views = curViews();
    const doneList = state.done[state.subject] || [];
    const doneCnt = views.filter((v) => doneList.includes(v.id)).length;
    document.getElementById("side-progress-label").textContent = `${doneCnt} / ${views.length}`;
    document.getElementById("side-progress-fill").style.width = `${Math.round((doneCnt / views.length) * 100)}%`;

    let html = `<button type="button" class="nav-item ${state.view === "home" ? "active" : ""}" data-go="home">
      <span class="nav-badge">🏠</span><span class="nav-title">मुख्य पृष्ठ (Home)</span>
    </button>`;

    const groups = [], map = {};
    views.forEach((v) => {
      if (!map[v.group]) { map[v.group] = []; groups.push(v.group); }
      map[v.group].push(v);
    });
    groups.forEach((g) => {
      html += `<div class="nav-group">${esc(g)}</div>`;
      map[g].forEach((v) => {
        const isDone = doneList.includes(v.id);
        html += `<button type="button" class="nav-item ${state.view === v.id ? "active" : ""} ${isDone ? "done" : ""}" data-go="${v.id}">
          <span class="nav-badge">${isDone ? "✓" : esc(v.badge.replace("अध्याय ", "").replace("मॉड्यूल ", "M"))}</span>
          <span class="nav-title">${esc(v.short || v.title)}</span>
        </button>`;
      });
    });
    const nav = document.getElementById("sidebar-nav");
    nav.innerHTML = html;
    nav.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => go(b.dataset.go)));
  }

  function closeDrawer() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebar-backdrop").classList.remove("show");
    document.getElementById("menu-toggle").setAttribute("aria-expanded", "false");
  }

  function go(viewId, secId, optSubj) {
    if (optSubj && optSubj !== state.subject) {
      state.subject = optSubj;
      applyChrome();
    }
    state.view = viewId;
    saveState();
    renderSidebar();
    renderView();
    closeDrawer();
    if (history.replaceState && !location.hash.startsWith("#share=")) {
      history.replaceState(null, "", `#${state.subject}:${viewId}`);
    }
    if (secId) setTimeout(() => document.getElementById(secId)?.scrollIntoView({ behavior: "smooth" }), 50);
    else window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderCartoon(key, cap) {
    const fn = window.CARTOONS?.[key];
    return fn ? `<div class="cartoon-box reveal">${fn()}${cap ? `<div class="cartoon-caption">🎬 ${fmt(cap)}</div>` : ""}</div>` : "";
  }
  function renderCode(c, id) {
    return `<div class="code-box">
      <div class="code-top"><span>${esc(c.t || "code.py")}</span><div class="code-btns">
        <button type="button" class="c-btn" data-copy="${id}">कॉपी</button>
        ${state.subject === "python" ? `<button type="button" class="c-btn" data-send-lab="${id}">टूल में चलाओ</button>` : ""}
      </div></div>
      <pre><code id="${id}">${hlPy(c.s)}</code></pre>
      ${c.o ? `<div class="code-out"><small>आउटपुट</small>${esc(c.o)}</div>` : ""}
    </div>`;
  }
  function renderTable(tb) {
    return `<div class="table-wrap"><table><thead><tr>${tb.head.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
      <tbody>${tb.rows.map((r) => `<tr>${r.map((x) => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  function renderSection(s, prefix) {
    let html = `<section class="card-section reveal" id="${esc(s.id)}"><h2>${fmt(s.h)}</h2>`;
    if (s.cartoon) html += renderCartoon(s.cartoon, s.caption);
    if (s.p) s.p.forEach((p) => { html += `<p>${p}</p>`; });
    if (s.bullets) html += `<ul>${s.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`;
    if (s.story) html += `<div class="callout callout-story"><strong class="c-title">📖 ${esc(s.story.t)}</strong><p>${s.story.d}</p></div>`;
    if (s.table) html += renderTable(s.table);
    if (s.table2) html += renderTable(s.table2);
    if (s.code) s.code.forEach((c, i) => { html += renderCode(c, `${prefix}-${i}`); });
    if (s.warn) html += `<div class="callout callout-warn"><strong class="c-title">⚠️ ${esc(s.warn.t)}</strong><p>${s.warn.d}</p></div>`;
    if (s.tip) html += `<div class="callout callout-tip"><strong class="c-title">💡 ${esc(s.tip.t)}</strong><p>${s.tip.d}</p></div>`;
    if (s.exam) html += `<details class="exam-acc"><summary>🎓 ${esc(s.exam.t)}</summary><div class="exam-acc-body">${s.exam.b}</div></details>`;
    return html + `</section>`;
  }

  function renderHome() {
    const m = curMeta();
    const views = curViews();
    const doneList = state.done[state.subject] || [];
    const first = m.units[0];
    const otherSubj = state.subject === "python" ? "os" : "python";
    const otherLabel = otherSubj === "os" ? "🖥️ Operating System (M2) पर स्विच करें" : "🐍 Python (M1) पर स्विच करें";

    return `
      <section class="hero reveal">
        <div>
          <span class="hero-chip">${esc(m.heroChip)}</span>
          <h1>${esc(m.heroTitle)}</h1>
          <p>${esc(m.heroDesc)}</p>
          <div class="hero-btns">
            <button type="button" class="btn btn-primary" data-go="${first.id}">🚀 ${esc(first.badge)} से शुरू करें</button>
            <button type="button" class="btn btn-tool" data-go="tools">🛠️ ${esc(m.toolsBtn)}</button>
            <button type="button" class="btn btn-secondary" data-jump-subject="${otherSubj}">${otherLabel}</button>
          </div>
        </div>
        <div class="hero-art">${window.CARTOONS[m.heroCartoon]()}</div>
      </section>

      <div class="syllabus-meta reveal">
        <div class="meta-pill-box"><small>बनाया गया (Owner)</small><strong>दीपांशु प्रजापति (Deepanshu Prajapati)</strong></div>
        <div class="meta-pill-box"><small>कोर्स कोड</small><strong>${esc(m.code)}</strong></div>
        <div class="meta-pill-box"><small>क्रेडिट व लेक्चर</small><strong>4 Theory + 2 Practical (60 Hrs)</strong></div>
        <div class="meta-pill-box"><small>अंक योजना (Passing: 35)</small><strong>30 CCE + 70 University = 100</strong></div>
      </div>

      <div class="stat-strip reveal">
        ${m.stats.map(([a, b]) => `<div class="stat-card"><strong>${esc(a)}</strong><span>${esc(b)}</span></div>`).join("")}
      </div>

      <h2 class="section-heading">${esc(m.shortTitle)} — सभी अध्याय व टूल्स</h2>
      <div class="unit-grid">
        ${views.map((v) => {
          const isDone = doneList.includes(v.id);
          return `<button type="button" class="unit-card reveal" data-go="${v.id}">
            <div class="unit-card-top">
              <span class="pill ${isDone ? "pill-teal" : "pill-indigo"}">${isDone ? "✓ पूरा" : esc(v.badge)}</span>
              <span class="pill pill-amber">${esc(v.time)}</span>
            </div>
            <h3>${esc(v.title)}</h3>
            <p>${esc(v.summary.slice(0, 96))}...</p>
          </button>`;
        }).join("")}
      </div>
    `;
  }

  function renderHeader(item) {
    const isDone = (state.done[state.subject] || []).includes(item.id);
    return `<header class="lesson-head reveal">
      <div class="lesson-head-top">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <span class="pill pill-indigo">${esc(item.badge)}</span>
          <span class="pill pill-amber">${esc(item.time)}</span>
          ${isDone ? '<span class="pill pill-teal">पूरा ✓</span>' : ""}
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-sm btn-share" data-open-share>शेयर</button>
          <button type="button" class="btn btn-sm ${isDone ? "btn-success" : "btn-primary"}" data-done="${item.id}">${isDone ? "✓ पूरा" : "पूरा मानें"}</button>
        </div>
      </div>
      <h1>${fmt(item.title)}</h1>
      <p>${fmt(item.summary)}</p>
    </header>`;
  }

  function renderPager(id) {
    const views = curViews();
    const idx = views.findIndex((x) => x.id === id);
    const prev = idx > 0 ? views[idx - 1] : null;
    const next = idx < views.length - 1 ? views[idx + 1] : null;
    return `<div class="pager">
      ${prev ? `<button type="button" class="pager-btn" data-go="${prev.id}"><small>← पिछला</small><strong>${esc(prev.short)}</strong></button>` : "<div></div>"}
      ${next ? `<button type="button" class="pager-btn next" data-go="${next.id}"><small>अगला →</small><strong>${esc(next.short)}</strong></button>` : "<div></div>"}
    </div>`;
  }

  /* ============================================================
     SAFE OFFLINE PYTHON-LITE INTERPRETER
     ============================================================ */
  function runOfflinePython(src) {
    const lines = src.replace(/\r\n/g, "\n").split("\n");
    const env = {}, out = [];
    let ops = 0;
    const splitArgs = (str) => {
      const res = []; let cur = "", d = 0, q = null;
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        if ((ch === '"' || ch === "'") && str[i - 1] !== "\\") { if (!q) q = ch; else if (q === ch) q = null; cur += ch; }
        else if (!q && (ch === "(" || ch === "[" || ch === "{")) { d++; cur += ch; }
        else if (!q && (ch === ")" || ch === "]" || ch === "}")) { d--; cur += ch; }
        else if (!q && d === 0 && ch === ",") { res.push(cur.trim()); cur = ""; }
        else cur += ch;
      }
      if (cur.trim()) res.push(cur.trim());
      return res;
    };
    const pyStr = (v) => v === true ? "True" : v === false ? "False" : v === null ? "None" : Array.isArray(v) ? "[" + v.map((x) => typeof x === "string" ? `'${x}'` : pyStr(x)).join(", ") + "]" : String(v);
    const topAt = (s, pos) => {
      let d = 0, q = null;
      for (let i = 0; i < pos; i++) {
        const c = s[i];
        if ((c === '"' || c === "'") && s[i - 1] !== "\\") { if (!q) q = c; else if (q === c) q = null; }
        else if (!q && (c === "(" || c === "[" || c === "{")) d++;
        else if (!q && (c === ")" || c === "]" || c === "}")) d--;
      }
      return !q && d === 0;
    };
    const findOp = (s, op) => {
      let d = 0, q = null;
      for (let i = 0; i <= s.length - op.length; i++) {
        const c = s[i];
        if ((c === '"' || c === "'") && s[i - 1] !== "\\") { if (!q) q = c; else if (q === c) q = null; }
        else if (!q && (c === "(" || c === "[")) d++;
        else if (!q && (c === ")" || c === "]")) d--;
        else if (!q && d === 0 && s.slice(i, i + op.length) === op) {
          if ((op === ">" || op === "<") && s[i + 1] === "=") continue;
          return i;
        }
      }
      return -1;
    };
    const evalExpr = (raw) => {
      const s = raw.trim();
      if (!s) return "";
      if (s === "True") return true; if (s === "False") return false; if (s === "None") return null;
      if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
      if ((s.startsWith('f"') && s.endsWith('"')) || (s.startsWith("f'") && s.endsWith("'"))) {
        return s.slice(2, -1).replace(/\{([^}]+)\}/g, (_, inner) => {
          const [ep, fp] = inner.split(":");
          const val = evalExpr(ep);
          return fp && /^\.\d+f$/.test(fp.trim()) ? Number(val).toFixed(parseInt(fp.trim().slice(1), 10)) : pyStr(val);
        });
      }
      if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) return s.slice(1, -1).replace(/\\n/g, "\n");
      if (s.startsWith("[") && s.endsWith("]")) { const inner = s.slice(1, -1).trim(); return inner ? splitArgs(inner).map(evalExpr) : []; }
      if (s.startsWith("(") && s.endsWith(")")) {
        let d = 0, w = true;
        for (let i = 0; i < s.length - 1; i++) { if (s[i] === "(") d++; else if (s[i] === ")") d--; if (d === 0) { w = false; break; } }
        if (w) return evalExpr(s.slice(1, -1));
      }
      const fm = s.match(/^([a-zA-Z_]\w*)\((.*)\)$/);
      if (fm) {
        const fn = fm[1], args = fm[2].trim() ? splitArgs(fm[2]).map(evalExpr) : [];
        if (fn === "len") return args[0]?.length ?? 0;
        if (fn === "sum") return (args[0] || []).reduce((a, b) => a + b, 0);
        if (fn === "min") return Math.min(...(Array.isArray(args[0]) ? args[0] : args));
        if (fn === "max") return Math.max(...(Array.isArray(args[0]) ? args[0] : args));
        if (fn === "abs") return Math.abs(args[0]);
        if (fn === "int") return parseInt(args[0], 10);
        if (fn === "float") return parseFloat(args[0]);
        if (fn === "str") return pyStr(args[0]);
        if (fn === "round") return Number(Number(args[0]).toFixed(args[1] || 0));
      }
      for (const op of [" or ", " and "]) {
        const ix = findOp(s, op);
        if (ix !== -1) return op === " or " ? (evalExpr(s.slice(0, ix)) || evalExpr(s.slice(ix + op.length))) : (evalExpr(s.slice(0, ix)) && evalExpr(s.slice(ix + op.length)));
      }
      if (s.startsWith("not ")) return !evalExpr(s.slice(4));
      for (const op of ["==", "!=", ">=", "<=", ">", "<"]) {
        const ix = findOp(s, op);
        if (ix !== -1) {
          const L = evalExpr(s.slice(0, ix)), R = evalExpr(s.slice(ix + op.length));
          return op === "==" ? L === R : op === "!=" ? L !== R : op === ">=" ? L >= R : op === "<=" ? L <= R : op === ">" ? L > R : L < R;
        }
      }
      for (let i = s.length - 1; i > 0; i--) {
        if ((s[i] === "+" || s[i] === "-") && topAt(s, i)) {
          const pv = s.slice(0, i).trim();
          if (pv && !/[+\-*/%(=<>]/.test(pv[pv.length - 1])) return s[i] === "+" ? evalExpr(pv) + evalExpr(s.slice(i + 1)) : evalExpr(pv) - evalExpr(s.slice(i + 1));
        }
      }
      for (let i = s.length - 1; i > 0; i--) {
        if (!topAt(s, i)) continue;
        if (s[i] === "/" && s[i - 1] === "/") return Math.floor(evalExpr(s.slice(0, i - 1)) / evalExpr(s.slice(i + 1)));
        if (s[i] === "*" && s[i - 1] !== "*" && s[i + 1] !== "*") {
          const L = evalExpr(s.slice(0, i)), R = evalExpr(s.slice(i + 1));
          return typeof L === "string" ? L.repeat(Math.max(0, R)) : L * R;
        }
        if (s[i] === "/" && s[i - 1] !== "/" && s[i + 1] !== "/") return evalExpr(s.slice(0, i)) / evalExpr(s.slice(i + 1));
        if (s[i] === "%") return evalExpr(s.slice(0, i)) % evalExpr(s.slice(i + 1));
      }
      const pi = findOp(s, "**"); if (pi !== -1) return evalExpr(s.slice(0, pi)) ** evalExpr(s.slice(pi + 2));
      if (/^[a-zA-Z_]\w*$/.test(s) && s in env) return env[s];
      throw new Error(`ऑफलाइन लाइट रनर ने यह लाइन नहीं समझी: ${s}\n('⚡ असली Python 3' बटन दबाएँ!)`);
    };
    const strip = (l) => {
      let q = null;
      for (let i = 0; i < l.length; i++) {
        const c = l[i];
        if ((c === '"' || c === "'") && l[i - 1] !== "\\") { if (!q) q = c; else if (q === c) q = null; }
        else if (!q && c === "#") return l.slice(0, i);
      }
      return l;
    };
    const getBlk = (st, base) => {
      let i = st, ind = base + 4, seen = false;
      while (i < lines.length) {
        const cl = strip(lines[i]);
        if (!cl.trim()) { i++; continue; }
        const sp = cl.match(/^ */)[0].length;
        if (sp > base) { if (!seen) { ind = sp; seen = true; } i++; } else break;
      }
      return { end: i, indent: ind };
    };
    const exec = (st, en, minI) => {
      let i = st;
      while (i < en) {
        if (++ops > 2000) throw new Error("लूप बहुत ज़्यादा बार चला!");
        const raw = strip(lines[i]);
        if (!raw.trim()) { i++; continue; }
        const ind = raw.match(/^ */)[0].length;
        if (ind < minI) break;
        const s = raw.trim();
        if (s.startsWith("if ") && s.endsWith(":")) {
          let ran = false, j = i;
          while (j < en) {
            const h = strip(lines[j]).trim(), hi = strip(lines[j]).match(/^ */)[0].length;
            if (hi !== ind) break;
            if (j === i || (h.startsWith("elif ") && h.endsWith(":")) || h === "else:") {
              const blk = getBlk(j + 1, ind);
              if (!ran && (h === "else:" || evalExpr(h.replace(/^(if|elif)\s+/, "").slice(0, -1)))) { exec(j + 1, blk.end, blk.indent); ran = true; }
              j = blk.end;
              const nh = j < en ? strip(lines[j]).trim() : "";
              if (!(nh.startsWith("elif ") || nh === "else:")) break;
            } else break;
          }
          i = j; continue;
        }
        const fm = s.match(/^for\s+([a-zA-Z_]\w*)\s+in\s+range\((.+)\):$/);
        if (fm) {
          const ra = splitArgs(fm[2]).map(evalExpr);
          let a = 0, b = 0, sp = 1;
          if (ra.length === 1) b = ra[0]; else if (ra.length === 2) { a = ra[0]; b = ra[1]; } else { a = ra[0]; b = ra[1]; sp = ra[2]; }
          const blk = getBlk(i + 1, ind);
          for (let k = a; sp > 0 ? k < b : k > b; k += sp) { env[fm[1]] = k; exec(i + 1, blk.end, blk.indent); }
          i = blk.end; continue;
        }
        if (s.startsWith("while ") && s.endsWith(":")) {
          const blk = getBlk(i + 1, ind);
          while (evalExpr(s.slice(6, -1))) { if (++ops > 2000) throw new Error("लूप बहुत बड़ा!"); exec(i + 1, blk.end, blk.indent); }
          i = blk.end; continue;
        }
        const pm = s.match(/^print\((.*)\)$/);
        if (pm) {
          const ra = pm[1].trim() ? splitArgs(pm[1]) : [];
          let sep = " ", endC = "\n"; const vs = [];
          ra.forEach((a) => { if (a.startsWith("sep=")) sep = evalExpr(a.slice(4)); else if (a.startsWith("end=")) endC = evalExpr(a.slice(4)); else vs.push(pyStr(evalExpr(a))); });
          out.push(vs.join(sep) + endC); i++; continue;
        }
        const am = s.match(/^([a-zA-Z_]\w*)\s*(\+=|-=|\*=)\s*(.+)$/);
        if (am) { const v = evalExpr(am[3]); env[am[1]] = am[2] === "+=" ? (env[am[1]] || 0) + v : am[2] === "-=" ? (env[am[1]] || 0) - v : (env[am[1]] || 0) * v; i++; continue; }
        const eq = s.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);
        if (eq) { env[eq[1]] = evalExpr(eq[2]); i++; continue; }
        throw new Error(`लाइन ${i + 1} के लिए '⚡ असली Python 3' दबाएँ:\n${s}`);
      }
    };
    exec(0, lines.length, 0);
    return out.join("") || "(कोड ठीक से चला — कोई print आउटपुट नहीं था)";
  }

  /* ============================================================
     DUAL TOOLS STUDIO (Python Tools <-> OS Simulators!)
     ============================================================ */
  function renderTools() {
    const m = curMeta();
    if (state.subject === "os") {
      const t = state.osTab;
      return `${renderHeader(m.toolsView)}
        <div class="tool-tabs">
          <button type="button" class="tab-btn ${t === "cpu" ? "active" : ""}" data-otab="cpu">⚡ CPU Scheduling (Gantt)</button>
          <button type="button" class="tab-btn ${t === "page" ? "active" : ""}" data-otab="page">📄 Page Replacement</button>
          <button type="button" class="tab-btn ${t === "disk" ? "active" : ""}" data-otab="disk">💿 Disk Scheduling</button>
          <button type="button" class="tab-btn ${t === "chmod" ? "active" : ""}" data-otab="chmod">🐧 Linux chmod</button>
        </div>
        <div id="tool-stage" class="card-section reveal"></div>${renderPager("tools")}`;
    }
    const t = state.toolTab;
    return `${renderHeader(m.toolsView)}
      <div class="tool-tabs">
        <button type="button" class="tab-btn ${t === "notebook" ? "active" : ""}" data-tab="notebook">📝 मेरा Python नोटबुक</button>
        <button type="button" class="tab-btn ${t === "metro" ? "active" : ""}" data-tab="metro">🚇 मेट्रो स्लाइसर</button>
        <button type="button" class="tab-btn ${t === "pattern" ? "active" : ""}" data-tab="pattern">⭐ पैटर्न जनरेटर</button>
        <button type="button" class="tab-btn ${t === "doctor" ? "active" : ""}" data-tab="doctor">🩺 एरर डॉक्टर</button>
      </div>
      <div id="tool-stage" class="card-section reveal"></div>${renderPager("tools")}`;
  }

  function wireTools() {
    const st = document.getElementById("tool-stage");
    if (state.subject === "os") {
      document.querySelectorAll("[data-otab]").forEach((b) => b.addEventListener("click", () => { state.osTab = b.dataset.otab; saveState(); renderView(); }));
      if (state.osTab === "cpu") mountCpuSim(st);
      else if (state.osTab === "page") mountPageSim(st);
      else if (state.osTab === "disk") mountDiskSim(st);
      else mountChmodSim(st);
      return;
    }
    document.querySelectorAll("[data-tab]").forEach((b) => b.addEventListener("click", () => { state.toolTab = b.dataset.tab; saveState(); renderView(); }));
    if (state.toolTab === "notebook") mountNotebook(st);
    else if (state.toolTab === "metro") mountMetro(st);
    else if (state.toolTab === "pattern") mountPatternGen(st);
    else mountErrorDoctor(st);
  }

  /* ---------- OS Simulator 1: CPU Scheduling + Gantt Chart ---------- */
  function mountCpuSim(el) {
    let burstsStr = "5, 3, 8, 6", algo = "fcfs", q = 3;
    const colors = ["#4f46e5", "#0d9488", "#d97706", "#e11d48", "#0284c7", "#7c3aed"];
    const calc = () => {
      const bts = burstsStr.split(/[,\s]+/).map(Number).filter((n) => n > 0 && isFinite(n)).slice(0, 8);
      if (!bts.length) return null;
      const procs = bts.map((bt, i) => ({ id: `P${i + 1}`, bt, rem: bt, ct: 0, color: colors[i % colors.length] }));
      const gantt = []; let t = 0;
      if (algo === "fcfs") {
        procs.forEach((p) => { gantt.push({ id: p.id, s: t, e: t + p.bt, c: p.color }); t += p.bt; p.ct = t; });
      } else if (algo === "sjf") {
        [...procs].sort((a, b) => a.bt - b.bt).forEach((p) => { gantt.push({ id: p.id, s: t, e: t + p.bt, c: p.color }); t += p.bt; p.ct = t; });
      } else {
        const qq = Math.max(1, Number(q) || 2);
        const queue = procs.map((p) => p);
        while (queue.length) {
          const p = queue.shift();
          const run = Math.min(qq, p.rem);
          gantt.push({ id: p.id, s: t, e: t + run, c: p.color });
          t += run; p.rem -= run;
          if (p.rem > 0) queue.push(p); else p.ct = t;
        }
      }
      const rows = procs.map((p) => ({ ...p, tat: p.ct, wt: p.ct - p.bt }));
      const avgWt = (rows.reduce((a, r) => a + r.wt, 0) / rows.length).toFixed(2);
      const avgTat = (rows.reduce((a, r) => a + r.tat, 0) / rows.length).toFixed(2);
      return { gantt, total: t, rows, avgWt, avgTat };
    };
    const draw = () => {
      const r = calc();
      el.innerHTML = `<h2 style="margin-top:0;">⚡ CPU Scheduling सिमुलेटर (Live Gantt Chart)</h2>
        <div class="row-wrap">
          <label>Burst Times: <input id="cpu-bt" class="text-input" value="${esc(burstsStr)}" style="width:170px;"/></label>
          <select id="cpu-algo" class="text-input" style="width:185px;">
            <option value="fcfs" ${algo === "fcfs" ? "selected" : ""}>FCFS (पहले आओ पहले पाओ)</option>
            <option value="sjf" ${algo === "sjf" ? "selected" : ""}>SJF (सबसे छोटा पहले)</option>
            <option value="rr" ${algo === "rr" ? "selected" : ""}>Round Robin</option>
          </select>
          ${algo === "rr" ? `<label>Quantum: <input id="cpu-q" type="number" min="1" max="10" class="text-input" value="${q}" style="width:72px;"/></label>` : ""}
          <button type="button" class="btn btn-primary btn-sm" id="cpu-go">चलाएँ</button>
        </div>
        ${r ? `<div class="gantt-strip">${r.gantt.map((g) => `<div class="gantt-block" style="flex:${g.e - g.s};background:${g.c}"><span>${g.id}</span><small>${g.s}→${g.e}</small></div>`).join("")}</div>
          <div class="table-wrap"><table><thead><tr><th>Process</th><th>Burst (BT)</th><th>Completion (CT)</th><th>Turnaround (TAT)</th><th>Waiting (WT)</th></tr></thead>
          <tbody>${r.rows.map((x) => `<tr><td><strong>${x.id}</strong></td><td>${x.bt}</td><td>${x.ct}</td><td>${x.tat}</td><td>${x.wt}</td></tr>`).join("")}</tbody></table></div>
          <div class="callout callout-tip"><strong class="c-title">औसत नतीजा (Arrival Time = 0 मानकर)</strong><p>Avg Waiting Time = <strong>${r.avgWt}</strong> &nbsp;|&nbsp; Avg Turnaround Time = <strong>${r.avgTat}</strong> &nbsp;|&nbsp; कुल समय = <strong>${r.total}</strong></p></div>` : `<p class="muted">सही नंबर कॉमा से लिखो (जैसे 5, 3, 8, 6)</p>`}`;
      el.querySelector("#cpu-go").addEventListener("click", () => {
        burstsStr = el.querySelector("#cpu-bt").value;
        algo = el.querySelector("#cpu-algo").value;
        const qi = el.querySelector("#cpu-q"); if (qi) q = Number(qi.value) || 2;
        draw();
      });
      el.querySelector("#cpu-algo").addEventListener("change", (e) => { algo = e.target.value; draw(); });
    };
    draw();
  }

  /* ---------- OS Simulator 2: Page Replacement (FIFO & LRU) ---------- */
  function mountPageSim(el) {
    let refStr = "7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3", framesN = 3, algo = "fifo";
    const run = () => {
      const refs = refStr.split(/[,\s]+/).map(Number).filter((n) => !isNaN(n)).slice(0, 16);
      const fr = [], rec = [], cols = [];
      let faults = 0, hits = 0;
      refs.forEach((p, idx) => {
        const hit = fr.includes(p);
        if (hit) { hits++; rec[fr.indexOf(p)] = idx; }
        else {
          faults++;
          if (fr.length < framesN) { fr.push(p); rec.push(idx); }
          else if (algo === "fifo") { fr.shift(); fr.push(p); }
          else {
            let lruI = 0; for (let k = 1; k < rec.length; k++) if (rec[k] < rec[lruI]) lruI = k;
            fr[lruI] = p; rec[lruI] = idx;
          }
        }
        cols.push({ p, hit, snap: [...fr] });
      });
      return { cols, faults, hits, total: refs.length };
    };
    const draw = () => {
      const r = run();
      el.innerHTML = `<h2 style="margin-top:0;">📄 Page Replacement सिमुलेटर (FIFO / LRU)</h2>
        <div class="row-wrap">
          <label>Reference String: <input id="pg-ref" class="text-input" value="${esc(refStr)}" style="width:240px;"/></label>
          <label>Frames: <input id="pg-fr" type="number" min="2" max="5" class="text-input" value="${framesN}" style="width:66px;"/></label>
          <select id="pg-algo" class="text-input" style="width:120px;">
            <option value="fifo" ${algo === "fifo" ? "selected" : ""}>FIFO</option>
            <option value="lru" ${algo === "lru" ? "selected" : ""}>LRU</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="pg-run">गणना करें</button>
        </div>
        <div class="frame-grid">${r.cols.map((c) => `<div class="frame-col ${c.hit ? "hit" : "fault"}">
          <div class="frame-ref">${c.p}</div>
          ${Array.from({ length: framesN }, (_, i) => `<div class="frame-cell">${c.snap[i] ?? "-"}</div>`).join("")}
          <div class="frame-tag">${c.hit ? "HIT" : "FAULT"}</div>
        </div>`).join("")}</div>
        <div class="callout callout-tip"><strong class="c-title">नतीजा (${algo.toUpperCase()})</strong><p>कुल Page Faults = <strong>${r.faults}</strong> &nbsp;|&nbsp; कुल Hits = <strong>${r.hits}</strong> &nbsp;|&nbsp; Fault Ratio = <strong>${r.total ? ((r.faults / r.total) * 100).toFixed(1) : 0}%</strong></p></div>`;
      el.querySelector("#pg-run").addEventListener("click", () => {
        refStr = el.querySelector("#pg-ref").value;
        framesN = Math.max(2, Math.min(5, Number(el.querySelector("#pg-fr").value) || 3));
        algo = el.querySelector("#pg-algo").value;
        draw();
      });
    };
    draw();
  }

  /* ---------- OS Simulator 3: Disk Scheduling ---------- */
  function mountDiskSim(el) {
    let reqStr = "98, 183, 37, 122, 14, 124, 65, 67", head = 53, algo = "sstf";
    const run = () => {
      const reqs = reqStr.split(/[,\s]+/).map(Number).filter((n) => n >= 0 && n <= 199);
      const order = [head]; let cur = head, move = 0;
      if (algo === "fcfs") {
        reqs.forEach((r) => { move += Math.abs(r - cur); cur = r; order.push(r); });
      } else if (algo === "sstf") {
        const left = [...reqs];
        while (left.length) {
          let bi = 0;
          for (let i = 1; i < left.length; i++) if (Math.abs(left[i] - cur) < Math.abs(left[bi] - cur)) bi = i;
          const nx = left.splice(bi, 1)[0]; move += Math.abs(nx - cur); cur = nx; order.push(nx);
        }
      } else if (algo === "scan") {
        const right = reqs.filter((r) => r >= head).sort((a, b) => a - b);
        const left = reqs.filter((r) => r < head).sort((a, b) => b - a);
        [...right, 199, ...left].forEach((r) => { move += Math.abs(r - cur); cur = r; order.push(r); });
      } else {
        const right = reqs.filter((r) => r >= head).sort((a, b) => a - b);
        const left = reqs.filter((r) => r < head).sort((a, b) => a - b);
        [...right, 199, 0, ...left].forEach((r) => { move += Math.abs(r - cur); cur = r; order.push(r); });
      }
      return { order, move };
    };
    const draw = () => {
      const r = run();
      el.innerHTML = `<h2 style="margin-top:0;">💿 Disk Scheduling सिमुलेटर (Tracks 0–199)</h2>
        <div class="row-wrap">
          <label>Requests: <input id="dk-req" class="text-input" value="${esc(reqStr)}" style="width:230px;"/></label>
          <label>Head: <input id="dk-h" type="number" min="0" max="199" class="text-input" value="${head}" style="width:74px;"/></label>
          <select id="dk-a" class="text-input" style="width:130px;">
            <option value="fcfs" ${algo === "fcfs" ? "selected" : ""}>FCFS</option>
            <option value="sstf" ${algo === "sstf" ? "selected" : ""}>SSTF</option>
            <option value="scan" ${algo === "scan" ? "selected" : ""}>SCAN (Right)</option>
            <option value="cscan" ${algo === "cscan" ? "selected" : ""}>C-SCAN</option>
          </select>
          <button type="button" class="btn btn-primary btn-sm" id="dk-go">चलाएँ</button>
        </div>
        <div class="runner-out" style="min-height:auto;">क्रम: ${r.order.join(" → ")}\n\nकुल Head Movement = ${r.move} tracks</div>`;
      el.querySelector("#dk-go").addEventListener("click", () => {
        reqStr = el.querySelector("#dk-req").value;
        head = Math.max(0, Math.min(199, Number(el.querySelector("#dk-h").value) || 0));
        algo = el.querySelector("#dk-a").value; draw();
      });
    };
    draw();
  }

  /* ---------- OS Simulator 4: Linux chmod Calculator ---------- */
  function mountChmodSim(el) {
    const p = { o: [1, 1, 1], g: [1, 0, 1], t: [1, 0, 1] };
    const sym = (a) => (a[0] ? "r" : "-") + (a[1] ? "w" : "-") + (a[2] ? "x" : "-");
    const num = (a) => a[0] * 4 + a[1] * 2 + a[2] * 1;
    const draw = () => {
      const oct = `${num(p.o)}${num(p.g)}${num(p.t)}`;
      el.innerHTML = `<h2 style="margin-top:0;">🐧 Linux <code>chmod</code> Permission कैलकुलेटर</h2>
        <p class="muted" style="margin-top:-4px;">Practical #18: Read (r = 4), Write (w = 2), Execute (x = 1) चुनकर तुरंत कमांड बनाओ!</p>
        <div class="chmod-grid">
          ${[["o", "Owner (मालिक)"], ["g", "Group (समूह)"], ["t", "Others (अन्य)"]].map(([k, lbl]) => `
            <div class="chmod-card"><strong>${lbl} (${num(p[k])})</strong>
              <label><input type="checkbox" data-ck="${k},0" ${p[k][0] ? "checked" : ""}/> Read (r = 4)</label>
              <label><input type="checkbox" data-ck="${k},1" ${p[k][1] ? "checked" : ""}/> Write (w = 2)</label>
              <label><input type="checkbox" data-ck="${k},2" ${p[k][2] ? "checked" : ""}/> Execute (x = 1)</label>
            </div>`).join("")}
        </div>
        <div class="runner-out" style="min-height:auto;">chmod ${oct} myfile.sh    # Symbolic: -${sym(p.o)}${sym(p.g)}${sym(p.t)}</div>`;
      el.querySelectorAll("[data-ck]").forEach((cb) => cb.addEventListener("change", () => {
        const [k, idx] = cb.dataset.ck.split(","); p[k][Number(idx)] = cb.checked ? 1 : 0; draw();
      }));
    };
    draw();
  }

  /* ---------- Python Tools (Notebook, Metro, Pattern, Error Doctor) ---------- */
  function mountNotebook(el) {
    const cur = state.scripts.find((s) => s.id === state.activeScriptId) || state.scripts[0];
    state.activeScriptId = cur.id;
    el.innerHTML = `<h2 style="margin-top:0;">अपना Python कोड जोड़ें, सेव करें, चलाएँ और शेयर करें</h2>
      <div class="lab-grid">
        <div class="script-list">
          <button type="button" class="btn btn-primary btn-sm btn-block" id="sc-new">+ नया कोड जोड़ें</button>
          ${state.scripts.map((s) => `<div class="script-item ${s.id === cur.id ? "active" : ""}" data-pick="${s.id}">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(s.name)}</span>
            ${state.scripts.length > 1 ? `<button type="button" class="script-del" data-del="${s.id}">✕</button>` : ""}
          </div>`).join("")}
        </div>
        <div>
          <div class="row-wrap" style="margin-top:0;">
            <input type="text" class="text-input" id="sc-name" value="${esc(cur.name)}" style="flex:1;min-width:150px;"/>
            <button type="button" class="btn btn-secondary btn-sm" id="sc-dl">⬇ .py</button>
            <button type="button" class="btn btn-share btn-sm" id="sc-share">📤 शेयर</button>
          </div>
          <textarea class="code-editor" id="sc-code" spellcheck="false">${esc(cur.code)}</textarea>
          <div class="row-wrap">
            <button type="button" class="btn btn-primary" id="sc-run">▶ कोड चलाओ</button>
            <button type="button" class="btn btn-tool" id="sc-pyodide">${pyodide ? "✓ असली Python तैयार" : "⚡ असली Python 3 (ऑनलाइन)"}</button>
            <span class="pill ${pyodide ? "pill-teal" : "pill-indigo"}">${pyodide ? "असली Python 3" : "ऑफलाइन लाइट रनर"}</span>
          </div>
          <div class="runner-out" id="sc-out">आउटपुट यहाँ दिखेगा...</div>
        </div>
      </div>`;
    el.querySelector("#sc-new").addEventListener("click", () => {
      const id = "sc-" + Date.now();
      state.scripts.push({ id, name: `मेरा_कोड_${state.scripts.length + 1}.py`, code: '# दीपांशु प्रजापति Python लैब\nprint("हैलो Python!")\n' });
      state.activeScriptId = id; saveState(); mountNotebook(el);
    });
    el.querySelectorAll("[data-pick]").forEach((r) => r.addEventListener("click", (e) => { if (e.target.dataset.del) return; state.activeScriptId = r.dataset.pick; saveState(); mountNotebook(el); }));
    el.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); state.scripts = state.scripts.filter((x) => x.id !== b.dataset.del); state.activeScriptId = state.scripts[0].id; saveState(); mountNotebook(el); }));
    const nameIn = el.querySelector("#sc-name"), codeIn = el.querySelector("#sc-code");
    nameIn.addEventListener("input", () => { cur.name = nameIn.value; saveState(); });
    codeIn.addEventListener("input", () => { cur.code = codeIn.value; saveState(); });
    el.querySelector("#sc-dl").addEventListener("click", () => downloadPy(cur.name, cur.code));
    el.querySelector("#sc-share").addEventListener("click", () => openShare(cur.code, cur.name));
    el.querySelector("#sc-pyodide").addEventListener("click", async () => {
      if (pyodide || pyLoading) return; pyLoading = true;
      const out = el.querySelector("#sc-out"); out.textContent = "Pyodide लोड हो रहा है...";
      try {
        await new Promise((res, rej) => { const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js"; s.onload = res; s.onerror = () => rej(new Error("ऑफलाइन")); document.head.appendChild(s); });
        pyodide = await window.loadPyodide(); mountNotebook(el); toast("असली Python 3 तैयार!");
      } catch { out.textContent = "इंटरनेट उपलब्ध नहीं — ऑफलाइन लाइट रनर इस्तेमाल करें!"; } finally { pyLoading = false; }
    });
    el.querySelector("#sc-run").addEventListener("click", async () => {
      const out = el.querySelector("#sc-out");
      if (pyodide) {
        try {
          pyodide.runPython("import sys, io\n_b = io.StringIO()\nsys.stdout = _b");
          await pyodide.runPythonAsync(codeIn.value);
          out.textContent = pyodide.runPython("sys.stdout = sys.__stdout__\n_b.getvalue()") || "(कोई आउटपुट नहीं)";
        } catch (err) { try { pyodide.runPython("sys.stdout = sys.__stdout__"); } catch {} out.textContent = err.message; }
        return;
      }
      try { out.textContent = runOfflinePython(codeIn.value); } catch (err) { out.textContent = "⚠ " + err.message; }
    });
  }

  function mountMetro(el) {
    let word = "PYTHON", a = "", b = "", step = "1";
    const draw = () => {
      const chars = [...word], len = chars.length, sp = parseInt(step, 10) || 1;
      const norm = (v, d) => { if (v === "") return d; const n = parseInt(v, 10); return isNaN(n) ? d : n < 0 ? n + len : n; };
      const idxs = [];
      if (sp > 0) for (let i = Math.max(0, norm(a, 0)); i < Math.min(len, norm(b, len)); i += sp) idxs.push(i);
      else { let st = norm(a, len - 1); if (st >= len) st = len - 1; const en = b === "" ? -1 : norm(b, -1); for (let i = st; i > en; i += sp) if (i >= 0 && i < len) idxs.push(i); }
      const set = new Set(idxs);
      el.innerHTML = `<h2 style="margin-top:0;">🚇 मेट्रो ट्रेन स्ट्रिंग स्लाइसर</h2>
        <div class="row-wrap">
          <label>शब्द: <input id="m-w" class="text-input" value="${esc(word)}" style="width:130px;"/></label>
          <label>start: <input id="m-a" class="text-input" value="${esc(a)}" style="width:58px;"/></label>
          <label>stop: <input id="m-b" class="text-input" value="${esc(b)}" style="width:58px;"/></label>
          <label>step: <input id="m-s" class="text-input" value="${esc(step)}" style="width:58px;"/></label>
          <button type="button" class="btn btn-sm btn-secondary" data-mp="0,3,1">पहले 3</button>
          <button type="button" class="btn btn-sm btn-secondary" data-mp=",,-1">उल्टा!</button>
        </div>
        <div class="cartoon-box">${window.CARTOONS.metro(word)}</div>
        <div class="slice-strip">${chars.map((c, i) => `<div class="coach ${set.has(i) ? "on" : ""}"><div class="coach-pos">${i}</div><div class="coach-ch">${esc(c)}</div><div class="coach-neg">${i - len}</div></div>`).join("")}</div>
        <div class="runner-out" style="min-height:auto;">"${esc(word)}"[${esc(a)}:${esc(b)}:${esc(step)}] → "${esc(idxs.map((i) => chars[i]).join(""))}"</div>`;
      el.querySelector("#m-w").addEventListener("input", (e) => { word = e.target.value || "A"; draw(); });
      ["a", "b", "s"].forEach((k) => el.querySelector(`#m-${k}`).addEventListener("input", (e) => { if (k === "a") a = e.target.value; if (k === "b") b = e.target.value; if (k === "s") step = e.target.value; draw(); }));
      el.querySelectorAll("[data-mp]").forEach((btn) => btn.addEventListener("click", () => { [a, b, step] = btn.dataset.mp.split(","); draw(); }));
    };
    draw();
  }

  function mountPatternGen(el) {
    let kind = "pyramid", n = 5;
    const draw = () => {
      let out = "", code = "";
      if (kind === "triangle") { for (let i = 1; i <= n; i++) out += "* ".repeat(i) + "\n"; code = `n = ${n}\nfor i in range(1, n + 1):\n    print("* " * i)`; }
      else if (kind === "pyramid") { for (let i = 1; i <= n; i++) out += " ".repeat(n - i) + "* ".repeat(i) + "\n"; code = `n = ${n}\nfor i in range(1, n + 1):\n    print(" " * (n - i) + "* " * i)`; }
      else { for (let i = n; i >= 1; i--) out += "* ".repeat(i) + "\n"; code = `n = ${n}\nfor i in range(n, 0, -1):\n    print("* " * i)`; }
      el.innerHTML = `<h2 style="margin-top:0;">⭐ स्टार पैटर्न जनरेटर</h2>
        <div class="row-wrap">
          ${[["triangle", "त्रिभुज"], ["pyramid", "पिरामिड"], ["reverse", "उल्टा"]].map(([k, l]) => `<button type="button" class="tab-btn ${kind === k ? "active" : ""}" data-pk="${k}">${l}</button>`).join("")}
          <label style="margin-left:auto;">n = ${n}: <input type="range" id="pg-n" min="2" max="9" value="${n}"/></label>
        </div>
        <div class="runner-out" style="font-size:1.05rem;">${esc(out)}</div>${renderCode({ t: "pattern.py", s: code }, "pat-gen")}`;
      el.querySelectorAll("[data-pk]").forEach((b) => b.addEventListener("click", () => { kind = b.dataset.pk; draw(); }));
      el.querySelector("#pg-n").addEventListener("input", (e) => { n = Number(e.target.value); draw(); });
      wireCodeBtns(el);
    };
    draw();
  }

  function mountErrorDoctor(el) {
    let cur = 0; const errs = window.HINDI_ERRORS || [];
    const draw = () => {
      const e = errs[cur];
      el.innerHTML = `<h2 style="margin-top:0;">🩺 रेड एरर डॉक्टर</h2>
        <div class="err-chips">${errs.map((x, i) => `<button type="button" class="chip ${i === cur ? "active" : ""}" data-ei="${i}">${esc(x.name)}</button>`).join("")}</div>
        <div class="callout callout-story"><strong class="c-title" style="color:var(--coral);font-family:var(--font-mono);">${esc(e.name)}</strong><p><strong>कारण:</strong> ${esc(e.why)}</p><p><strong>उदाहरण:</strong> ${esc(e.story)}</p></div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;">
          <div class="code-box" style="margin:0;"><div class="code-top"><span style="color:#fb7185;">✗ गलत</span></div><pre><code>${hlPy(e.bad)}</code></pre></div>
          <div class="code-box" style="margin:0;"><div class="code-top"><span style="color:#5eead4;">✓ सही</span></div><pre><code>${hlPy(e.good)}</code></pre></div>
        </div>`;
      el.querySelectorAll("[data-ei]").forEach((b) => b.addEventListener("click", () => { cur = Number(b.dataset.ei); draw(); }));
    };
    draw();
  }

  function renderQuiz() {
    const m = curMeta(); const qs = m.quiz;
    const ansMap = state.quizAns[state.subject] || {};
    let ok = 0, ans = 0;
    qs.forEach((q, i) => { if (ansMap[i] !== undefined) { ans++; if (ansMap[i] === q.ans) ok++; } });
    return `${renderHeader(m.quizView)}
      <section class="card-section reveal">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong>स्कोर: ${ok} / ${qs.length} <span class="muted">(${ans} प्रयास)</span></strong>
          <button type="button" class="btn btn-secondary btn-sm" id="q-reset">फिर से खेलें</button>
        </div>
        <div class="progress-bar"><div class="progress-bar-fill" style="width:${Math.round((ok / qs.length) * 100)}%"></div></div>
      </section>
      ${qs.map((q, i) => {
        const picked = ansMap[i];
        return `<div class="quiz-card reveal"><div style="margin-bottom:6px;"><span class="pill pill-indigo">सवाल ${i + 1}</span></div>
          <p style="font-weight:700;margin:0 0 10px;">${fmt(q.q)}</p>
          ${q.opts.map((o, oi) => `<button type="button" class="quiz-opt ${picked !== undefined ? (oi === q.ans ? "ok" : oi === picked ? "no" : "") : ""}" data-qi="${i}" data-oi="${oi}" ${picked !== undefined ? "disabled" : ""}>${esc(o)}</button>`).join("")}
          ${picked !== undefined ? `<div class="quiz-exp"><strong>${picked === q.ans ? "शाबाश ✓" : "कोई बात नहीं!"}</strong> ${fmt(q.exp)}</div>` : ""}
        </div>`;
      }).join("")}${renderPager("quiz")}`;
  }

  function wireQuiz() {
    document.querySelectorAll("[data-qi]").forEach((b) => b.addEventListener("click", () => {
      state.quizAns[state.subject][b.dataset.qi] = Number(b.dataset.oi); saveState(); renderView();
    }));
    document.getElementById("q-reset")?.addEventListener("click", () => { state.quizAns[state.subject] = {}; saveState(); renderView(); });
  }

  function wireCodeBtns(scope) {
    scope.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => {
      navigator.clipboard?.writeText(document.getElementById(b.dataset.copy)?.textContent || "").then(() => toast("कोड कॉपी हो गया!"));
    }));
    scope.querySelectorAll("[data-send-lab]").forEach((b) => b.addEventListener("click", () => {
      const txt = document.getElementById(b.dataset.sendLab)?.textContent || "";
      const id = "sc-" + Date.now();
      state.scripts.push({ id, name: "लैब_कोड.py", code: txt });
      state.activeScriptId = id; state.subject = "python"; state.toolTab = "notebook";
      applyChrome(); go("tools"); toast("Python नोटबुक में खुल गया!");
    }));
  }

  function renderView() {
    const root = document.getElementById("app-root");
    const m = curMeta();
    if (state.view === "home") root.innerHTML = renderHome();
    else if (state.view === "tools") { root.innerHTML = renderTools(); wireTools(); }
    else if (state.view === "quiz") { root.innerHTML = renderQuiz(); wireQuiz(); }
    else {
      const u = m.units.find((x) => x.id === state.view) || m.units[0];
      root.innerHTML = `${renderHeader(u)}${u.sections.map((s, i) => renderSection(s, `${u.id}-${i}`)).join("")}${renderPager(u.id)}`;
    }
    root.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => go(b.dataset.go)));
    root.querySelectorAll("[data-jump-subject]").forEach((b) => b.addEventListener("click", () => setSubject(b.dataset.jumpSubject, "home")));
    root.querySelectorAll("[data-done]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.done, arr = state.done[state.subject];
      if (arr.includes(id)) state.done[state.subject] = arr.filter((x) => x !== id);
      else { arr.push(id); toast("पूरा हो गया ✓"); }
      saveState(); renderSidebar(); renderView();
    }));
    root.querySelectorAll("[data-open-share]").forEach((b) => b.addEventListener("click", () => openShare()));
    wireCodeBtns(root);
  }

  /* ---------- Share, Search & PDF ---------- */
  let shareCode = "", shareName = "deepanshu_code.py";
  const b64Enc = (s) => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const b64Dec = (b) => decodeURIComponent(escape(atob(b.replace(/-/g, "+").replace(/_/g, "/"))));
  function downloadPy(name, code) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([code], { type: "text/x-python;charset=utf-8" }));
    a.download = name.endsWith(".py") ? name : name + ".py"; a.click(); toast("फ़ाइल डाउनलोड हो गई!");
  }
  function openShare(code, name) {
    const sc = state.scripts.find((s) => s.id === state.activeScriptId);
    shareCode = code ?? sc?.code ?? 'print("नमस्ते!")';
    shareName = name ?? sc?.name ?? "code.py";
    const base = location.href.split("#")[0];
    document.getElementById("share-url-input").value = (code || (state.subject === "python" && state.view === "tools")) ? `${base}#share=${b64Enc(shareCode)}` : `${base}#${state.subject}:${state.view}`;
    document.getElementById("share-note").textContent = "दीपांशु प्रजापति CS स्टडी हब — शेयर लिंक तैयार है!";
    document.getElementById("share-modal").hidden = false;
  }

  const SEARCH_DATA = [];
  ["python", "os"].forEach((sk) => {
    const m = SUBJECT_META[sk];
    [...m.units, m.toolsView, m.quizView].forEach((v) => {
      SEARCH_DATA.push({ sk, v: v.id, s: null, meta: `${m.shortTitle} · ${v.badge}`, title: v.title, txt: v.summary });
      (v.sections || []).forEach((s) => SEARCH_DATA.push({ sk, v: v.id, s: s.id, meta: `${m.shortTitle} · ${v.badge}`, title: s.h, txt: (s.p || []).join(" ") }));
    });
  });

  function drawSearch(q) {
    const k = q.trim().toLowerCase();
    const list = k ? SEARCH_DATA.filter((x) => `${x.title} ${x.txt} ${x.meta}`.toLowerCase().includes(k)).slice(0, 16) : SEARCH_DATA.slice(0, 12);
    const box = document.getElementById("search-results");
    box.innerHTML = list.length ? list.map((h) => `<button type="button" class="search-hit" data-sk="${h.sk}" data-sv="${h.v}" data-ss="${h.s || ""}">
      <small>${esc(h.meta)}</small><strong>${esc(h.title.replace(/`/g, ""))}</strong></button>`).join("") : `<p class="muted" style="padding:14px;text-align:center;">कुछ नहीं मिला।</p>`;
    box.querySelectorAll(".search-hit").forEach((b) => b.addEventListener("click", () => {
      document.getElementById("search-modal").hidden = true;
      go(b.dataset.sv, b.dataset.ss || null, b.dataset.sk);
    }));
  }

  function exportFullPdf() {
    const m = curMeta(); const box = document.getElementById("print-book");
    let html = `<div style="text-align:center;padding:80px 20px;page-break-after:always;">
      <p style="color:#4f46e5;font-weight:800;">दीपांशु प्रजापति (Deepanshu Prajapati) — CS स्टडी हब</p>
      <h1 style="font-size:32pt;margin:12px 0;">${esc(m.label)}</h1><p>${esc(m.heroDesc)}</p></div>`;
    m.units.forEach((u) => {
      html += `<div class="pb-break"><h1>${esc(u.badge)}: ${esc(u.title)}</h1><p>${esc(u.summary)}</p>${u.sections.map((s, i) => renderSection(s, `pb-${u.id}-${i}`)).join("")}</div>`;
    });
    box.innerHTML = html;
    box.querySelectorAll("details").forEach((d) => d.setAttribute("open", "open"));
    document.body.classList.add("print-book-mode");
    const done = () => { document.body.classList.remove("print-book-mode"); window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done);
    setTimeout(() => window.print(), 120);
  }

  function init() {
    if (location.hash.startsWith("#share=")) {
      try {
        const decoded = b64Dec(location.hash.slice(7));
        const id = "sc-shared-" + Date.now();
        state.scripts.unshift({ id, name: "शेयर_कोड.py", code: decoded });
        state.activeScriptId = id; state.subject = "python"; state.view = "tools"; state.toolTab = "notebook"; saveState();
      } catch {}
    } else if (location.hash.includes(":")) {
      const [sk, vw] = location.hash.slice(1).split(":");
      if (SUBJECT_META[sk]) { state.subject = sk; state.view = vw || "home"; }
    }
    applyChrome(); renderSidebar(); renderView();

    document.querySelectorAll("[data-switch-subject]").forEach((btn) => btn.addEventListener("click", () => setSubject(btn.dataset.switchSubject, "home")));
    document.getElementById("brand-home").addEventListener("click", (e) => { e.preventDefault(); go("home"); });
    document.getElementById("quick-tools-btn").addEventListener("click", () => go("tools"));
    document.getElementById("share-open-btn").addEventListener("click", () => openShare());
    document.getElementById("share-close").addEventListener("click", () => { document.getElementById("share-modal").hidden = true; });
    document.getElementById("share-modal").addEventListener("click", (e) => { if (e.target.id === "share-modal") document.getElementById("share-modal").hidden = true; });
    document.getElementById("copy-share-link").addEventListener("click", () => navigator.clipboard?.writeText(document.getElementById("share-url-input").value).then(() => toast("लिंक कॉपी हो गया!")));
    document.getElementById("share-whatsapp").addEventListener("click", () => window.open(`https://wa.me/?text=${encodeURIComponent("दीपांशु प्रजापति CS स्टडी हब (Python M1 + OS M2):\n" + document.getElementById("share-url-input").value)}`, "_blank", "noopener"));
    document.getElementById("share-telegram").addEventListener("click", () => window.open(`https://t.me/share/url?url=${encodeURIComponent(document.getElementById("share-url-input").value)}&text=${encodeURIComponent("दीपांशु प्रजापति CS स्टडी हब")}`, "_blank", "noopener"));
    document.getElementById("share-native").addEventListener("click", () => { if (navigator.share) navigator.share({ title: "दीपांशु प्रजापति CS स्टडी हब", url: document.getElementById("share-url-input").value }).catch(() => {}); else toast("ऊपर कॉपी दबाएँ!"); });
    document.getElementById("share-download-py").addEventListener("click", () => downloadPy(shareName, shareCode));

    document.getElementById("theme-toggle").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; applyChrome(); saveState(); });
    document.getElementById("font-inc").addEventListener("click", () => { state.scale = Math.min(1.25, +(state.scale + 0.05).toFixed(2)); applyChrome(); saveState(); });
    document.getElementById("font-dec").addEventListener("click", () => { state.scale = Math.max(0.85, +(state.scale - 0.05).toFixed(2)); applyChrome(); saveState(); });
    document.getElementById("pdf-btn").addEventListener("click", () => { document.querySelectorAll("details").forEach((d) => d.setAttribute("open", "open")); window.print(); });
    document.getElementById("full-pdf-btn").addEventListener("click", exportFullPdf);

    document.getElementById("menu-toggle").addEventListener("click", () => {
      const open = document.getElementById("sidebar").classList.toggle("open");
      document.getElementById("sidebar-backdrop").classList.toggle("show", open);
      document.getElementById("menu-toggle").setAttribute("aria-expanded", String(open));
    });
    document.getElementById("sidebar-backdrop").addEventListener("click", closeDrawer);

    document.getElementById("search-open").addEventListener("click", () => { document.getElementById("search-modal").hidden = false; drawSearch(""); setTimeout(() => document.getElementById("search-input").focus(), 20); });
    document.getElementById("search-close").addEventListener("click", () => { document.getElementById("search-modal").hidden = true; });
    document.getElementById("search-input").addEventListener("input", (e) => drawSearch(e.target.value));
    document.getElementById("search-modal").addEventListener("click", (e) => { if (e.target.id === "search-modal") document.getElementById("search-modal").hidden = true; });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); document.getElementById("search-modal").hidden = false; drawSearch(""); document.getElementById("search-input").focus(); }
      else if (e.key === "Escape") { document.getElementById("search-modal").hidden = true; document.getElementById("share-modal").hidden = true; closeDrawer(); }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
