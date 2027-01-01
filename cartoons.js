/* ============================================================
   पायथन दुनिया — 13 Original Animated Cartoon SVG Scenes
   100% offline, sharp vector art, easy Hindi storytelling!
   ============================================================ */

window.CARTOONS = {
  // Hero waving robot teacher
  hero() {
    return `<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PyBot टीचर रोबोट नमस्ते करता हुआ">
      <defs>
        <linearGradient id="bgBlob" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#c7d2fe"/><stop offset="100%" stop-color="#99f6e4"/>
        </linearGradient>
      </defs>
      <circle cx="185" cy="150" r="112" fill="url(#bgBlob)" opacity="0.65"/>
      <!-- Floating code bricks -->
      <g class="anim-float">
        <rect x="20" y="34" width="90" height="32" rx="10" fill="#4f46e5"/>
        <text x="65" y="55" text-anchor="middle" fill="#fff" font-family="JetBrains Mono,monospace" font-size="13" font-weight="700">print("Hi")</text>
      </g>
      <g class="anim-bob">
        <rect x="218" y="38" width="136" height="32" rx="10" fill="#0d9488"/>
        <text x="286" y="59" text-anchor="middle" fill="#fff" font-family="JetBrains Mono,monospace" font-size="11" font-weight="700">for i in range(5):</text>
      </g>
      <g class="anim-float" style="animation-delay:0.8s">
        <rect x="256" y="198" width="84" height="30" rx="10" fill="#f59e0b"/>
        <text x="298" y="218" text-anchor="middle" fill="#fff" font-family="JetBrains Mono,monospace" font-size="13" font-weight="700">if x &gt; 0:</text>
      </g>
      <!-- Speech bubble -->
      <g>
        <rect x="34" y="88" width="106" height="44" rx="14" fill="#fff" stroke="#4f46e5" stroke-width="2.5"/>
        <polygon points="124,132 138,144 134,126" fill="#fff" stroke="#4f46e5" stroke-width="2.5"/>
        <text x="87" y="108" text-anchor="middle" fill="#161d31" font-size="13" font-weight="700">नमस्ते दोस्त!</text>
        <text x="87" y="124" text-anchor="middle" fill="#4f46e5" font-size="11" font-weight="700">Python आसान है</text>
      </g>
      <!-- Robot teacher body -->
      <g class="anim-bob">
        <line x1="190" y1="78" x2="190" y2="54" stroke="#3730a3" stroke-width="4" stroke-linecap="round"/>
        <circle cx="190" cy="48" r="8" fill="#f59e0b" class="anim-pulse"/>
        <!-- Head -->
        <rect x="136" y="78" width="108" height="80" rx="26" fill="#fff" stroke="#1e1b4b" stroke-width="3.5"/>
        <rect x="150" y="94" width="80" height="48" rx="16" fill="#1e1b4b"/>
        <!-- Eyes -->
        <ellipse cx="174" cy="116" rx="8" ry="10" fill="#5eead4" class="anim-blink"/>
        <ellipse cx="206" cy="116" rx="8" ry="10" fill="#5eead4" class="anim-blink"/>
        <circle cx="176" cy="113" r="3" fill="#fff"/>
        <circle cx="208" cy="113" r="3" fill="#fff"/>
        <path d="M178 131 Q190 140 202 131" stroke="#fcd34d" stroke-width="3" fill="none" stroke-linecap="round"/>
        <!-- Torso -->
        <rect x="148" y="164" width="84" height="72" rx="20" fill="#4f46e5" stroke="#1e1b4b" stroke-width="3.5"/>
        <rect x="166" y="182" width="48" height="32" rx="9" fill="#0d9488"/>
        <text x="190" y="203" text-anchor="middle" fill="#fff" font-family="JetBrains Mono,monospace" font-size="14" font-weight="800">Py</text>
        <!-- Waving arm -->
        <path d="M232 178 Q266 164 268 134" stroke="#1e1b4b" stroke-width="8" stroke-linecap="round" fill="none"/>
        <circle cx="268" cy="130" r="10" fill="#f59e0b" stroke="#1e1b4b" stroke-width="2.5"/>
        <!-- Left arm -->
        <path d="M148 182 Q122 200 120 220" stroke="#1e1b4b" stroke-width="8" stroke-linecap="round" fill="none"/>
        <circle cx="120" cy="222" r="9" fill="#f59e0b" stroke="#1e1b4b" stroke-width="2.5"/>
        <!-- Feet -->
        <rect x="160" y="236" width="24" height="16" rx="7" fill="#1e1b4b"/>
        <rect x="196" y="236" width="24" height="16" rx="7" fill="#1e1b4b"/>
      </g>
    </svg>`;
  },

  // Unit 0: Chai Recipe = Program
  chaiRecipe() {
    return `<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="चाय की रेसिपी ही प्रोग्राम है कार्टून">
      <rect width="680" height="210" rx="14" fill="#fff7ed"/>
      <!-- Step 1: Recipe Paper -->
      <rect x="24" y="26" width="185" height="158" rx="14" fill="#fff" stroke="#d97706" stroke-width="3"/>
      <rect x="24" y="26" width="185" height="34" rx="12" fill="#f59e0b"/>
      <text x="116" y="48" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">1. रेसिपी (प्रोग्राम)</text>
      <text x="40" y="84" fill="#161d31" font-size="13" font-weight="600">• पानी उबालो</text>
      <text x="40" y="109" fill="#161d31" font-size="13" font-weight="600">• चाय पत्ती डालो</text>
      <text x="40" y="134" fill="#161d31" font-size="13" font-weight="600">• दूध + चीनी डालो</text>
      <text x="40" y="159" fill="#0d9488" font-size="13" font-weight="700">• print("चाय तैयार!")</text>
      <!-- Arrow -->
      <path d="M222 105 L268 105" stroke="#4f46e5" stroke-width="4" stroke-dasharray="6,4" class="anim-belt"/>
      <polygon points="268,97 284,105 268,113" fill="#4f46e5"/>
      <!-- Step 2: Computer/Robot Chef -->
      <g class="anim-bob">
        <rect x="294" y="54" width="120" height="106" rx="22" fill="#4f46e5" stroke="#1e1b4b" stroke-width="3"/>
        <rect x="310" y="72" width="88" height="44" rx="12" fill="#1e1b4b"/>
        <circle cx="336" cy="94" r="7" fill="#5eead4" class="anim-blink"/>
        <circle cx="372" cy="94" r="7" fill="#5eead4" class="anim-blink"/>
        <path d="M340 106 Q354 114 368 106" stroke="#fcd34d" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <text x="354" y="142" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">कंप्यूटर (Python)</text>
      </g>
      <!-- Arrow -->
      <path d="M426 105 L472 105" stroke="#0d9488" stroke-width="4" stroke-dasharray="6,4" class="anim-belt"/>
      <polygon points="472,97 488,105 472,113" fill="#0d9488"/>
      <!-- Step 3: Hot Chai Output -->
      <g>
        <path d="M556 64 Q562 48 552 38" stroke="#f59e0b" stroke-width="3" fill="none" stroke-linecap="round" class="anim-float"/>
        <path d="M578 60 Q584 44 574 34" stroke="#f59e0b" stroke-width="3" fill="none" stroke-linecap="round" class="anim-float" style="animation-delay:0.5s"/>
        <path d="M526 78 H610 L602 146 Q568 160 534 146 Z" fill="#fef3c7" stroke="#92400e" stroke-width="3.5"/>
        <ellipse cx="568" cy="84" rx="37" ry="10" fill="#b45309"/>
        <path d="M608 92 Q634 92 630 118 Q628 130 605 130" fill="none" stroke="#92400e" stroke-width="5"/>
        <rect x="506" y="158" width="124" height="28" rx="10" fill="#0d9488"/>
        <text x="568" y="177" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">आउटपुट: गरम चाय ☕</text>
      </g>
    </svg>`;
  },

  // Unit 1: Kitchen Jars = Variables
  jars() {
    const items = [
      { x: 28, c: "#4f46e5", bg: "#e0e7ff", lbl: 'name = "राहुल"', t: "str (टेक्स्ट)", v: "राहुल" },
      { x: 194, c: "#0d9488", bg: "#ccfbf1", lbl: "age = 19", t: "int (पूरा नंबर)", v: "19" },
      { x: 360, c: "#d97706", bg: "#fef3c7", lbl: "cgpa = 8.5", t: "float (दशमलव)", v: "8.5" },
      { x: 526, c: "#e11d48", bg: "#ffe4e6", lbl: "pass = True", t: "bool (हाँ/ना)", v: "True" }
    ];
    return `<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="किचन के लेबल वाले डब्बे वेरिएबल हैं">
      <rect width="680" height="205" rx="14" fill="#eef2ff"/>
      <text x="340" y="28" text-anchor="middle" fill="#1e1b4b" font-size="15" font-weight="800">मेमोरी (RAM) की शेल्फ — हर डब्बे पर एक नाम (वेरिएबल) का स्टिकर!</text>
      <rect x="16" y="168" width="648" height="14" rx="7" fill="#94a3b8"/>
      ${items.map((it, i) => `
      <g class="anim-float" style="animation-delay:${i * 0.35}s">
        <rect x="${it.x + 18}" y="48" width="90" height="16" rx="6" fill="${it.c}"/>
        <rect x="${it.x + 4}" y="62" width="118" height="104" rx="18" fill="${it.bg}" stroke="${it.c}" stroke-width="3"/>
        <circle cx="${it.x + 44}" cy="86" r="4" fill="#161d31" class="anim-blink"/>
        <circle cx="${it.x + 82}" cy="86" r="4" fill="#161d31" class="anim-blink"/>
        <path d="M${it.x + 54} 96 Q${it.x + 63} 102 ${it.x + 72} 96" stroke="#161d31" stroke-width="2.5" fill="none" stroke-linecap="round"/>
        <rect x="${it.x + 14}" y="108" width="98" height="30" rx="8" fill="#fff" stroke="${it.c}" stroke-width="1.5"/>
        <text x="${it.x + 63}" y="128" text-anchor="middle" fill="#161d31" font-family="JetBrains Mono,monospace" font-size="13" font-weight="800">${it.v}</text>
        <text x="${it.x + 63}" y="156" text-anchor="middle" fill="${it.c}" font-size="11" font-weight="700">${it.t}</text>
      </g>`).join("")}
    </svg>`;
  },

  // Unit 2: Pizza Party Operators
  pizza() {
    return `<svg viewBox="0 0 680 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="7 पिज़्ज़ा स्लाइस 2 दोस्तों में बाँटना">
      <rect width="680" height="195" rx="14" fill="#fffbeb"/>
      <text x="340" y="28" text-anchor="middle" fill="#92400e" font-size="15" font-weight="800">पिज़्ज़ा पार्टी नियम: 7 स्लाइस ÷ 2 दोस्त!</text>
      <!-- Pizza circle -->
      <g class="anim-bob">
        <circle cx="110" cy="112" r="58" fill="#f59e0b" stroke="#92400e" stroke-width="4"/>
        <circle cx="110" cy="112" r="46" fill="#fde68a"/>
        <line x1="110" y1="54" x2="110" y2="170" stroke="#b45309" stroke-width="2"/>
        <line x1="52" y1="112" x2="168" y2="112" stroke="#b45309" stroke-width="2"/>
        <line x1="69" y1="71" x2="151" y2="153" stroke="#b45309" stroke-width="2"/>
        <circle cx="94" cy="92" r="6" fill="#e11d48"/>
        <circle cx="128" cy="100" r="6" fill="#e11d48"/>
        <circle cx="102" cy="130" r="6" fill="#e11d48"/>
        <text x="110" y="185" text-anchor="middle" fill="#92400e" font-size="12" font-weight="700">कुल = 7 स्लाइस</text>
      </g>
      <!-- 3 Result Cards -->
      <rect x="206" y="54" width="142" height="112" rx="14" fill="#fff" stroke="#4f46e5" stroke-width="3"/>
      <text x="277" y="84" text-anchor="middle" fill="#4f46e5" font-family="JetBrains Mono,monospace" font-size="20" font-weight="800">7 / 2</text>
      <text x="277" y="118" text-anchor="middle" fill="#161d31" font-size="26" font-weight="800">= 3.5</text>
      <text x="277" y="148" text-anchor="middle" fill="#5d6a87" font-size="12" font-weight="600">पूरा दशमलव भाग</text>

      <rect x="364" y="54" width="142" height="112" rx="14" fill="#fff" stroke="#0d9488" stroke-width="3"/>
      <text x="435" y="84" text-anchor="middle" fill="#0d9488" font-family="JetBrains Mono,monospace" font-size="20" font-weight="800">7 // 2</text>
      <text x="435" y="118" text-anchor="middle" fill="#161d31" font-size="26" font-weight="800">= 3</text>
      <text x="435" y="148" text-anchor="middle" fill="#5d6a87" font-size="12" font-weight="600">पूरी-पूरी स्लाइस</text>

      <rect x="522" y="54" width="136" height="112" rx="14" fill="#fff" stroke="#e11d48" stroke-width="3"/>
      <text x="590" y="84" text-anchor="middle" fill="#e11d48" font-family="JetBrains Mono,monospace" font-size="20" font-weight="800">7 % 2</text>
      <text x="590" y="118" text-anchor="middle" fill="#161d31" font-size="26" font-weight="800">= 1</text>
      <text x="590" y="148" text-anchor="middle" fill="#5d6a87" font-size="12" font-weight="600">बची हुई स्लाइस!</text>
    </svg>`;
  },

  // Unit 3: Traffic Light If-Else
  traffic() {
    return `<svg viewBox="0 0 680 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ट्रैफिक लाइट और if-elif-else कार्टून">
      <rect width="680" height="200" rx="14" fill="#ecfeff"/>
      <!-- Pole & Traffic Box -->
      <rect x="78" y="146" width="16" height="44" fill="#334155"/>
      <rect x="46" y="20" width="80" height="132" rx="20" fill="#1e293b"/>
      <circle cx="86" cy="52" r="16" fill="#ef4444" class="anim-tl-r"/>
      <circle cx="86" cy="88" r="16" fill="#facc15" class="anim-tl-y"/>
      <circle cx="86" cy="124" r="16" fill="#22c55e" class="anim-tl-g"/>
      <!-- Decision cards -->
      <g>
        <rect x="166" y="22" width="484" height="44" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
        <text x="184" y="49" fill="#991b1b" font-family="JetBrains Mono,monospace" font-size="14" font-weight="700">if light == "red":</text>
        <text x="455" y="49" fill="#161d31" font-size="14" font-weight="800">→ रुक जाओ! 🛑</text>
      </g>
      <g>
        <rect x="166" y="78" width="484" height="44" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
        <text x="184" y="105" fill="#92400e" font-family="JetBrains Mono,monospace" font-size="14" font-weight="700">elif light == "yellow":</text>
        <text x="455" y="105" fill="#161d31" font-size="14" font-weight="800">→ तैयार रहो! ⚠️</text>
      </g>
      <g>
        <rect x="166" y="134" width="484" height="44" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="184" y="161" fill="#166534" font-family="JetBrains Mono,monospace" font-size="14" font-weight="700">else:</text>
        <text x="455" y="161" fill="#161d31" font-size="14" font-weight="800">→ आगे बढ़ो! 🛵</text>
      </g>
    </svg>`;
  },

  // Unit 3b: Roti Factory Loop
  rotiFactory() {
    return `<svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="कन्वेयर बेल्ट लूप कार्टून">
      <rect width="680" height="180" rx="14" fill="#eef2ff"/>
      <text x="340" y="28" text-anchor="middle" fill="#3730a3" font-size="15" font-weight="800">लूप फैक्ट्री: for i in range(1, 5):  →  एक काम बार-बार!</text>
      <!-- Conveyor belt -->
      <rect x="40" y="114" width="600" height="24" rx="12" fill="#334155"/>
      <line x1="60" y1="126" x2="620" y2="126" stroke="#94a3b8" stroke-width="4" stroke-dasharray="14,14" class="anim-belt"/>
      <!-- Animated items -->
      ${[1, 2, 3, 4].map((n, i) => `
      <g class="anim-float" style="animation-delay:${i * 0.28}s">
        <circle cx="${125 + i * 140}" cy="84" r="28" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
        <text x="${125 + i * 140}" y="89" text-anchor="middle" fill="#78350f" font-family="JetBrains Mono,monospace" font-size="14" font-weight="800">i=${n}</text>
      </g>`).join("")}
      <text x="340" y="162" text-anchor="middle" fill="#4f46e5" font-size="13" font-weight="700">4 चक्कर पूरे → लूप अपने आप बंद! (आखिरी नंबर 5 शामिल नहीं होता)</text>
    </svg>`;
  },

  // Unit 4: Metro Train Strings (dynamic word!)
  metro(word = "PYTHON") {
    const chars = [...(word || "PYTHON")].slice(0, 10);
    const w = 64;
    const gap = 8;
    const total = chars.length * (w + gap) + 70;
    return `<svg viewBox="0 0 ${Math.max(540, total)} 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="मेट्रो ट्रेन स्ट्रिंग इंडेक्सिंग">
      <rect width="${Math.max(540, total)}" height="175" rx="14" fill="#f0fdfa"/>
      <text x="${Math.max(540, total) / 2}" y="26" text-anchor="middle" fill="#0f766e" font-size="14" font-weight="800">मेट्रो ट्रेन के डिब्बे: आगे से 0, 1, 2... और पीछे से -1, -2...</text>
      <g class="anim-train">
        <line x1="16" y1="142" x2="${Math.max(540, total) - 16}" y2="142" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
        ${chars.map((c, i) => {
          const x = 36 + i * (w + gap);
          return `<rect x="${x}" y="54" width="${w}" height="74" rx="13" fill="#fff" stroke="#4f46e5" stroke-width="3"/>
          <rect x="${x}" y="54" width="${w}" height="22" rx="10" fill="#0d9488"/>
          <text x="${x + w / 2}" y="69" text-anchor="middle" fill="#fff" font-family="JetBrains Mono,monospace" font-size="12" font-weight="700">${i}</text>
          <text x="${x + w / 2}" y="102" text-anchor="middle" fill="#161d31" font-size="22" font-weight="800">${c.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>
          <text x="${x + w / 2}" y="121" text-anchor="middle" fill="#d97706" font-family="JetBrains Mono,monospace" font-size="11" font-weight="800">${i - chars.length}</text>
          <circle cx="${x + 16}" cy="134" r="6" fill="#1e293b"/><circle cx="${x + w - 16}" cy="134" r="6" fill="#1e293b"/>`;
        }).join("")}
      </g>
      <text x="${Math.max(540, total) / 2}" y="164" text-anchor="middle" fill="#5d6a87" font-size="12" font-weight="600">हरा नंबर = आगे से (Positive)  ·  पीला नंबर = पीछे से (Negative)</text>
    </svg>`;
  },

  // Unit 5: 4 Bags = List, Tuple, Set, Dict
  fourBags() {
    const cards = [
      { x: 20, title: "List [ ]", icon: "🛍️", c: "#4f46e5", bg: "#eef2ff", l1: "शॉपिंग बैग", l2: "बदल सकते हो ✅", l3: "डुप्लीकेट OK" },
      { x: 184, title: "Tuple ( )", icon: "🪪", c: "#0d9488", bg: "#e6f9f6", l1: "आधार कार्ड", l2: "लॉक — नो चेंज 🔒", l3: "डुप्लीकेट OK" },
      { x: 348, title: "Set { }", icon: "🎟️", c: "#d97706", bg: "#fff6e5", l1: "लकी ड्रॉ बॉक्स", l2: "बदल सकते हो ✅", l3: "नो डुप्लीकेट 🚫" },
      { x: 512, title: "Dict {k:v}", icon: "📒", c: "#e11d48", bg: "#fff0f3", l1: "फ़ोनबुक डायरी", l2: "नाम → नंबर", l3: "सुपर तेज़ ⚡" }
    ];
    return `<svg viewBox="0 0 680 198" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="List Tuple Set Dictionary कार्टून तुलना">
      <rect width="680" height="198" rx="14" fill="#f8fafc"/>
      ${cards.map((k, i) => `
      <g class="anim-float" style="animation-delay:${i * 0.25}s">
        <rect x="${k.x}" y="20" width="148" height="158" rx="16" fill="${k.bg}" stroke="${k.c}" stroke-width="3"/>
        <text x="${k.x + 74}" y="62" text-anchor="middle" font-size="30">${k.icon}</text>
        <text x="${k.x + 74}" y="94" text-anchor="middle" fill="${k.c}" font-family="JetBrains Mono,monospace" font-size="14" font-weight="800">${k.title}</text>
        <text x="${k.x + 74}" y="120" text-anchor="middle" fill="#161d31" font-size="13" font-weight="700">${k.l1}</text>
        <text x="${k.x + 74}" y="142" text-anchor="middle" fill="#33405c" font-size="11.5" font-weight="600">${k.l2}</text>
        <text x="${k.x + 74}" y="162" text-anchor="middle" fill="#5d6a87" font-size="11" font-weight="600">${k.l3}</text>
      </g>`).join("")}
    </svg>`;
  },

  // Unit 6: Juice Mixer Function
  mixer() {
    return `<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="फंक्शन मतलब जादुई जूस मिक्सर">
      <rect width="680" height="190" rx="14" fill="#f0fdf4"/>
      <g class="anim-bob">
        <circle cx="96" cy="96" r="34" fill="#fbbf24" stroke="#b45309" stroke-width="3"/>
        <text x="96" y="102" text-anchor="middle" font-size="24">🥭</text>
        <text x="96" y="154" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">इनपुट (Argument)</text>
      </g>
      <path d="M148 96 L228 96" stroke="#4f46e5" stroke-width="4" stroke-dasharray="6,4" class="anim-belt"/>
      <polygon points="228,88 244,96 228,104" fill="#4f46e5"/>
      <!-- Mixer -->
      <rect x="260" y="34" width="160" height="114" rx="22" fill="#4f46e5" stroke="#1e1b4b" stroke-width="3.5"/>
      <circle cx="340" cy="82" r="24" fill="#fff"/>
      <path d="M326 82 L354 82 M340 68 L340 96" stroke="#0d9488" stroke-width="5" stroke-linecap="round" class="anim-spin"/>
      <text x="340" y="132" text-anchor="middle" fill="#fff" font-family="JetBrains Mono,monospace" font-size="13" font-weight="700">def mixer(आम):</text>
      <text x="340" y="170" text-anchor="middle" fill="#3730a3" font-size="13" font-weight="800">एक बार बनाओ, रोज़ चलाओ!</text>
      <path d="M436 96 L516 96" stroke="#0d9488" stroke-width="4" stroke-dasharray="6,4" class="anim-belt"/>
      <polygon points="516,88 532,96 516,104" fill="#0d9488"/>
      <g class="anim-float">
        <rect x="546" y="54" width="90" height="84" rx="16" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
        <text x="591" y="102" text-anchor="middle" font-size="34">🧃</text>
        <text x="591" y="160" text-anchor="middle" fill="#0f766e" font-size="13" font-weight="800">return जूस!</text>
      </g>
    </svg>`;
  },

  // Unit 7: RAM vs Hard Disk File Locker
  locker() {
    return `<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RAM बनाम फाइल हैंडलिंग लॉकर">
      <rect width="680" height="185" rx="14" fill="#eef2ff"/>
      <rect x="36" y="28" width="276" height="128" rx="18" fill="#fff0f3" stroke="#e11d48" stroke-width="3"/>
      <text x="174" y="68" text-anchor="middle" font-size="34" class="anim-float">☁️</text>
      <text x="174" y="102" text-anchor="middle" fill="#be123c" font-size="16" font-weight="800">RAM (वेरिएबल्स)</text>
      <text x="174" y="128" text-anchor="middle" fill="#5d6a87" font-size="12.5" font-weight="600">प्रोग्राम बंद → सारा डेटा गायब! 💨</text>

      <text x="340" y="98" text-anchor="middle" fill="#4f46e5" font-size="22" font-weight="800">VS</text>

      <rect x="368" y="28" width="276" height="128" rx="18" fill="#e6f9f6" stroke="#0d9488" stroke-width="3"/>
      <text x="506" y="68" text-anchor="middle" font-size="34">🔐</text>
      <text x="506" y="102" text-anchor="middle" fill="#0f766e" font-size="16" font-weight="800">File / JSON लॉकर</text>
      <text x="506" y="128" text-anchor="middle" fill="#33405c" font-size="12.5" font-weight="600">हार्ड डिस्क पर हमेशा के लिए सुरक्षित! ✅</text>
    </svg>`;
  },

  // Unit 8: Circus Safety Net (try/except)
  safetyNet() {
    return `<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="सर्कस सेफ्टी नेट try except कार्टून">
      <rect width="680" height="190" rx="14" fill="#fff7ed"/>
      <text x="340" y="28" text-anchor="middle" fill="#c2410c" font-size="15" font-weight="800">try = करतब करो  ·  except = सेफ्टी नेट बचा लेगा! (क्रैश नहीं!)</text>
      <!-- Jumper -->
      <g class="anim-float">
        <circle cx="210" cy="70" r="18" fill="#4f46e5"/>
        <text x="210" y="76" text-anchor="middle" font-size="16">🤸</text>
        <text x="210" y="105" text-anchor="middle" fill="#4f46e5" font-family="JetBrains Mono,monospace" font-size="13" font-weight="800">try: 10/0</text>
      </g>
      <!-- Safety Net -->
      <path d="M90 128 Q210 172 330 128" fill="none" stroke="#0d9488" stroke-width="6" stroke-linecap="round"/>
      <line x1="120" y1="138" x2="300" y2="138" stroke="#0d9488" stroke-width="2" stroke-dasharray="6,4"/>
      <text x="210" y="176" text-anchor="middle" fill="#0f766e" font-size="13" font-weight="800">except: सुरक्षित कैच! 🛡️</text>
      <!-- Right side else/finally -->
      <rect x="392" y="56" width="250" height="46" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
      <text x="517" y="84" text-anchor="middle" fill="#166534" font-size="13.5" font-weight="700">else: एरर न हो → ताली बजाओ! 👏</text>
      <rect x="392" y="114" width="250" height="46" rx="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2.5"/>
      <text x="517" y="142" text-anchor="middle" fill="#3730a3" font-size="13.5" font-weight="700">finally: हमेशा चलेगा! ✅</text>
    </svg>`;
  },

  // Unit 9: OOP 4-Panel Comic
  oopComic() {
    const panels = [
      { x: 18, y: 18, c: "#4f46e5", bg: "#eef2ff", e: "💊", t: "1. Encapsulation", d: "ATM डेटा लॉक रखो" },
      { x: 350, y: 18, c: "#0d9488", bg: "#e6f9f6", e: "👨‍👦", t: "2. Inheritance", d: "पापा → बेटा गुण मिले" },
      { x: 18, y: 122, c: "#d97706", bg: "#fff6e5", e: "🎭", t: "3. Polymorphism", d: "एक इंसान, कई रोल!" },
      { x: 350, y: 122, c: "#e11d48", bg: "#fff0f3", e: "🚗", t: "4. Abstraction", d: "सिर्फ स्टीयरिंग दिखे" }
    ];
    return `<svg viewBox="0 0 680 226" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OOP के 4 पिलर्स कॉमिक">
      <rect width="680" height="226" rx="14" fill="#fff"/>
      ${panels.map((p, i) => `
      <g class="anim-bob" style="animation-delay:${i * 0.25}s">
        <rect x="${p.x}" y="${p.y}" width="312" height="86" rx="16" fill="${p.bg}" stroke="${p.c}" stroke-width="3"/>
        <text x="${p.x + 48}" y="${p.y + 54}" text-anchor="middle" font-size="34">${p.e}</text>
        <text x="${p.x + 92}" y="${p.y + 39}" fill="${p.c}" font-size="16" font-weight="800">${p.t}</text>
        <text x="${p.x + 92}" y="${p.y + 62}" fill="#161d31" font-size="13.5" font-weight="600">${p.d}</text>
      </g>`).join("")}
    </svg>`;
  },

  // Unit 10: Streaming & Gift Wrapper
  streamGift() {
    return `<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Generator स्ट्रीमिंग और Decorator गिफ्ट रैपर">
      <rect width="680" height="175" rx="14" fill="#f5f3ff"/>
      <rect x="26" y="24" width="300" height="126" rx="16" fill="#fff" stroke="#4f46e5" stroke-width="3"/>
      <text x="176" y="62" text-anchor="middle" font-size="30" class="anim-float">📺</text>
      <text x="176" y="96" text-anchor="middle" fill="#4f46e5" font-size="15" font-weight="800">Generator (yield)</text>
      <text x="176" y="122" text-anchor="middle" fill="#5d6a87" font-size="12.5" font-weight="600">नेटफ्लिक्स की तरह थोड़ा-थोड़ा भेजो!</text>

      <rect x="354" y="24" width="300" height="126" rx="16" fill="#fff" stroke="#0d9488" stroke-width="3"/>
      <text x="504" y="62" text-anchor="middle" font-size="30" class="anim-bob">🎁</text>
      <text x="504" y="96" text-anchor="middle" fill="#0d9488" font-size="15" font-weight="800">Decorator (@wrap)</text>
      <text x="504" y="122" text-anchor="middle" fill="#5d6a87" font-size="12.5" font-weight="600">अंदर का गिफ्ट बदले बिना नया रैपर!</text>
    </svg>`;
  }
};

/* ============================================================
   NEW: Python IKS Cartoon + 8 Operating System (M2) Cartoons
   ============================================================ */
Object.assign(window.CARTOONS, {
  iksPython() {
    return `<svg viewBox="0 0 680 198" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="वैदिक गणित, पाणिनि व्याकरण और Python AI कार्टून">
      <rect width="680" height="198" rx="14" fill="#fffbeb"/>
      <text x="340" y="27" text-anchor="middle" fill="#92400e" font-size="15" font-weight="800">भारतीय ज्ञान परंपरा (IKS) × आधुनिक Python</text>
      <g class="anim-float">
        <rect x="22" y="46" width="194" height="132" rx="16" fill="#fff" stroke="#d97706" stroke-width="3"/>
        <text x="119" y="84" text-anchor="middle" font-size="30">🧮</text>
        <text x="119" y="114" text-anchor="middle" fill="#b45309" font-size="14" font-weight="800">वैदिक गणित सूत्र</text>
        <text x="119" y="138" text-anchor="middle" fill="#33405c" font-size="11.5">तेज़ गुणा (ऊर्ध्व तिर्यक्)</text>
        <text x="119" y="158" text-anchor="middle" fill="#4f46e5" font-size="11.5" font-weight="700">→ तेज़ Algorithm!</text>
      </g>
      <g class="anim-bob">
        <rect x="243" y="46" width="194" height="132" rx="16" fill="#fff" stroke="#4f46e5" stroke-width="3"/>
        <text x="340" y="84" text-anchor="middle" font-size="30">📜</text>
        <text x="340" y="114" text-anchor="middle" fill="#4f46e5" font-size="14" font-weight="800">पाणिनि व्याकरण</text>
        <text x="340" y="138" text-anchor="middle" fill="#33405c" font-size="11.5">अष्टाध्यायी के 4000 नियम</text>
        <text x="340" y="158" text-anchor="middle" fill="#0d9488" font-size="11.5" font-weight="700">→ NLP और AI आधार!</text>
      </g>
      <g class="anim-float" style="animation-delay:0.4s">
        <rect x="464" y="46" width="194" height="132" rx="16" fill="#fff" stroke="#0d9488" stroke-width="3"/>
        <text x="561" y="84" text-anchor="middle" font-size="30">🤖</text>
        <text x="561" y="114" text-anchor="middle" fill="#0f766e" font-size="14" font-weight="800">पांडुलिपि डिजिटाइज़</text>
        <text x="561" y="138" text-anchor="middle" fill="#33405c" font-size="11.5">प्राचीन संस्कृत ग्रंथ</text>
        <text x="561" y="158" text-anchor="middle" fill="#e11d48" font-size="11.5" font-weight="700">→ Python से संरक्षण!</text>
      </g>
    </svg>`;
  },

  osHero() {
    return `<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Operating System मैनेजर कार्टून">
      <circle cx="182" cy="148" r="112" fill="#99f6e4" opacity="0.55"/>
      <g class="anim-float">
        <rect x="16" y="34" width="108" height="32" rx="10" fill="#0d9488"/>
        <text x="70" y="55" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">CPU शेड्यूलिंग</text>
      </g>
      <g class="anim-bob">
        <rect x="236" y="40" width="108" height="32" rx="10" fill="#4f46e5"/>
        <text x="290" y="61" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">RAM &amp; Paging</text>
      </g>
      <g class="anim-float" style="animation-delay:0.7s">
        <rect x="248" y="232" width="96" height="30" rx="10" fill="#e11d48"/>
        <text x="296" y="252" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">Deadlock</text>
      </g>
      <g class="anim-bob">
        <rect x="118" y="84" width="128" height="106" rx="22" fill="#0f766e" stroke="#134e4a" stroke-width="3.5"/>
        <rect x="132" y="98" width="100" height="58" rx="12" fill="#0b1f24"/>
        <circle cx="164" cy="126" r="7" fill="#5eead4" class="anim-blink"/>
        <circle cx="200" cy="126" r="7" fill="#5eead4" class="anim-blink"/>
        <path d="M168 141 Q182 150 196 141" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linecap="round"/>
        <text x="182" y="177" text-anchor="middle" fill="#fff" font-family="JetBrains Mono,monospace" font-size="13" font-weight="800">KERNEL / OS</text>
        <rect x="92" y="198" width="180" height="28" rx="10" fill="#fff" stroke="#0f766e" stroke-width="2.5"/>
        <text x="182" y="216" text-anchor="middle" fill="#0f766e" font-size="12" font-weight="800">CPU • RAM • Disk • सुरक्षा</text>
      </g>
    </svg>`;
  },

  osNyaya() {
    return `<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="न्याय और मीमांसा तर्क प्रणाली एवं OS शेड्यूलिंग">
      <rect width="680" height="185" rx="14" fill="#f0fdfa"/>
      <text x="340" y="26" text-anchor="middle" fill="#0f766e" font-size="15" font-weight="800">प्राचीन भारतीय तर्क (न्याय व मीमांसा) → आधुनिक OS संसाधन प्रबंधन</text>
      <rect x="26" y="46" width="190" height="114" rx="15" fill="#fff" stroke="#d97706" stroke-width="3"/>
      <text x="121" y="78" text-anchor="middle" font-size="26">⚖️</text>
      <text x="121" y="106" text-anchor="middle" fill="#b45309" font-size="13.5" font-weight="800">न्याय तर्कशास्त्र</text>
      <text x="121" y="128" text-anchor="middle" fill="#33405c" font-size="11.5">5-चरणीय अनुमान</text>
      <text x="121" y="146" text-anchor="middle" fill="#5d6a87" font-size="11">→ सही निर्णय लेना</text>

      <rect x="245" y="46" width="190" height="114" rx="15" fill="#fff" stroke="#0d9488" stroke-width="3"/>
      <text x="340" y="78" text-anchor="middle" font-size="26">🏛️</text>
      <text x="340" y="106" text-anchor="middle" fill="#0f766e" font-size="13.5" font-weight="800">अर्थशास्त्र &amp; कतार</text>
      <text x="340" y="128" text-anchor="middle" fill="#33405c" font-size="11.5">जल/मंदिर बारी प्रणाली</text>
      <text x="340" y="146" text-anchor="middle" fill="#5d6a87" font-size="11">→ FCFS / Round Robin</text>

      <rect x="464" y="46" width="190" height="114" rx="15" fill="#fff" stroke="#4f46e5" stroke-width="3"/>
      <text x="559" y="78" text-anchor="middle" font-size="26">📖</text>
      <text x="559" y="106" text-anchor="middle" fill="#4f46e5" font-size="13.5" font-weight="800">मीमांसा नियम</text>
      <text x="559" y="128" text-anchor="middle" fill="#33405c" font-size="11.5">विरोधाभास समाधान</text>
      <text x="559" y="146" text-anchor="middle" fill="#5d6a87" font-size="11">→ Priority &amp; Deadlock</text>
    </svg>`;
  },

  osBootKernel() {
    return `<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OS बूटिंग प्रक्रिया और Kernel Shell कार्टून">
      <rect width="680" height="185" rx="14" fill="#eef2ff"/>
      <text x="340" y="25" text-anchor="middle" fill="#3730a3" font-size="14.5" font-weight="800">कंप्यूटर चालू करने की यात्रा (Booting Process)</text>
      ${[
        ["1. Power", "⚡", "#f59e0b"], ["2. BIOS/POST", "🔍", "#4f46e5"],
        ["3. Bootloader", "🚀", "#0d9488"], ["4. Kernel", "🧠", "#e11d48"], ["5. OS Ready!", "🖥️", "#16a34a"]
      ].map(([t, e, c], i) => `
      <g class="anim-float" style="animation-delay:${i * 0.18}s">
        <rect x="${22 + i * 130}" y="48" width="112" height="92" rx="14" fill="#fff" stroke="${c}" stroke-width="3"/>
        <text x="${78 + i * 130}" y="86" text-anchor="middle" font-size="26">${e}</text>
        <text x="${78 + i * 130}" y="120" text-anchor="middle" fill="${c}" font-size="12" font-weight="800">${t}</text>
      </g>`).join("")}
      <text x="340" y="166" text-anchor="middle" fill="#33405c" font-size="12" font-weight="700">यूज़र → Shell (कमांड लेता है) → System Call → Kernel (असली बॉस!) → हार्डवेयर</text>
    </svg>`;
  },

  osProcessStates() {
    return `<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="प्रोसेस लाइफसाइकिल 5 स्टेट्स कार्टून">
      <rect width="680" height="190" rx="14" fill="#f0fdfa"/>
      <text x="340" y="25" text-anchor="middle" fill="#0f766e" font-size="14.5" font-weight="800">प्रोसेस के 5 जीवन पड़ाव (Process State Diagram)</text>
      <rect x="20" y="64" width="96" height="54" rx="22" fill="#e0e7ff" stroke="#4f46e5" stroke-width="3"/>
      <text x="68" y="96" text-anchor="middle" fill="#3730a3" font-size="13" font-weight="800">New</text>
      <path d="M116 91 L148 91" stroke="#334155" stroke-width="3"/>
      <polygon points="148,84 162,91 148,98" fill="#334155"/>

      <rect x="164" y="64" width="104" height="54" rx="22" fill="#fef3c7" stroke="#d97706" stroke-width="3"/>
      <text x="216" y="96" text-anchor="middle" fill="#92400e" font-size="13" font-weight="800">Ready</text>
      <path d="M268 91 L300 91" stroke="#334155" stroke-width="3"/>
      <polygon points="300,84 314,91 300,98" fill="#334155"/>

      <rect x="316" y="60" width="116" height="62" rx="24" fill="#0d9488" stroke="#134e4a" stroke-width="3" class="anim-pulse"/>
      <text x="374" y="96" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">Running</text>
      <path d="M432 91 L494 91" stroke="#334155" stroke-width="3"/>
      <polygon points="494,84 508,91 494,98" fill="#334155"/>

      <rect x="510" y="64" width="144" height="54" rx="22" fill="#ffe4e6" stroke="#e11d48" stroke-width="3"/>
      <text x="582" y="96" text-anchor="middle" fill="#9f1239" font-size="13" font-weight="800">Terminated</text>

      <rect x="242" y="138" width="124" height="40" rx="18" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5"/>
      <text x="304" y="163" text-anchor="middle" fill="#334155" font-size="12.5" font-weight="800">Waiting (I/O)</text>
      <path d="M352 122 L322 138" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4,3"/>
      <path d="M272 138 L226 118" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4,3"/>
    </svg>`;
  },

  osDeadlock() {
    return `<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="डेडलॉक ट्रैफिक जाम कार्टून">
      <rect width="680" height="185" rx="14" fill="#fff0f3"/>
      <text x="340" y="26" text-anchor="middle" fill="#be123c" font-size="15" font-weight="800">Deadlock = दो गाड़ियों का गोल ट्रैफिक जाम!</text>
      <rect x="44" y="54" width="190" height="90" rx="16" fill="#fff" stroke="#e11d48" stroke-width="3"/>
      <text x="139" y="88" text-anchor="middle" font-size="24">🚗 ⏳</text>
      <text x="139" y="114" text-anchor="middle" fill="#be123c" font-size="13" font-weight="800">प्रोसेस P1</text>
      <text x="139" y="133" text-anchor="middle" fill="#5d6a87" font-size="11">R1 पकड़े है, R2 का इंतज़ार!</text>

      <path d="M242 84 L434 84" stroke="#e11d48" stroke-width="3" stroke-dasharray="7,5" class="anim-belt"/>
      <path d="M434 114 L242 114" stroke="#4f46e5" stroke-width="3" stroke-dasharray="7,5" class="anim-belt"/>

      <rect x="446" y="54" width="190" height="90" rx="16" fill="#fff" stroke="#4f46e5" stroke-width="3"/>
      <text x="541" y="88" text-anchor="middle" font-size="24">🚕 ⏳</text>
      <text x="541" y="114" text-anchor="middle" fill="#4f46e5" font-size="13" font-weight="800">प्रोसेस P2</text>
      <text x="541" y="133" text-anchor="middle" fill="#5d6a87" font-size="11">R2 पकड़े है, R1 का इंतज़ार!</text>
      <text x="340" y="168" text-anchor="middle" fill="#33405c" font-size="12" font-weight="700">4 शर्तें: Mutual Exclusion · Hold &amp; Wait · No Preemption · Circular Wait</text>
    </svg>`;
  },

  osMemoryPaging() {
    return `<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="मेमोरी पदानुक्रम और Paging कार्टून">
      <rect width="680" height="185" rx="14" fill="#eef2ff"/>
      <text x="340" y="25" text-anchor="middle" fill="#3730a3" font-size="14.5" font-weight="800">मेमोरी पदानुक्रम (तेज़ ऊपर → बड़ा नीचे) &amp; Paging नक्शा</text>
      <rect x="120" y="42" width="140" height="28" rx="8" fill="#e11d48"/><text x="190" y="61" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">Registers (सबसे तेज़)</text>
      <rect x="95" y="75" width="190" height="28" rx="8" fill="#f59e0b"/><text x="190" y="94" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">Cache (L1 / L2 / L3)</text>
      <rect x="70" y="108" width="240" height="28" rx="8" fill="#0d9488"/><text x="190" y="127" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">RAM (Main Memory)</text>
      <rect x="40" y="141" width="300" height="28" rx="8" fill="#4f46e5"/><text x="190" y="160" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">SSD / HDD (सबसे बड़ा, धीमा)</text>
      <rect x="380" y="44" width="268" height="124" rx="16" fill="#fff" stroke="#0d9488" stroke-width="3"/>
      <text x="514" y="72" text-anchor="middle" fill="#0f766e" font-size="14" font-weight="800">Paging = किताब के पन्ने!</text>
      <text x="514" y="100" text-anchor="middle" fill="#33405c" font-size="12.5">प्रोग्राम को बराबर टुकड़ों (Pages) में बाँटकर</text>
      <text x="514" y="122" text-anchor="middle" fill="#33405c" font-size="12.5">RAM के खाली Frames में रखो!</text>
      <text x="514" y="149" text-anchor="middle" fill="#4f46e5" font-size="12" font-weight="700">Page Table = असली पता बताने वाली सूची</text>
    </svg>`;
  },

  osDiskRaid() {
    return `<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Disk Scheduling लिफ्ट और RAID कार्टून">
      <rect width="680" height="175" rx="14" fill="#fffbeb"/>
      <rect x="28" y="24" width="300" height="126" rx="16" fill="#fff" stroke="#d97706" stroke-width="3"/>
      <text x="178" y="58" text-anchor="middle" font-size="28" class="anim-float">🛗</text>
      <text x="178" y="92" text-anchor="middle" fill="#b45309" font-size="14.5" font-weight="800">SCAN Disk = बिल्डिंग की लिफ्ट!</text>
      <text x="178" y="116" text-anchor="middle" fill="#5d6a87" font-size="12">एक दिशा में जाते हुए रास्ते के सभी</text>
      <text x="178" y="135" text-anchor="middle" fill="#5d6a87" font-size="12">ऑर्डर पूरे करती जाती है (तेज़!)</text>

      <rect x="352" y="24" width="300" height="126" rx="16" fill="#fff" stroke="#0d9488" stroke-width="3"/>
      <text x="502" y="58" text-anchor="middle" font-size="28">💾💾</text>
      <text x="502" y="92" text-anchor="middle" fill="#0f766e" font-size="14.5" font-weight="800">RAID = जुड़वाँ हार्ड डिस्क!</text>
      <text x="502" y="116" text-anchor="middle" fill="#5d6a87" font-size="12">RAID 0: तेज़ रफ़्तार · RAID 1: सेफ़ कॉपी</text>
      <text x="502" y="135" text-anchor="middle" fill="#5d6a87" font-size="12">RAID 5: तेज़ी + बैकअप दोनों!</text>
    </svg>`;
  },

  osSecurity() {
    return `<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OS सुरक्षा, CIA Triad और Cloud OS कार्टून">
      <rect width="680" height="175" rx="14" fill="#f0fdf4"/>
      <text x="340" y="25" text-anchor="middle" fill="#166534" font-size="14.5" font-weight="800">OS सुरक्षा के 3 कवच (CIA Triad) + आधुनिक ऑपरेटिंग सिस्टम</text>
      <rect x="28" y="44" width="144" height="106" rx="14" fill="#fff" stroke="#4f46e5" stroke-width="3"/>
      <text x="100" y="76" text-anchor="middle" font-size="24">🔒</text>
      <text x="100" y="102" text-anchor="middle" fill="#4f46e5" font-size="13" font-weight="800">Confidentiality</text>
      <text x="100" y="124" text-anchor="middle" fill="#5d6a87" font-size="11">डेटा गुप्त रहे</text>

      <rect x="188" y="44" width="144" height="106" rx="14" fill="#fff" stroke="#0d9488" stroke-width="3"/>
      <text x="260" y="76" text-anchor="middle" font-size="24">🛡️</text>
      <text x="260" y="102" text-anchor="middle" fill="#0f766e" font-size="13" font-weight="800">Integrity</text>
      <text x="260" y="124" text-anchor="middle" fill="#5d6a87" font-size="11">छेड़छाड़ न हो</text>

      <rect x="348" y="44" width="144" height="106" rx="14" fill="#fff" stroke="#d97706" stroke-width="3"/>
      <text x="420" y="76" text-anchor="middle" font-size="24">⚡</text>
      <text x="420" y="102" text-anchor="middle" fill="#b45309" font-size="13" font-weight="800">Availability</text>
      <text x="420" y="124" text-anchor="middle" fill="#5d6a87" font-size="11">हमेशा उपलब्ध</text>

      <rect x="508" y="44" width="144" height="106" rx="14" fill="#fff" stroke="#e11d48" stroke-width="3"/>
      <text x="580" y="76" text-anchor="middle" font-size="24" class="anim-float">☁️</text>
      <text x="580" y="102" text-anchor="middle" fill="#e11d48" font-size="13" font-weight="800">Cloud / RTOS</text>
      <text x="580" y="124" text-anchor="middle" fill="#5d6a87" font-size="11">मोबाइल व आधुनिक</text>
    </svg>`;
  }
});
