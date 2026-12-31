/* ==========================================================================
   NutriScan AI — Complete Interactive Web App (Zero Dependencies)
   ========================================================================== */
(function () {
  "use strict";

  var D = window.NUTRISCAN_DATA;
  var ACCOUNTS_KEY = "nutriscan_web_accounts_v1";
  var SESSION_KEY = "nutriscan_web_session_v1";
  var THEME_KEY = "nutriscan_theme";
  var API_KEY_STORAGE = "nutriscan_openai_key_optional";
  var userKey = function (id) { return "nutriscan_web_data_v1_" + id; };

  /* -------------------- Icons (Clean Inline SVGs) -------------------- */
  var ICONS = {
    home: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    diary: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    camera: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    chart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
    spark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>',
    user: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
    edit: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    left: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    right: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    flame: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    drop: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    scale: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10M12 3v18M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/></svg>',
    send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
    upload: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
  };

  /* -------------------- Helpers -------------------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function r1(n) { return Math.round(n * 10) / 10; }
  function fmt(n) { return Math.round(n).toLocaleString("en-US"); }
  function uid(p) { return (p || "id") + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 7); }

  function readLS(k, fb) {
    try {
      var raw = localStorage.getItem(k);
      return raw ? JSON.parse(raw) : fb;
    } catch (e) { return fb; }
  }
  function writeLS(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  async function hashPassword(pw, salt) {
    if (window.crypto && crypto.subtle) {
      var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + ":" + pw + ":ns"));
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    }
    var h = 0, s = salt + ":" + pw;
    for (var i = 0; i < s.length; i++) { h = (h << 5) - h + s.charCodeAt(i); h |= 0; }
    return "fb_" + Math.abs(h).toString(16);
  }

  function foodEmoji(name) {
    var lower = String(name || "").toLowerCase();
    for (var i = 0; i < D.FOODS.length; i++) {
      var f = D.FOODS[i];
      if (lower.indexOf(f.name.toLowerCase()) >= 0 || (f.localName && lower.indexOf(f.localName.toLowerCase()) >= 0)) return f.emoji;
    }
    if (lower.indexOf("egg") >= 0 || lower.indexOf("telur") >= 0) return "🥚";
    if (lower.indexOf("chicken") >= 0 || lower.indexOf("ayam") >= 0) return "🍗";
    if (lower.indexOf("rice") >= 0 || lower.indexOf("nasi") >= 0) return "🍚";
    if (lower.indexOf("mee") >= 0 || lower.indexOf("laksa") >= 0 || lower.indexOf("noodle") >= 0) return "🍜";
    if (lower.indexOf("fish") >= 0 || lower.indexOf("ikan") >= 0 || lower.indexOf("salmon") >= 0) return "🐟";
    if (lower.indexOf("kopi") >= 0 || lower.indexOf("teh") >= 0) return "☕";
    if (lower.indexOf("salad") >= 0) return "🥗";
    return "🍽️";
  }

  function mealLabel(m) {
    return { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snacks: "Snacks" }[m] || "Meal";
  }

  function goalLabel(g) {
    return { lose_weight: "Lose weight", maintain: "Maintain weight", build_muscle: "Build muscle" }[g] || "Maintain weight";
  }

  function formatDateNice(iso) {
    var t = D.todayISO();
    if (iso === t) return "Today";
    if (iso === D.offsetISO(t, -1)) return "Yesterday";
    if (iso === D.offsetISO(t, 1)) return "Tomorrow";
    var p = iso.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString("en-MY", { weekday: "short", day: "numeric", month: "short" });
  }

  function formatShortDate(iso) {
    var p = iso.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString("en-MY", { day: "numeric", month: "short" });
  }

  function formatWeekday(iso) {
    var p = iso.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString("en-MY", { weekday: "short" });
  }

  function getGreeting() {
    var h = new Date().getHours();
    return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
  }

  /* -------------------- Nutrition Science Engine -------------------- */
  function calcGoals(p) {
    var heightM = Math.max(1, Number(p.heightCm || 170)) / 100;
    var w = Math.max(25, Number(p.currentWeightKg || 70));
    var targetW = Math.max(25, Number(p.targetWeightKg || w));
    var age = Math.max(13, Number(p.age || 26));
    var bmi = r1(w / (heightM * heightM));
    var base = 10 * w + 6.25 * (heightM * 100) - 5 * age;
    var bmr = Math.round(p.gender === "male" ? base + 5 : p.gender === "female" ? base - 161 : base - 78);
    var actObj = D.ACTIVITY_FACTORS[p.activityLevel] || D.ACTIVITY_FACTORS.moderate;
    var expected = { sedentary: 0, light: 2, moderate: 4, active: 6, very_active: 9 }[p.activityLevel] || 4;
    var adj = Math.max(-0.06, Math.min(0.06, ((p.exerciseFrequency || 3) - expected) * 0.015));
    var tdee = Math.round(bmr * (actObj.factor + adj));
    var cal = tdee + (p.fitnessGoal === "lose_weight" ? -450 : p.fitnessGoal === "build_muscle" ? 300 : 0);
    var floor = p.gender === "female" ? 1200 : p.gender === "male" ? 1500 : 1350;
    cal = Math.max(floor, Math.round(cal / 10) * 10);

    var pPerKg = p.fitnessGoal === "build_muscle" ? 2.0 : p.fitnessGoal === "lose_weight" ? 1.8 : 1.5;
    var refW = p.fitnessGoal === "lose_weight" ? Math.min(w, Math.max(targetW, w * 0.9)) : w;
    var pro = Math.max(Math.round(cal * 0.18 / 4), Math.min(Math.round(cal * 0.35 / 4), Math.round(refW * pPerKg)));
    var fat = Math.max(Math.round(refW * 0.65), Math.min(Math.round(cal * 0.35 / 9), Math.round(cal * 0.26 / 9)));
    var carbs = Math.round(Math.max(cal - pro * 4 - fat * 9, cal * 0.2) / 4);
    var waterMl = Math.max(1800, Math.min(4500, Math.round((w * 35 + (p.exerciseFrequency || 3) * 75) / 100) * 100));

    return { bmi: bmi, bmr: bmr, tdee: tdee, dailyCalories: cal, protein: pro, carbs: carbs, fat: fat, waterMl: waterMl };
  }

  function bmiCategory(bmi) {
    if (bmi < 18.5) return { label: "Underweight", cls: "text-sky" };
    if (bmi < 25) return { label: "Normal range", cls: "text-brand" };
    if (bmi < 30) return { label: "Overweight", cls: "text-amber" };
    return { label: "Obese range", cls: "text-rose" };
  }

  /* -------------------- App State -------------------- */
  var state = {
    view: "landing", // landing | login | signup | forgot | onboarding | dashboard | diary | scan | database | progress | assistant | profile
    user: readLS(SESSION_KEY, null),
    data: null,
    selectedDate: D.todayISO(),
    progressTab: "analytics", // analytics | weight
    progressRange: "week",    // week | month
    dbQuery: "",
    dbCategory: "All",
    onbStep: 1,
    onbDraft: { name: "", age: 26, gender: "male", heightCm: 172, currentWeightKg: 72, targetWeightKg: 67, activityLevel: "moderate", exerciseFrequency: 3, fitnessGoal: "lose_weight" },
    scan: {
      meal: "lunch",
      date: D.todayISO(),
      image: null,
      sampleKey: null,
      hint: "",
      analyzing: false,
      result: null,
      cameraActive: false,
      facing: "environment"
    },
    chat: []
  };

  var activeStream = null;
  function stopCamera() {
    if (activeStream) {
      activeStream.getTracks().forEach(function (t) { t.stop(); });
      activeStream = null;
    }
    state.scan.cameraActive = false;
  }

  function loadUserData(u) {
    if (!u) { state.data = null; return; }
    var saved = readLS(userKey(u.id), null);
    if (saved) { state.data = saved; return; }
    if (u.isDemo) {
      var seed = D.createDemoSeed();
      state.data = seed;
      writeLS(userKey(u.id), seed);
      return;
    }
    state.data = { profile: { name: u.name || "", onboardingCompleted: false }, entries: [], weights: [], dailyMeta: {} };
    writeLS(userKey(u.id), state.data);
  }

  function saveUserData() {
    if (state.user && state.data) {
      writeLS(userKey(state.user.id), state.data);
    }
  }

  function getGoals() {
    return calcGoals(state.data && state.data.profile ? state.data.profile : {});
  }

  function getDaySummary(iso) {
    var entries = (state.data && state.data.entries) || [];
    var meta = (state.data && state.data.dailyMeta && state.data.dailyMeta[iso]) || { burned: 0, waterMl: 0 };
    var day = entries.filter(function (e) { return e.date === iso; });
    var sum = { calories: 0, protein: 0, carbs: 0, fat: 0, count: day.length, burned: meta.burned || 0, waterMl: meta.waterMl || 0 };
    day.forEach(function (e) {
      sum.calories += Math.round(e.calories);
      sum.protein += Number(e.protein);
      sum.carbs += Number(e.carbs);
      sum.fat += Number(e.fat);
    });
    sum.protein = r1(sum.protein);
    sum.carbs = r1(sum.carbs);
    sum.fat = r1(sum.fat);
    return sum;
  }

  function getStreak() {
    var dates = {};
    ((state.data && state.data.entries) || []).forEach(function (e) { dates[e.date] = true; });
    var cursor = dates[D.todayISO()] ? D.todayISO() : D.offsetISO(D.todayISO(), -1);
    var s = 0;
    while (dates[cursor]) { s++; cursor = D.offsetISO(cursor, -1); }
    return s;
  }

  function initChatWelcome() {
    if (state.chat.length > 0 || !state.data) return;
    var g = getGoals();
    var s = getDaySummary(D.todayISO());
    var first = (state.data.profile.name || "there").split(" ")[0];
    state.chat = [{
      role: "assistant",
      text: "Hi " + first + "! I'm your NutriScan AI Nutrition Assistant. Your target is **" + fmt(g.dailyCalories) + " kcal/day**, and you've consumed **" + fmt(s.calories) + " kcal** today. Ask me about meals, protein, nasi lemak, or budget options under RM10!"
    }];
  }

  /* -------------------- Theme & Toast -------------------- */
  function isDark() { return document.documentElement.classList.contains("dark"); }
  function toggleTheme() {
    document.documentElement.classList.toggle("dark");
    try { localStorage.setItem(THEME_KEY, isDark() ? "dark" : "light"); } catch (e) {}
    render();
  }

  function toast(msg, type) {
    var root = document.getElementById("toast-root");
    var el = document.createElement("div");
    el.className = "toast" + (type === "error" ? " error" : "");
    el.innerHTML = (type === "error" ? "⚠️ " : "✅ ") + "<span>" + esc(msg) + "</span>";
    root.appendChild(el);
    setTimeout(function () { el.remove(); }, 3400);
  }

  function closeModal() {
    document.getElementById("modal-root").innerHTML = "";
  }

  function showConfirm(title, desc, confirmLabel, danger, onConfirm) {
    var mr = document.getElementById("modal-root");
    mr.innerHTML =
      '<div class="modal-backdrop" id="m-bg">' +
        '<div class="modal-panel" style="max-width:420px">' +
          '<div class="modal-header"><strong style="font-size:16px">' + esc(title) + '</strong>' +
          '<button class="btn btn-ghost btn-icon" id="m-x">' + ICONS.close + '</button></div>' +
          '<div class="modal-body"><p class="muted" style="font-size:14px;line-height:1.55;margin:0">' + esc(desc) + '</p></div>' +
          '<div class="modal-footer">' +
            '<button class="btn btn-secondary" id="m-cancel">Cancel</button>' +
            '<button class="btn ' + (danger ? "btn-danger" : "btn-primary") + '" id="m-ok">' + esc(confirmLabel) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.getElementById("m-bg").onclick = function (e) { if (e.target.id === "m-bg") closeModal(); };
    document.getElementById("m-x").onclick = closeModal;
    document.getElementById("m-cancel").onclick = closeModal;
    document.getElementById("m-ok").onclick = function () { closeModal(); onConfirm(); };
  }

  /* -------------------- Shared Components -------------------- */
  function brandLogo(sm, tagline) {
    return (
      '<div class="logo">' +
        '<div class="logo-mark' + (sm ? ' sm' : '') + '">' +
          '<svg width="72%" height="72%" viewBox="0 0 36 36" fill="none">' +
            '<path d="M7 13V9.5C7 8.1 8.1 7 9.5 7H13M23 7H26.5C27.9 7 29 8.1 29 9.5V13M29 23V26.5C29 27.9 27.9 29 26.5 29H23M13 29H9.5C8.1 29 7 27.9 7 26.5V23" stroke="white" stroke-width="2.5" stroke-linecap="round"/>' +
            '<path d="M12.5 23.5C12.5 16.5 17 12.5 24 12.5C24 19.5 19.8 23.5 12.5 23.5Z" fill="white" fill-opacity="0.95"/>' +
            '<path d="M13.5 22.5C16.2 19.6 18.8 17.2 21.8 14.7" stroke="#16A34A" stroke-width="1.9" stroke-linecap="round"/>' +
          '</svg>' +
        '</div>' +
        '<div><div class="logo-text">NutriScan <span>AI</span></div>' +
        (tagline ? '<div class="logo-tagline">Eat Smart. Track Better. Stay Fit.</div>' : '') +
        '</div>' +
      '</div>'
    );
  }

  function calorieRingSVG(target, consumed, burned) {
    var size = 196, sw = 16, r = (size - sw) / 2, c = 2 * Math.PI * r;
    var rem = target - consumed, over = rem < 0;
    var pct = Math.min(1, consumed / Math.max(1, target));
    var offset = c * (1 - pct);
    var color = over ? "#f43f5e" : "#16a34a";
    var color2 = over ? "#fb7185" : "#4ade80";
    return (
      '<div class="ring-wrap">' +
        '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" style="transform:rotate(-90deg)">' +
          '<defs><linearGradient id="rg" x1="0%" y1="0%" x2="100%" y2="100%">' +
            '<stop offset="0%" stop-color="' + color2 + '"/><stop offset="100%" stop-color="' + color + '"/>' +
          '</linearGradient></defs>' +
          '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="var(--bg-muted)" stroke-width="' + sw + '"/>' +
          '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="url(#rg)" stroke-width="' + sw + '" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + offset + '"/>' +
        '</svg>' +
        '<div class="ring-center">' +
          '<div class="xs bold muted" style="text-transform:uppercase;letter-spacing:.06em">' + (over ? "Over Goal" : "Remaining") + '</div>' +
          '<div class="extrabold tabular" style="font-size:36px;line-height:1.08;margin-top:2px;' + (over ? 'color:var(--rose)' : '') + '">' + fmt(Math.abs(rem)) + '</div>' +
          '<div class="xs muted mt-1">kcal' + (burned > 0 ? ' • ' + fmt(burned) + ' burned' : '') + '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function macroBarHTML(label, val, target, color) {
    var pct = Math.min(100, Math.round((val / Math.max(1, target)) * 100));
    var left = Math.max(0, r1(target - val));
    return (
      '<div>' +
        '<div class="flex justify-between items-center mb-2">' +
          '<span style="font-size:14px;font-weight:700">' + esc(label) + '</span>' +
          '<span class="small tabular"><strong>' + r1(val) + ' g</strong> <span class="muted">/ ' + Math.round(target) + ' g</span></span>' +
        '</div>' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;background:' + color + '"></div></div>' +
        '<div class="flex justify-between xs muted mt-1"><span>' + pct + '% of goal</span><span>' + (left > 0 ? left + ' g left' : 'Goal reached') + '</span></div>' +
      '</div>'
    );
  }

  function navigate(view) {
    if (view !== "scan") stopCamera();
    state.view = view;
    if (view === "assistant") initChatWelcome();
    window.scrollTo({ top: 0 });
    render();
  }

  function loginAsDemo() {
    var demo = { id: "demo_user", email: "alex@nutriscan.demo", name: "Alex Tan", isDemo: true };
    state.user = demo;
    writeLS(SESSION_KEY, demo);
    loadUserData(demo);
    state.selectedDate = D.todayISO();
    toast("Demo account loaded with sample Malaysian meals!");
    navigate("dashboard");
  }

  /* -------------------- Add / Edit Food Modals -------------------- */
  function openAddFoodModal(mealType, dateISO) {
    var mType = mealType || "lunch";
    var dISO = dateISO || state.selectedDate;
    var tab = "db", q = "", cat = "All", selected = null, mult = 1;

    function draw() {
      var mr = document.getElementById("modal-root");
      var list = D.FOODS.filter(function (f) {
        var okCat = cat === "All" || f.category === cat;
        if (!okCat) return false;
        if (!q.trim()) return true;
        var lq = q.toLowerCase();
        return f.name.toLowerCase().indexOf(lq) >= 0 || (f.localName && f.localName.toLowerCase().indexOf(lq) >= 0) || f.tags.some(function (t) { return t.indexOf(lq) >= 0; });
      });

      var bodyHTML = "";
      if (tab === "db") {
        if (selected) {
          bodyHTML =
            '<button class="btn btn-ghost btn-sm mb-3" id="af-back">← Back to search</button>' +
            '<div class="flex items-center gap-3 card card-compact" style="background:var(--bg-muted)">' +
              '<div class="entry-thumb" style="font-size:26px">' + selected.emoji + '</div>' +
              '<div><div class="bold">' + esc(selected.name) + '</div>' +
              '<div class="xs muted">' + esc(selected.serving) + ' · ' + esc(selected.source) + '</div></div>' +
            '</div>' +
            '<div class="mt-4"><label class="label">Serving Multiplier</label><div class="flex gap-2 flex-wrap">' +
              [0.5, 0.75, 1, 1.5, 2].map(function (v) {
                return '<button class="btn btn-sm ' + (mult === v ? "btn-primary" : "btn-secondary") + '" data-mult="' + v + '">' + v + '×</button>';
              }).join("") +
            '</div></div>' +
            '<div class="grid-4 mt-4 text-center">' +
              '<div class="card card-compact" style="background:var(--brand-soft)"><div class="xs text-brand bold">Calories</div><div class="extrabold tabular" style="font-size:20px">' + Math.round(selected.calories * mult) + '</div></div>' +
              '<div class="card card-compact"><div class="xs text-sky bold">Protein</div><div class="extrabold tabular" style="font-size:18px">' + r1(selected.protein * mult) + 'g</div></div>' +
              '<div class="card card-compact"><div class="xs text-amber bold">Carbs</div><div class="extrabold tabular" style="font-size:18px">' + r1(selected.carbs * mult) + 'g</div></div>' +
              '<div class="card card-compact"><div class="xs text-rose bold">Fat</div><div class="extrabold tabular" style="font-size:18px">' + r1(selected.fat * mult) + 'g</div></div>' +
            '</div>' +
            '<button class="btn btn-primary w-full btn-lg mt-4" id="af-confirm-db">' + ICONS.plus + ' Add to ' + mealLabel(mType) + '</button>';
        } else {
          bodyHTML =
            '<input class="input mb-3" id="af-search" placeholder="Search Nasi Lemak, Roti Canai, Chicken Rice, Milo..." value="' + esc(q) + '" />' +
            '<div class="chip-row mb-3">' + D.FOOD_CATEGORIES.map(function (c) {
              return '<button class="chip' + (cat === c ? " active" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
            }).join("") + '</div>' +
            '<div style="display:flex;flex-direction:column;gap:8px">' +
              (list.length === 0 ? '<div class="text-center muted small" style="padding:24px">No foods found. Try the Manual tab!</div>' :
                list.map(function (f) {
                  return '<button class="card card-compact card-hover flex items-center gap-3 w-full" style="text-align:left;padding:10px 12px" data-pick="' + f.id + '">' +
                    '<div class="entry-thumb">' + f.emoji + '</div>' +
                    '<div class="flex-1"><div class="semibold truncate" style="font-size:13px">' + esc(f.name) + '</div>' +
                    '<div class="xs muted truncate">' + esc(f.serving) + ' · P ' + f.protein + 'g · C ' + f.carbs + 'g · F ' + f.fat + 'g</div></div>' +
                    '<div class="text-right"><div class="bold tabular" style="font-size:14px">' + f.calories + '</div><div class="xs subtle">kcal</div></div>' +
                  '</button>';
                }).join("")) +
            '</div>';
        }
      } else {
        bodyHTML =
          '<form id="af-manual" class="flex-col gap-3">' +
            '<div><label class="label">Food Name</label><input class="input" name="name" required placeholder="e.g., Homemade Chicken Soup" /></div>' +
            '<div class="grid-2"><div><label class="label">Portion</label><input class="input" name="portion" value="1 serving" /></div>' +
            '<div><label class="label">Calories (kcal)</label><input class="input" name="calories" type="number" min="0" required placeholder="450" /></div></div>' +
            '<div class="grid-3" style="grid-template-columns:repeat(3,1fr)">' +
              '<div><label class="label">Protein (g)</label><input class="input" name="protein" type="number" step="0.1" min="0" placeholder="25" /></div>' +
              '<div><label class="label">Carbs (g)</label><input class="input" name="carbs" type="number" step="0.1" min="0" placeholder="45" /></div>' +
              '<div><label class="label">Fat (g)</label><input class="input" name="fat" type="number" step="0.1" min="0" placeholder="15" /></div>' +
            '</div>' +
            '<button class="btn btn-primary btn-lg w-full mt-2" type="submit">' + ICONS.plus + ' Save to ' + mealLabel(mType) + '</button>' +
          '</form>';
      }

      mr.innerHTML =
        '<div class="modal-backdrop" id="m-bg"><div class="modal-panel">' +
          '<div class="modal-header"><div><strong style="font-size:17px">Add Food</strong><div class="xs muted">' + mealLabel(mType) + ' · ' + dISO + '</div></div>' +
          '<button class="btn btn-ghost btn-icon" id="m-x">' + ICONS.close + '</button></div>' +
          '<div style="padding:12px 20px;border-bottom:1px solid var(--border);display:flex;flex-direction:column;gap:10px">' +
            '<div class="flex justify-between items-center gap-2 flex-wrap">' +
              '<div class="flex gap-1">' + ["breakfast", "lunch", "dinner", "snacks"].map(function (m) {
                return '<button class="btn btn-sm ' + (mType === m ? "btn-primary" : "btn-secondary") + '" data-meal="' + m + '">' + mealLabel(m) + '</button>';
              }).join("") + '</div>' +
              '<button class="btn btn-soft btn-sm" id="af-go-scan">' + ICONS.camera + ' AI Scan</button>' +
            '</div>' +
            '<div class="seg" style="width:100%"><button style="flex:1" class="' + (tab === "db" ? "active" : "") + '" id="af-t-db">Food Database</button><button style="flex:1" class="' + (tab === "manual" ? "active" : "") + '" id="af-t-man">Manual Entry</button></div>' +
          '</div>' +
          '<div class="modal-body">' + bodyHTML + '</div>' +
        '</div></div>';

      document.getElementById("m-bg").onclick = function (e) { if (e.target.id === "m-bg") closeModal(); };
      document.getElementById("m-x").onclick = closeModal;
      document.getElementById("af-t-db").onclick = function () { tab = "db"; selected = null; draw(); };
      document.getElementById("af-t-man").onclick = function () { tab = "manual"; draw(); };
      document.getElementById("af-go-scan").onclick = function () { closeModal(); state.scan.meal = mType; state.scan.date = dISO; navigate("scan"); };
      mr.querySelectorAll("[data-meal]").forEach(function (b) { b.onclick = function () { mType = b.getAttribute("data-meal"); draw(); }; });

      var sInput = document.getElementById("af-search");
      if (sInput) {
        sInput.oninput = function (e) { q = e.target.value; draw(); var el = document.getElementById("af-search"); if (el) { el.focus(); el.setSelectionRange(q.length, q.length); } };
      }
      mr.querySelectorAll("[data-cat]").forEach(function (b) { b.onclick = function () { cat = b.getAttribute("data-cat"); draw(); }; });
      mr.querySelectorAll("[data-pick]").forEach(function (b) {
        b.onclick = function () {
          var id = b.getAttribute("data-pick");
          selected = D.FOODS.find(function (x) { return x.id === id; });
          mult = 1;
          draw();
        };
      });
      var back = document.getElementById("af-back");
      if (back) back.onclick = function () { selected = null; draw(); };
      mr.querySelectorAll("[data-mult]").forEach(function (b) { b.onclick = function () { mult = Number(b.getAttribute("data-mult")); draw(); }; });
      var cdb = document.getElementById("af-confirm-db");
      if (cdb) cdb.onclick = function () {
        state.data.entries.unshift({
          id: uid("m"), date: dISO, meal: mType,
          name: selected.name,
          portion: mult === 1 ? selected.serving : mult + " × " + selected.serving,
          multiplier: mult,
          calories: Math.round(selected.calories * mult),
          protein: r1(selected.protein * mult),
          carbs: r1(selected.carbs * mult),
          fat: r1(selected.fat * mult),
          source: "database"
        });
        saveUserData();
        closeModal();
        toast("Added " + selected.name + " to " + mealLabel(mType));
        render();
      };

      var mForm = document.getElementById("af-manual");
      if (mForm) mForm.onsubmit = function (e) {
        e.preventDefault();
        var fd = new FormData(mForm);
        var nm = String(fd.get("name") || "").trim();
        state.data.entries.unshift({
          id: uid("m"), date: dISO, meal: mType,
          name: nm,
          portion: String(fd.get("portion") || "1 serving"),
          multiplier: 1,
          calories: Math.max(0, Math.round(Number(fd.get("calories") || 0))),
          protein: Math.max(0, r1(Number(fd.get("protein") || 0))),
          carbs: Math.max(0, r1(Number(fd.get("carbs") || 0))),
          fat: Math.max(0, r1(Number(fd.get("fat") || 0))),
          source: "manual"
        });
        saveUserData();
        closeModal();
        toast("Added " + nm + " to " + mealLabel(mType));
        render();
      };
    }

    draw();
  }

  function openEditFoodModal(entry) {
    var mr = document.getElementById("modal-root");
    mr.innerHTML =
      '<div class="modal-backdrop" id="m-bg"><form class="modal-panel" id="ef-form" style="max-width:480px">' +
        '<div class="modal-header"><strong style="font-size:17px">Edit Food Entry</strong><button type="button" class="btn btn-ghost btn-icon" id="m-x">' + ICONS.close + '</button></div>' +
        '<div class="modal-body flex-col gap-3">' +
          '<div><label class="label">Meal</label><select class="select" name="meal">' +
            ["breakfast", "lunch", "dinner", "snacks"].map(function (m) {
              return '<option value="' + m + '"' + (entry.meal === m ? " selected" : "") + '>' + mealLabel(m) + '</option>';
            }).join("") +
          '</select></div>' +
          '<div><label class="label">Food Name</label><input class="input" name="name" required value="' + esc(entry.name) + '" /></div>' +
          '<div><label class="label">Portion</label><input class="input" name="portion" value="' + esc(entry.portion) + '" /></div>' +
          '<div class="grid-4">' +
            '<div><label class="label">Calories</label><input class="input" name="calories" type="number" min="0" value="' + Math.round(entry.calories) + '" /></div>' +
            '<div><label class="label">Protein</label><input class="input" name="protein" type="number" step="0.1" min="0" value="' + entry.protein + '" /></div>' +
            '<div><label class="label">Carbs</label><input class="input" name="carbs" type="number" step="0.1" min="0" value="' + entry.carbs + '" /></div>' +
            '<div><label class="label">Fat</label><input class="input" name="fat" type="number" step="0.1" min="0" value="' + entry.fat + '" /></div>' +
          '</div>' +
        '</div>' +
        '<div class="modal-footer"><button type="button" class="btn btn-secondary" id="m-cancel">Cancel</button><button type="submit" class="btn btn-primary">Save Changes</button></div>' +
      '</form></div>';

    document.getElementById("m-bg").onclick = function (e) { if (e.target.id === "m-bg") closeModal(); };
    document.getElementById("m-x").onclick = closeModal;
    document.getElementById("m-cancel").onclick = closeModal;
    document.getElementById("ef-form").onsubmit = function (e) {
      e.preventDefault();
      var fd = new FormData(e.target);
      entry.meal = String(fd.get("meal"));
      entry.name = String(fd.get("name")).trim() || entry.name;
      entry.portion = String(fd.get("portion")).trim() || "1 serving";
      entry.calories = Math.max(0, Math.round(Number(fd.get("calories") || 0)));
      entry.protein = Math.max(0, r1(Number(fd.get("protein") || 0)));
      entry.carbs = Math.max(0, r1(Number(fd.get("carbs") || 0)));
      entry.fat = Math.max(0, r1(Number(fd.get("fat") || 0)));
      saveUserData();
      closeModal();
      toast("Meal updated — totals recalculated!");
      render();
    };
  }

  /* -------------------- AI Food Scanner Logic -------------------- */
  function sampleSvgUrl(emoji, label) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#DCFCE7"/><stop offset="100%" stop-color="#FEF3C7"/></linearGradient></defs><rect width="600" height="400" fill="url(#g)"/><circle cx="300" cy="175" r="102" fill="#fff" fill-opacity="0.92"/><text x="300" y="205" font-size="88" text-anchor="middle">' + emoji + '</text><text x="300" y="330" font-family="system-ui,sans-serif" font-size="26" font-weight="700" fill="#14532D" text-anchor="middle">' + label + '</text></svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function pickLocalSample(hint, key) {
    if (key && D.SCAN_SAMPLES[key]) return JSON.parse(JSON.stringify(D.SCAN_SAMPLES[key]));
    var h = String(hint || "").toLowerCase();
    if (h.indexOf("nasi lemak") >= 0) return JSON.parse(JSON.stringify(D.SCAN_SAMPLES["nasi-lemak"]));
    if (h.indexOf("chicken rice") >= 0 || h.indexOf("nasi ayam") >= 0) return JSON.parse(JSON.stringify(D.SCAN_SAMPLES["chicken-rice"]));
    if (h.indexOf("roti") >= 0) return JSON.parse(JSON.stringify(D.SCAN_SAMPLES["roti-canai"]));
    if (h.indexOf("salad") >= 0) return JSON.parse(JSON.stringify(D.SCAN_SAMPLES["chicken-salad"]));
    return JSON.parse(JSON.stringify(D.SCAN_SAMPLES["fried-rice-egg"]));
  }

  async function analyzeScan() {
    if (!state.scan.image) { toast("Take or upload a food photo first.", "error"); return; }
    state.scan.analyzing = true;
    render();

    var customKey = "";
    try { customKey = localStorage.getItem(API_KEY_STORAGE) || ""; } catch (e) {}

    if (customKey && customKey.indexOf("sk-") === 0 && !state.scan.sampleKey) {
      try {
        var res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + customKey },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            response_format: { type: "json_object" },
            max_tokens: 700,
            messages: [
              { role: "system", content: 'Return ONLY JSON: {"foodName":"","portion":"","calories":0,"protein":0,"carbs":0,"fat":0,"confidence":"medium","notes":"","items":[{"name":"","portion":"","calories":0,"protein":0,"carbs":0,"fat":0}]}' },
              { role: "user", content: [
                { type: "text", text: "Estimate meal nutrition accurately. Hint: " + (state.scan.hint || "none") },
                { type: "image_url", image_url: { url: state.scan.image, detail: "low" } }
              ]}
            ]
          })
        });
        if (res.ok) {
          var j = await res.json();
          var parsed = JSON.parse(j.choices[0].message.content);
          parsed.items = (parsed.items || []).map(function (it, idx) { it.id = "ai" + idx; it.included = true; return it; });
          parsed.multiplier = 1;
          parsed.mode = "openai";
          state.scan.result = parsed;
          state.scan.analyzing = false;
          toast("OpenAI Vision analysis complete!");
          render();
          return;
        }
      } catch (e) {}
    }

    await new Promise(function (r) { setTimeout(r, 850); });
    var sample = pickLocalSample(state.scan.hint, state.scan.sampleKey);
    sample.multiplier = 1;
    sample.mode = "demo";
    state.scan.result = sample;
    state.scan.analyzing = false;
    toast("Demo estimate ready — review & edit before saving!");
    render();
  }

  /* -------------------- AI Nutrition Assistant -------------------- */
  function generateLocalReply(qText) {
    var q = qText.toLowerCase();
    var g = getGoals();
    var s = getDaySummary(D.todayISO());
    var rem = g.dailyCalories - s.calories;
    var pLeft = Math.max(0, Math.round(g.protein - s.protein));
    var first = (state.data.profile.name || "there").split(" ")[0];

    if (q.indexOf("how many calories") >= 0 || q.indexOf("eat today") >= 0) {
      return "Hi " + first + "! For your **" + goalLabel(state.data.profile.fitnessGoal).toLowerCase() + "** goal, your target is **" + fmt(g.dailyCalories) + " kcal/day**.\n\n• Consumed: **" + fmt(s.calories) + " kcal**\n• Remaining: **" + fmt(Math.max(0, rem)) + " kcal**\n• Protein left: **" + pLeft + " g** of " + g.protein + " g\n• Burned today: **" + fmt(s.burned) + " kcal**";
    }
    if (q.indexOf("dinner") >= 0 || q.indexOf("what should i eat") >= 0) {
      var opts = D.FOODS.filter(function (f) { return (f.tags.indexOf("dinner") >= 0 || f.tags.indexOf("high-protein") >= 0) && f.calories <= Math.max(rem, 420); })
        .sort(function (a, b) { return b.protein - a.protein; }).slice(0, 4);
      return "You have **" + fmt(Math.max(0, rem)) + " kcal** and **" + pLeft + " g protein** remaining today. Great dinner picks:\n\n" +
        opts.map(function (f) { return "• **" + f.name + "** — ~" + f.calories + " kcal · " + f.protein + " g P (~RM" + f.priceRM.toFixed(2) + ")"; }).join("\n");
    }
    if (q.indexOf("rm10") >= 0 || q.indexOf("rm 10") >= 0 || q.indexOf("budget") >= 0 || q.indexOf("cheap") >= 0) {
      var cheap = D.FOODS.filter(function (f) { return f.priceRM <= 10 && f.protein >= 18; })
        .sort(function (a, b) { return (b.protein / b.calories) - (a.protein / a.calories); }).slice(0, 5);
      return "High-protein Malaysian options **under RM10** (approx.):\n\n" +
        cheap.map(function (f) { return "• **" + f.name + "** (~RM" + f.priceRM.toFixed(2) + ") — **" + f.protein + " g protein**, ~" + f.calories + " kcal"; }).join("\n") +
        "\n\n**Combo (~RM8.10):** 1 can tuna + 2 boiled eggs = **~41 g protein** for ~283 kcal!";
    }
    if (q.indexOf("protein") >= 0 && (q.indexOf("reach") >= 0 || q.indexOf("how") >= 0)) {
      var m = q.match(/(\d{2,3})\s*g/);
      var gp = m ? Number(m[1]) : g.protein;
      return "Sample day to hit **~" + gp + " g protein**:\n\n• **Breakfast:** 2 soft-boiled eggs + 2 wholemeal toast (~19 g P)\n• **Lunch:** Chicken rice w/ extra breast (~36 g P)\n• **Snack:** 1 scoop whey protein + banana (~25 g P)\n• **Dinner:** Grilled chicken breast (150 g) or Ikan Bakar + rice (~35–50 g P)\n\nRight now you need **" + pLeft + " g more** today!";
    }
    if (q.indexOf("nasi lemak") >= 0) {
      return "**Yes, nasi lemak can fit into weight loss** with smart portions:\n\n• Classic packet: **~490 kcal** (14 g P · 62 g C · 20 g F)\n• With fried chicken: **~780 kcal**\n\n**Easy swaps:**\n1. Ask for *nasi separuh* (half rice) to save ~140 kcal.\n2. Lighter sambal & peanuts.\n3. Pair with **boiled egg** + **Teh O Ais Kosong** (~5 kcal) instead of Teh Tarik (~175 kcal).";
    }
    if (q.indexOf("egg") >= 0 || q.indexOf("telur") >= 0) {
      return "**Two large boiled eggs (~100 g)** contain approx.:\n\n• **Protein:** ~13 g (~6.5 g each)\n• **Calories:** ~155 kcal\n• **Fat:** ~11 g · **Carbs:** ~1 g";
    }
    return "Tracking your **" + goalLabel(state.data.profile.fitnessGoal).toLowerCase() + "** plan:\n\n• Today: **" + fmt(s.calories) + " / " + fmt(g.dailyCalories) + " kcal**\n• Protein: **" + r1(s.protein) + " / " + g.protein + " g**\n\nTry asking: *What should I eat for dinner?*, *Suggest a high-protein meal under RM10*, or *Is nasi lemak good for weight loss?*";
  }

  /* -------------------- SVG Charts (Zero CDN Required!) -------------------- */
  function buildBarChartSVG(rows, target, color, unit) {
    var w = 680, h = 230, padL = 46, padR = 16, padT = 20, padB = 34;
    var maxVal = Math.max(target * 1.15, 100);
    rows.forEach(function (r) { if (r.value > maxVal) maxVal = r.value * 1.1; });
    var iw = w - padL - padR, ih = h - padT - padB;
    var bw = Math.max(4, (iw / rows.length) * 0.66);
    var gap = iw / rows.length;
    var ty = padT + ih - (target / maxVal) * ih;

    var grid = [0, 0.25, 0.5, 0.75, 1].map(function (f) {
      var y = padT + ih - f * ih;
      return '<line x1="' + padL + '" y1="' + y + '" x2="' + (w - padR) + '" y2="' + y + '" stroke="var(--border)" stroke-dasharray="3 3"/>' +
        '<text x="' + (padL - 8) + '" y="' + (y + 4) + '" font-size="10" fill="var(--fg-subtle)" text-anchor="end">' + Math.round(maxVal * f) + '</text>';
    }).join("");

    var bars = rows.map(function (r, idx) {
      var bh = Math.max(0, (r.value / maxVal) * ih);
      var x = padL + idx * gap + (gap - bw) / 2;
      var y = padT + ih - bh;
      var showLbl = rows.length <= 10 || idx % Math.ceil(rows.length / 8) === 0 || idx === rows.length - 1;
      return '<rect x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="4" fill="' + color + '"><title>' + esc(r.label) + ': ' + r.value + ' ' + unit + '</title></rect>' +
        (showLbl ? '<text x="' + (x + bw / 2) + '" y="' + (h - 10) + '" font-size="10" fill="var(--fg-subtle)" text-anchor="middle">' + esc(r.label) + '</text>' : '');
    }).join("");

    var ref = '<line x1="' + padL + '" y1="' + ty + '" x2="' + (w - padR) + '" y2="' + ty + '" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<text x="' + (w - padR) + '" y="' + (ty - 6) + '" font-size="10" font-weight="700" fill="#16a34a" text-anchor="end">Goal ' + fmt(target) + '</text>';

    return '<div class="chart-box"><svg class="chart-svg" viewBox="0 0 ' + w + ' ' + h + '">' + grid + bars + ref + '</svg></div>';
  }

  function buildLineChartSVG(rows, target, color, unit) {
    if (rows.length < 2) return '<div class="text-center muted small" style="padding:36px">Log at least 2 measurements to display trend chart.</div>';
    var w = 680, h = 230, padL = 46, padR = 20, padT = 20, padB = 34;
    var vals = rows.map(function (r) { return r.value; }).concat([target]);
    var minV = Math.min.apply(null, vals) - 1;
    var maxV = Math.max.apply(null, vals) + 1;
    var range = Math.max(1, maxV - minV);
    var iw = w - padL - padR, ih = h - padT - padB;
    var yFor = function (v) { return padT + ih - ((v - minV) / range) * ih; };
    var xFor = function (i) { return padL + (i / (rows.length - 1)) * iw; };

    var grid = [0, 0.25, 0.5, 0.75, 1].map(function (f) {
      var v = minV + f * range, y = yFor(v);
      return '<line x1="' + padL + '" y1="' + y + '" x2="' + (w - padR) + '" y2="' + y + '" stroke="var(--border)" stroke-dasharray="3 3"/>' +
        '<text x="' + (padL - 8) + '" y="' + (y + 4) + '" font-size="10" fill="var(--fg-subtle)" text-anchor="end">' + v.toFixed(1) + '</text>';
    }).join("");

    var pts = rows.map(function (r, i) { return xFor(i) + "," + yFor(r.value); }).join(" ");
    var dots = rows.map(function (r, i) {
      return '<circle cx="' + xFor(i) + '" cy="' + yFor(r.value) + '" r="4.5" fill="' + color + '"><title>' + esc(r.label) + ': ' + r.value + ' ' + unit + '</title></circle>' +
        '<text x="' + xFor(i) + '" y="' + (h - 10) + '" font-size="10" fill="var(--fg-subtle)" text-anchor="middle">' + esc(r.label) + '</text>';
    }).join("");

    var ty = yFor(target);
    var ref = '<line x1="' + padL + '" y1="' + ty + '" x2="' + (w - padR) + '" y2="' + ty + '" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<text x="' + (w - padR) + '" y="' + (ty - 6) + '" font-size="10" font-weight="700" fill="#16a34a" text-anchor="end">Target ' + target + ' ' + unit + '</text>';

    return '<div class="chart-box"><svg class="chart-svg" viewBox="0 0 ' + w + ' ' + h + '">' + grid + ref + '<polyline fill="none" stroke="' + color + '" stroke-width="3" stroke-linejoin="round" points="' + pts + '"/>' + dots + '</svg></div>';
  }

  /* -------------------- Views -------------------- */
  function viewLanding() {
    return (
      '<div class="landing-bg">' +
        '<header class="landing-header"><div class="container flex items-center justify-between" style="height:66px">' +
          brandLogo(false, false) +
          '<div class="flex items-center gap-2">' +
            '<button class="btn btn-ghost btn-icon" data-theme aria-label="Toggle theme">' + (isDark() ? ICONS.sun : ICONS.moon) + '</button>' +
            (state.user
              ? '<button class="btn btn-primary btn-sm" data-nav="dashboard">Open Dashboard →</button>'
              : '<button class="btn btn-ghost btn-sm" data-nav="login">Log in</button><button class="btn btn-primary btn-sm" data-nav="signup">Get Started</button>') +
          '</div>' +
        '</div></header>' +

        '<section class="hero"><div class="hero-glow"></div><div class="container hero-grid">' +
          '<div class="fade-in">' +
            '<span class="badge badge-brand">' + ICONS.spark + ' Eat Smart. Track Better. Stay Fit.</span>' +
            '<h1>Snap your meal. <span style="color:var(--brand)">Know your macros</span> in seconds.</h1>' +
            '<p class="lead">NutriScan AI combines vision-based food recognition, a 39-item Malaysian &amp; global food database, science-backed calorie targets, and an AI nutrition coach — working instantly in your browser.</p>' +
            '<div class="flex flex-wrap gap-3 mt-6">' +
              '<button class="btn btn-primary btn-lg" data-nav="signup">Start Tracking Free →</button>' +
              '<button class="btn btn-secondary btn-lg" id="btn-demo">Explore Live Demo</button>' +
            '</div>' +
            '<div class="flex flex-wrap gap-4 mt-5 small muted semibold">' +
              '<span>✓ Editable AI estimates</span><span>✓ Malaysian foods</span><span>✓ Dark &amp; light mode</span>' +
            '</div>' +
          '</div>' +
          '<div class="fade-in"><div class="preview-shell">' +
            '<div class="card">' +
              '<div class="flex justify-between items-center"><span class="badge badge-brand">' + ICONS.camera + ' AI Meal Scan</span><span class="xs subtle">Approx. estimate</span></div>' +
              '<div class="flex items-center gap-4 mt-4">' +
                '<div style="width:76px;height:76px;border-radius:18px;background:linear-gradient(135deg,#fef3c7,#dcfce7);display:flex;align-items:center;justify-content:center;font-size:38px;flex-shrink:0">🍳</div>' +
                '<div><div class="bold" style="font-size:17px">Fried Rice with Egg</div><div class="xs muted">Nasi Goreng Telur · 1 plate (~320 g)</div>' +
                '<div class="mt-1"><span class="extrabold text-brand tabular" style="font-size:26px">550</span> <span class="xs muted">kcal estimated</span></div></div>' +
              '</div>' +
              '<div class="grid-3 mt-4" style="grid-template-columns:repeat(3,1fr);gap:8px">' +
                '<div class="card card-compact text-center" style="background:var(--bg-muted);padding:10px"><div class="xs muted">Protein</div><div class="bold">15 g</div><div style="height:4px;background:var(--sky);border-radius:9px;margin-top:6px"></div></div>' +
                '<div class="card card-compact text-center" style="background:var(--bg-muted);padding:10px"><div class="xs muted">Carbs</div><div class="bold">72 g</div><div style="height:4px;background:var(--amber);border-radius:9px;margin-top:6px"></div></div>' +
                '<div class="card card-compact text-center" style="background:var(--bg-muted);padding:10px"><div class="xs muted">Fat</div><div class="bold">22 g</div><div style="height:4px;background:var(--rose);border-radius:9px;margin-top:6px"></div></div>' +
              '</div>' +
            '</div>' +
            '<div class="card card-compact mt-3 grid-3 text-center" style="grid-template-columns:repeat(3,1fr);gap:6px">' +
              '<div><div class="xs subtle bold">GOAL</div><div class="bold tabular" style="font-size:14px">2,200 kcal</div></div>' +
              '<div style="border-left:1px solid var(--border);border-right:1px solid var(--border)"><div class="xs subtle bold">CONSUMED</div><div class="bold tabular text-brand" style="font-size:14px">1,450 kcal</div></div>' +
              '<div><div class="xs subtle bold">REMAINING</div><div class="bold tabular" style="font-size:14px">750 kcal</div></div>' +
            '</div>' +
          '</div></div>' +
        '</div></section>' +

        '<section class="features-section"><div class="container">' +
          '<div class="text-center mb-4"><h2 style="margin:0;font-size:30px;font-weight:800;letter-spacing:-0.02em">Everything you need to track smart</h2>' +
          '<p class="muted mt-2">Built for simplicity, accuracy transparency, and mobile-first speed.</p></div>' +
          '<div class="grid-3 mt-6">' +
            [
              { icon: ICONS.camera, t: "AI Food Scanner", d: "Snap with your camera or upload a photo to identify foods, portion sizes, and macros — then edit before saving." },
              { icon: ICONS.search, t: "Malaysian Food Database", d: "39 dishes including Nasi Lemak, Roti Canai, Chicken Rice, Nasi Goreng, Char Kuey Teow, Satay, Milo & Teh Tarik." },
              { icon: ICONS.diary, t: "Daily Food Diary", d: "Separate Breakfast, Lunch, Dinner, and Snacks with instant calorie & macro recalculation on every change." },
              { icon: ICONS.chart, t: "Progress & Weight Charts", d: "Interactive 7-day & 30-day calorie charts, protein history, weight progress graph, and estimated ETA." },
              { icon: ICONS.spark, t: "AI Nutrition Assistant", d: "Ask for dinner ideas, hitting 130g protein, nasi lemak tips, or high-protein meals under RM10." },
              { icon: ICONS.user, t: "Science-Based Targets", d: "Automatic BMI, BMR (Mifflin-St Jeor), TDEE, and macro calculations with transparent disclaimers." }
            ].map(function (f) {
              return '<div class="card"><div class="feature-icon">' + f.icon + '</div><div class="bold" style="font-size:16px">' + f.t + '</div><p class="small muted mt-2" style="margin-bottom:0;line-height:1.55">' + f.d + '</p></div>';
            }).join("") +
          '</div>' +
        '</div></section>' +

        '<section style="padding:52px 0"><div class="container text-center">' +
          '<div class="xs bold text-brand" style="letter-spacing:.12em;text-transform:uppercase">Everyday Malaysian favorites</div>' +
          '<h2 style="margin:8px 0 22px;font-size:26px;font-weight:800">Ready to log in one tap</h2>' +
          '<div class="flex flex-wrap justify-center gap-2">' +
            ["🍛 Nasi Lemak (~490 kcal)", "🫓 Roti Canai (~310 kcal)", "🍚 Chicken Rice (~600 kcal)", "🍳 Nasi Goreng (~550 kcal)", "🍜 Mee Goreng (~620 kcal)", "🍝 Char Kuey Teow (~740 kcal)", "🍢 Satay (~360 kcal)", "🥚 Boiled Eggs (~155 kcal)", "🍗 Chicken Breast (~248 kcal)", "☕ Teh Tarik (~175 kcal)", "🧋 Milo Iced (~210 kcal)"]
              .map(function (p) { return '<span class="food-pill">' + p + '</span>'; }).join("") +
          '</div>' +
          '<p class="xs muted mt-4">All nutritional values are approximate estimates based on MyFCD &amp; USDA averages.</p>' +
        '</div></section>' +

        '<div class="cta-band"><h2 style="margin:0;font-size:30px;font-weight:850">Ready to scan your next meal?</h2>' +
        '<p style="opacity:.9;margin:10px auto 22px;max-width:480px;font-size:15px">Try the live demo with sample data immediately or create your personal account.</p>' +
        '<div class="flex justify-center gap-3 flex-wrap">' +
          '<button class="btn btn-lg" style="background:#fff;color:#15803d" id="btn-demo-2">Open Live Demo →</button>' +
          '<button class="btn btn-lg" style="background:rgba(255,255,255,.15);color:#fff;border-color:rgba(255,255,255,.35)" data-nav="signup">Sign Up Free</button>' +
        '</div></div>' +

        '<footer style="border-top:1px solid var(--border);padding:20px;text-align:center" class="xs muted">© ' + new Date().getFullYear() + ' NutriScan AI · Eat Smart. Track Better. Stay Fit. · Approximate nutrition estimates only — not medical advice.</footer>' +
      '</div>'
    );
  }

  function viewAuth(mode) {
    var title = mode === "login" ? "Welcome back" : mode === "signup" ? "Create your account" : "Reset password";
    var sub = mode === "login" ? "Log in to track your calories and macros." : mode === "signup" ? "Personalize your calorie plan in 1 minute." : "Enter your email for reset instructions.";
    return (
      '<div class="centered-page"><div class="auth-box fade-in">' +
        '<div class="text-center mb-4"><button class="btn btn-ghost" data-nav="landing">' + brandLogo(false, false) + '</button>' +
        '<h1 style="margin:12px 0 4px;font-size:24px;font-weight:850">' + title + '</h1>' +
        '<p class="small muted" style="margin:0">' + sub + '</p></div>' +
        '<div class="card flex-col gap-4">' +
          '<div class="alert alert-amber"><span><strong>Browser Mode:</strong> Accounts and meals persist locally in this browser. Click Demo below to explore right away!</span></div>' +
          '<div id="auth-msg"></div>' +
          (mode === "login" ? '<button class="btn btn-soft w-full" id="btn-demo">' + ICONS.spark + ' Explore Demo Account (Sample Data)</button><div class="divider-label">or with email</div>' : '') +
          '<form id="auth-form" class="flex-col gap-3">' +
            (mode === "signup" ? '<div><label class="label">Full Name</label><input class="input" name="name" required placeholder="Your name" /></div>' : '') +
            '<div><label class="label">Email</label><input class="input" name="email" type="email" required placeholder="you@example.com" /></div>' +
            (mode !== "forgot" ? '<div><div class="flex justify-between items-center"><label class="label">Password</label>' + (mode === "login" ? '<button type="button" class="xs text-brand semibold" style="border:none;background:none;margin-bottom:6px" data-nav="forgot">Forgot?</button>' : '') + '</div><input class="input" name="password" type="password" minlength="6" required placeholder="At least 6 characters" /></div>' : '') +
            '<button class="btn btn-primary btn-lg w-full mt-1" type="submit">' + (mode === "login" ? "Log In" : mode === "signup" ? "Create Account" : "Send Reset Info") + '</button>' +
          '</form>' +
        '</div>' +
        '<div class="text-center small muted mt-4">' +
          (mode === "login" ? 'Don\'t have an account? <button class="text-brand bold" style="border:none;background:none" data-nav="signup">Sign up</button>' :
            mode === "signup" ? 'Already have an account? <button class="text-brand bold" style="border:none;background:none" data-nav="login">Log in</button>' :
            '<button class="text-brand bold" style="border:none;background:none" data-nav="login">← Back to login</button>') +
        '</div>' +
      '</div></div>'
    );
  }

  function viewOnboarding() {
    var d = state.onbDraft, st = state.onbStep, g = calcGoals(d), bc = bmiCategory(g.bmi);
    var body = "";
    if (st === 1) {
      body = '<h2 style="margin:0;font-size:22px;font-weight:850">Let\'s get to know you</h2><p class="small muted mt-1">Used to calculate your BMR.</p>' +
        '<div class="flex-col gap-3 mt-4">' +
          '<div><label class="label">Your Name</label><input class="input" id="o-name" value="' + esc(d.name) + '" placeholder="e.g., Aiman or Sarah" /></div>' +
          '<div><label class="label">Age</label><input class="input" id="o-age" type="number" min="13" max="120" value="' + d.age + '" /></div>' +
          '<div><label class="label">Gender</label><div class="grid-3" style="grid-template-columns:repeat(3,1fr);gap:8px">' +
            ["male", "female", "other"].map(function (v) { return '<button type="button" class="btn ' + (d.gender === v ? "btn-soft" : "btn-secondary") + '" data-og="' + v + '">' + v[0].toUpperCase() + v.slice(1) + '</button>'; }).join("") +
          '</div></div>' +
        '</div>';
    } else if (st === 2) {
      body = '<h2 style="margin:0;font-size:22px;font-weight:850">Body measurements</h2><p class="small muted mt-1">Metric units (cm &amp; kg).</p>' +
        '<div class="grid-3 mt-4" style="grid-template-columns:repeat(3,1fr);gap:10px">' +
          '<div><label class="label">Height (cm)</label><input class="input" id="o-h" type="number" min="100" max="250" value="' + d.heightCm + '" /></div>' +
          '<div><label class="label">Current (kg)</label><input class="input" id="o-cw" type="number" step="0.1" min="25" max="350" value="' + d.currentWeightKg + '" /></div>' +
          '<div><label class="label">Target (kg)</label><input class="input" id="o-tw" type="number" step="0.1" min="25" max="350" value="' + d.targetWeightKg + '" /></div>' +
        '</div>' +
        '<div class="card card-compact mt-4" style="background:var(--bg-muted)"><div class="flex justify-between small"><span class="muted">Estimated BMI</span><strong class="' + bc.cls + '">' + g.bmi + ' · ' + bc.label + '</strong></div></div>';
    } else if (st === 3) {
      body = '<h2 style="margin:0;font-size:22px;font-weight:850">Activity &amp; exercise</h2><p class="small muted mt-1">Estimates your TDEE.</p>' +
        '<div class="flex-col gap-2 mt-4">' + Object.keys(D.ACTIVITY_FACTORS).map(function (k) {
          var info = D.ACTIVITY_FACTORS[k];
          return '<button type="button" class="card card-compact flex justify-between items-center" style="text-align:left;border-color:' + (d.activityLevel === k ? "var(--brand)" : "var(--border)") + ';background:' + (d.activityLevel === k ? "var(--brand-soft)" : "var(--bg-elevated)") + '" data-oa="' + k + '"><div><div class="semibold">' + info.label + '</div><div class="xs muted">' + info.desc + '</div></div>' + (d.activityLevel === k ? '<span class="text-brand">' + ICONS.check + '</span>' : '') + '</button>';
        }).join("") + '</div>' +
        '<div class="mt-4"><label class="label">Exercise sessions / week: ' + d.exerciseFrequency + '</label><input type="range" id="o-freq" min="0" max="7" value="' + d.exerciseFrequency + '" style="width:100%;accent-color:#16a34a" /></div>';
    } else if (st === 4) {
      body = '<h2 style="margin:0;font-size:22px;font-weight:850">Fitness goal</h2><p class="small muted mt-1">We calibrate calories &amp; protein around this.</p>' +
        '<div class="flex-col gap-3 mt-4">' + [
          { v: "lose_weight", t: "Lose weight", d: "Moderate deficit (~450 kcal below TDEE) with higher protein." },
          { v: "maintain", t: "Maintain weight", d: "Matched to TDEE for steady energy and healthy habits." },
          { v: "build_muscle", t: "Build muscle", d: "Gentle surplus (~300 kcal above TDEE) with ~2.0 g/kg protein." }
        ].map(function (opt) {
          return '<button type="button" class="card card-compact" style="text-align:left;border-color:' + (d.fitnessGoal === opt.v ? "var(--brand)" : "var(--border)") + ';background:' + (d.fitnessGoal === opt.v ? "var(--brand-soft)" : "var(--bg-elevated)") + '" data-ogoal="' + opt.v + '"><div class="bold">' + opt.t + '</div><div class="xs muted mt-1">' + opt.d + '</div></button>';
        }).join("") + '</div>';
    } else {
      body = '<h2 style="margin:0;font-size:22px;font-weight:850">Your daily nutrition plan</h2><p class="small muted mt-1">Mifflin-St Jeor estimate (editable anytime in Profile).</p>' +
        '<div class="mt-4 text-center" style="border-radius:20px;padding:24px;color:#fff;background:linear-gradient(135deg,#16a34a,#15803d)"><div class="xs bold" style="opacity:.85;letter-spacing:.1em">DAILY CALORIE TARGET</div><div class="extrabold tabular" style="font-size:44px">' + fmt(g.dailyCalories) + '</div><div class="small" style="opacity:.9">kcal / day</div></div>' +
        '<div class="grid-3 mt-3 text-center" style="grid-template-columns:repeat(3,1fr);gap:10px">' +
          '<div class="card card-compact"><div class="xs text-sky bold">Protein</div><div class="extrabold tabular" style="font-size:20px">' + g.protein + ' g</div></div>' +
          '<div class="card card-compact"><div class="xs text-amber bold">Carbs</div><div class="extrabold tabular" style="font-size:20px">' + g.carbs + ' g</div></div>' +
          '<div class="card card-compact"><div class="xs text-rose bold">Fat</div><div class="extrabold tabular" style="font-size:20px">' + g.fat + ' g</div></div>' +
        '</div>' +
        '<div class="grid-3 mt-3 card card-compact text-center" style="grid-template-columns:repeat(3,1fr);background:var(--bg-muted)"><div><div class="xs muted">BMI</div><div class="bold">' + g.bmi + '</div></div><div><div class="xs muted">BMR</div><div class="bold tabular">' + fmt(g.bmr) + '</div></div><div><div class="xs muted">TDEE</div><div class="bold tabular">' + fmt(g.tdee) + '</div></div></div>' +
        '<div class="alert alert-amber mt-3"><span>All calorie, macro, BMI, BMR &amp; TDEE calculations are approximate estimates — not medical advice.</span></div>';
    }

    return (
      '<div class="centered-page"><div class="onb-box fade-in">' +
        '<div class="flex justify-between items-center mb-3">' + brandLogo(true, false) + '<span class="xs bold muted">Step ' + st + ' of 5</span></div>' +
        '<div class="progress-track mb-4"><div class="progress-fill" style="width:' + (st * 20) + '%;background:#16a34a"></div></div>' +
        '<div class="card">' + body +
          '<div class="flex justify-between mt-6">' +
            (st > 1 ? '<button class="btn btn-secondary" id="o-back">← Back</button>' : '<span></span>') +
            (st < 5 ? '<button class="btn btn-primary" id="o-next">Continue →</button>' : '<button class="btn btn-primary" id="o-done">Start Tracking ' + ICONS.check + '</button>') +
          '</div>' +
        '</div>' +
      '</div></div>'
    );
  }

  function viewDashboard() {
    var t = D.todayISO(), g = getGoals(), s = getDaySummary(t), streak = getStreak();
    var rem = g.dailyCalories - s.calories;
    var first = (state.data.profile.name || "there").split(" ")[0];
    var waterPct = Math.min(100, Math.round((s.waterMl / Math.max(1, g.waterMl)) * 100));

    var meals = ["breakfast", "lunch", "dinner", "snacks"].map(function (m) {
      var list = state.data.entries.filter(function (e) { return e.date === t && e.meal === m; });
      var cals = list.reduce(function (a, b) { return a + Math.round(b.calories); }, 0);
      return '<div class="card card-compact" style="background:var(--bg-muted)">' +
        '<div class="flex justify-between items-center"><div><div class="bold" style="font-size:14px">' + mealLabel(m) + '</div><div class="xs muted tabular">' + fmt(cals) + ' kcal · ' + list.length + ' items</div></div>' +
        '<button class="btn btn-secondary btn-icon" style="width:32px;height:32px" data-add="' + m + '" aria-label="Add ' + m + '">' + ICONS.plus + '</button></div>' +
        (list.length ? '<div style="border-top:1px solid var(--border);margin-top:10px;padding-top:8px;display:flex;flex-direction:column;gap:6px">' +
          list.slice(0, 3).map(function (e) { return '<div class="flex justify-between xs"><span class="truncate">' + foodEmoji(e.name) + ' ' + esc(e.name) + '</span><strong class="tabular">' + fmt(e.calories) + '</strong></div>'; }).join("") + '</div>' :
          '<div class="xs subtle mt-2" style="border-top:1px solid var(--border);padding-top:8px">Nothing logged yet</div>') +
      '</div>';
    }).join("");

    return (
      '<div class="flex-col gap-5 fade-in">' +
        '<div class="flex justify-between items-center flex-wrap gap-3">' +
          '<div><div class="xs bold text-brand" style="text-transform:uppercase;letter-spacing:.08em">' + new Date().toLocaleDateString("en-MY", { weekday: "long", day: "numeric", month: "long" }) + '</div>' +
          '<h1 style="margin:2px 0;font-size:26px;font-weight:850">' + getGreeting() + ', ' + esc(first) + '</h1>' +
          '<div class="small muted">Goal: ' + goalLabel(state.data.profile.fitnessGoal) + ' · Target ' + fmt(g.dailyCalories) + ' kcal/day</div></div>' +
          '<div class="flex items-center gap-2">' +
            (streak > 0 ? '<span class="badge badge-amber">' + ICONS.flame + ' ' + streak + 'd streak</span>' : '') +
            '<button class="btn btn-primary" data-nav="scan">' + ICONS.camera + ' Scan Meal</button>' +
          '</div>' +
        '</div>' +

        '<div class="grid-2">' +
          '<div class="card flex-col justify-between gap-4">' +
            '<div class="flex justify-between items-center"><strong style="font-size:16px">Daily Calories</strong><button class="xs text-brand semibold" style="border:none;background:none" data-nav="profile">Adjust goal</button></div>' +
            '<div class="flex items-center justify-center flex-wrap gap-5">' +
              calorieRingSVG(g.dailyCalories, s.calories, s.burned) +
              '<div class="flex-col gap-3" style="min-width:130px">' +
                '<div><div class="xs muted bold">DAILY GOAL</div><div class="extrabold tabular" style="font-size:19px">' + fmt(g.dailyCalories) + ' kcal</div></div>' +
                '<div><div class="xs muted bold">CONSUMED</div><div class="extrabold tabular text-brand" style="font-size:19px">' + fmt(s.calories) + ' kcal</div></div>' +
                '<div><div class="xs muted bold">' + (rem >= 0 ? "REMAINING" : "OVER GOAL") + '</div><div class="extrabold tabular" style="font-size:19px;' + (rem < 0 ? 'color:var(--rose)' : '') + '">' + fmt(Math.abs(rem)) + ' kcal</div></div>' +
              '</div>' +
            '</div>' +
            '<div class="flex justify-between items-center" style="background:var(--bg-muted);padding:10px 14px;border-radius:12px">' +
              '<span class="xs semibold flex items-center gap-2">' + ICONS.flame + ' Calories burned</span>' +
              '<button class="btn btn-ghost btn-sm bold tabular" id="dash-edit-burn">' + fmt(s.burned) + ' kcal ' + ICONS.edit + '</button>' +
            '</div>' +
          '</div>' +

          '<div class="card flex-col justify-between gap-4">' +
            '<div><div class="flex justify-between items-center mb-4"><strong style="font-size:16px">Macronutrients</strong><span class="xs subtle">Approx. estimates</span></div>' +
            '<div class="flex-col gap-4">' +
              macroBarHTML("Protein", s.protein, g.protein, "#0ea5e9") +
              macroBarHTML("Carbohydrates", s.carbs, g.carbs, "#f59e0b") +
              macroBarHTML("Fat", s.fat, g.fat, "#f43f5e") +
            '</div></div>' +
            '<div style="background:var(--sky-soft);border:1px solid var(--border);border-radius:13px;padding:12px 14px">' +
              '<div class="flex justify-between items-center gap-2">' +
                '<div class="flex items-center gap-2 small bold">' + ICONS.drop + ' Water <span class="muted tabular">' + (s.waterMl / 1000).toFixed(2) + ' / ' + (g.waterMl / 1000).toFixed(1) + ' L</span></div>' +
                '<div class="flex gap-1"><button class="btn btn-secondary btn-sm" id="w-minus">−</button><button class="btn btn-sm" style="background:#0ea5e9;color:#fff" id="w-plus">+250 ml</button></div>' +
              '</div>' +
              '<div class="progress-track mt-2" style="height:6px;background:var(--bg-elevated)"><div class="progress-fill" style="width:' + waterPct + '%;background:#0ea5e9"></div></div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="grid-4">' +
          '<button class="card card-compact card-hover flex items-center gap-3" style="text-align:left" data-nav="scan"><div class="feature-icon" style="margin:0;background:#16a34a;color:#fff">' + ICONS.camera + '</div><div><div class="bold small">AI Scan</div><div class="xs muted">Photo to macros</div></div></button>' +
          '<button class="card card-compact card-hover flex items-center gap-3" style="text-align:left" data-add="lunch"><div class="feature-icon" style="margin:0">' + ICONS.plus + '</div><div><div class="bold small">Add Food</div><div class="xs muted">Search or manual</div></div></button>' +
          '<button class="card card-compact card-hover flex items-center gap-3" style="text-align:left" id="qa-weight"><div class="feature-icon" style="margin:0;background:var(--sky-soft);color:var(--sky)">' + ICONS.scale + '</div><div><div class="bold small">Log Weight</div><div class="xs muted">' + state.data.profile.currentWeightKg + ' kg</div></div></button>' +
          '<button class="card card-compact card-hover flex items-center gap-3" style="text-align:left" data-nav="assistant"><div class="feature-icon" style="margin:0;background:var(--amber-soft);color:var(--amber-text)">' + ICONS.spark + '</div><div><div class="bold small">AI Coach</div><div class="xs muted">Ask anything</div></div></button>' +
        '</div>' +

        '<div class="card"><div class="flex justify-between items-center mb-3"><strong style="font-size:16px">Today\'s Meals</strong><button class="xs text-brand semibold" style="border:none;background:none" data-nav="diary">Open diary →</button></div>' +
        '<div class="grid-2">' + meals + '</div></div>' +
      '</div>'
    );
  }

  function viewDiary() {
    var d = state.selectedDate, g = getGoals(), s = getDaySummary(d), rem = g.dailyCalories - s.calories;
    var sections = ["breakfast", "lunch", "dinner", "snacks"].map(function (m) {
      var list = state.data.entries.filter(function (e) { return e.date === d && e.meal === m; });
      var cals = list.reduce(function (a, b) { return a + Math.round(b.calories); }, 0);
      var pro = r1(list.reduce(function (a, b) { return a + Number(b.protein); }, 0));
      return '<div class="card" style="padding:0;overflow:hidden">' +
        '<div class="flex justify-between items-center flex-wrap gap-2" style="padding:14px 18px">' +
          '<div><strong style="font-size:15px">' + mealLabel(m) + '</strong><div class="xs muted tabular">' + fmt(cals) + ' kcal · ' + pro + ' g protein</div></div>' +
          '<div class="flex gap-2"><button class="btn btn-secondary btn-sm" data-scan-meal="' + m + '">' + ICONS.camera + ' Scan</button>' +
          '<button class="btn btn-primary btn-sm" data-add="' + m + '">' + ICONS.plus + ' Add</button></div>' +
        '</div>' +
        (list.length === 0 ? '<div class="text-center xs subtle" style="padding:18px;border-top:1px solid var(--border)">No ' + mealLabel(m).toLowerCase() + ' logged yet.</div>' :
          list.map(function (e) {
            return '<div class="entry-row">' +
              '<div class="entry-thumb">' + (e.image ? '<img src="' + e.image + '" alt="" />' : foodEmoji(e.name)) + '</div>' +
              '<div class="flex-1">' +
                '<div class="flex items-center gap-2"><span class="semibold truncate" style="font-size:14px">' + esc(e.name) + '</span>' + (e.source === "ai_scan" ? '<span class="badge badge-brand" style="padding:2px 7px;font-size:10px">AI</span>' : '') + '</div>' +
                '<div class="xs muted truncate">' + esc(e.portion) + '</div>' +
                '<div class="xs semibold tabular mt-1"><span class="text-sky">P ' + e.protein + 'g</span> · <span class="text-amber">C ' + e.carbs + 'g</span> · <span class="text-rose">F ' + e.fat + 'g</span></div>' +
              '</div>' +
              '<div class="text-right"><div class="bold tabular" style="font-size:15px">' + fmt(e.calories) + '</div><div class="xs subtle">kcal</div></div>' +
              '<div class="flex gap-1"><button class="btn btn-ghost btn-icon" style="width:32px;height:32px" data-edit="' + e.id + '" aria-label="Edit">' + ICONS.edit + '</button>' +
              '<button class="btn btn-ghost btn-icon" style="width:32px;height:32px;color:var(--rose)" data-del="' + e.id + '" aria-label="Delete">' + ICONS.trash + '</button></div>' +
            '</div>';
          }).join("")) +
      '</div>';
    }).join("");

    return (
      '<div class="flex-col gap-5 fade-in">' +
        '<div class="flex justify-between items-center flex-wrap gap-3">' +
          '<div><h1 style="margin:0;font-size:26px;font-weight:850">Food Diary</h1><div class="small muted">Add, edit, or remove meals — totals update instantly.</div></div>' +
          '<div class="card card-compact flex items-center gap-2" style="padding:6px 10px">' +
            '<button class="btn btn-ghost btn-icon" style="width:32px;height:32px" id="d-prev">' + ICONS.left + '</button>' +
            '<strong class="small" style="min-width:96px;text-align:center">' + formatDateNice(d) + '</strong>' +
            '<button class="btn btn-ghost btn-icon" style="width:32px;height:32px" id="d-next">' + ICONS.right + '</button>' +
            (d !== D.todayISO() ? '<button class="btn btn-soft btn-sm" id="d-today">Today</button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="card grid-5 text-center">' +
          '<div><div class="xs muted bold">GOAL</div><div class="extrabold tabular" style="font-size:18px">' + fmt(g.dailyCalories) + '</div></div>' +
          '<div><div class="xs muted bold">CONSUMED</div><div class="extrabold tabular text-brand" style="font-size:18px">' + fmt(s.calories) + '</div></div>' +
          '<div><div class="xs muted bold">' + (rem >= 0 ? "REMAINING" : "OVER") + '</div><div class="extrabold tabular" style="font-size:18px">' + fmt(Math.abs(rem)) + '</div></div>' +
          '<div><div class="xs muted bold">PROTEIN / CARBS</div><div class="bold tabular small mt-1"><span class="text-sky">' + s.protein + 'g</span> · <span class="text-amber">' + s.carbs + 'g</span></div></div>' +
          '<div><div class="xs muted bold">FAT</div><div class="bold tabular small mt-1 text-rose">' + s.fat + ' g</div></div>' +
        '</div>' +
        sections +
      '</div>'
    );
  }

  function viewScan() {
    var sc = state.scan;
    if (sc.result) {
      var res = sc.result;
      return (
        '<div class="flex-col gap-5 fade-in" style="max-width:740px;margin:0 auto">' +
          '<div class="flex justify-between items-center"><h1 style="margin:0;font-size:24px;font-weight:850">Review AI Estimate</h1>' +
          '<button class="btn btn-ghost btn-sm" id="sc-reset">↺ Scan another</button></div>' +
          '<div class="card flex-col gap-4">' +
            '<div class="flex items-center gap-2"><span class="badge ' + (res.mode === "openai" ? "badge-brand" : "badge-amber") + '">' + (res.mode === "openai" ? "OpenAI Vision" : "Demo Estimate") + '</span><span class="xs muted">Confidence: ' + esc(res.confidence) + '</span></div>' +
            '<div class="flex gap-4 flex-wrap">' +
              (sc.image ? '<img src="' + sc.image + '" alt="meal" style="width:160px;height:130px;object-fit:cover;border-radius:14px;border:1px solid var(--border)" />' : '') +
              '<div class="flex-1 flex-col gap-3">' +
                '<div><label class="label">Food Name (Editable)</label><input class="input bold" id="sr-name" value="' + esc(res.foodName) + '" /></div>' +
                '<div class="grid-2"><div><label class="label">Portion</label><input class="input" id="sr-portion" value="' + esc(res.portion) + '" /></div>' +
                '<div><label class="label">Serving Multiplier</label><div class="flex gap-1">' + [0.5, 1, 1.5, 2].map(function (v) { return '<button class="btn btn-sm ' + (Math.abs((res.multiplier || 1) - v) < 0.05 ? "btn-primary" : "btn-secondary") + '" data-smult="' + v + '">' + v + '×</button>'; }).join("") + '</div></div></div>' +
              '</div>' +
            '</div>' +
            '<div class="grid-4">' +
              '<div class="card card-compact" style="background:var(--brand-soft)"><label class="label text-brand">Calories</label><input class="input extrabold tabular" id="sr-cal" type="number" value="' + Math.round(res.calories) + '" style="font-size:20px" /></div>' +
              '<div class="card card-compact"><label class="label text-sky">Protein (g)</label><input class="input extrabold tabular" id="sr-pro" type="number" step="0.1" value="' + res.protein + '" style="font-size:20px" /></div>' +
              '<div class="card card-compact"><label class="label text-amber">Carbs (g)</label><input class="input extrabold tabular" id="sr-carb" type="number" step="0.1" value="' + res.carbs + '" style="font-size:20px" /></div>' +
              '<div class="card card-compact"><label class="label text-rose">Fat (g)</label><input class="input extrabold tabular" id="sr-fat" type="number" step="0.1" value="' + res.fat + '" style="font-size:20px" /></div>' +
            '</div>' +
            (res.items && res.items.length ? '<div><div class="label">Detected Items (tap to include/exclude)</div><div style="border:1px solid var(--border);border-radius:14px;overflow:hidden">' +
              res.items.map(function (it) {
                return '<button class="entry-row w-full" style="border:none;border-bottom:1px solid var(--border);background:transparent;text-align:left;opacity:' + (it.included ? '1' : '0.45') + '" data-itog="' + it.id + '">' +
                  '<span style="width:20px;height:20px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;border:1.5px solid ' + (it.included ? '#16a34a;background:#16a34a;color:#fff' : 'var(--border-strong)') + '">' + (it.included ? ICONS.check : '') + '</span>' +
                  '<div class="flex-1"><div class="semibold small">' + esc(it.name) + '</div><div class="xs muted">' + esc(it.portion) + '</div></div>' +
                  '<strong class="small tabular">' + it.calories + ' kcal</strong>' +
                '</button>';
              }).join("") + '</div></div>' : '') +
            '<div class="flex justify-between items-center flex-wrap gap-2" style="background:var(--bg-muted);padding:12px;border-radius:12px">' +
              '<div class="flex gap-1">' + ["breakfast", "lunch", "dinner", "snacks"].map(function (m) {
                return '<button class="btn btn-sm ' + (sc.meal === m ? "btn-primary" : "btn-secondary") + '" data-scmeal="' + m + '">' + mealLabel(m) + '</button>';
              }).join("") + '</div>' +
              '<input type="date" class="input" style="width:auto" id="sr-date" value="' + sc.date + '" />' +
            '</div>' +
            '<div class="alert alert-amber"><span>' + esc(res.notes) + ' Image recognition always gives approximate estimates — adjust numbers above as needed.</span></div>' +
            '<button class="btn btn-primary btn-lg w-full" id="sr-save">' + ICONS.plus + ' Save to ' + mealLabel(sc.meal) + '</button>' +
          '</div>' +
        '</div>'
      );
    }

    return (
      '<div class="flex-col gap-5 fade-in" style="max-width:740px;margin:0 auto">' +
        '<div class="flex justify-between items-center flex-wrap gap-2"><div><h1 style="margin:0;font-size:26px;font-weight:850">AI Food Scanner</h1><div class="small muted">Snap or upload a meal photo to estimate calories &amp; macros.</div></div>' +
        '<span class="badge badge-amber">' + ICONS.spark + ' Editable Estimates</span></div>' +
        '<div class="card flex-col gap-4">' +
          '<div class="flex justify-between items-center flex-wrap gap-2">' +
            '<div class="flex gap-1">' + ["breakfast", "lunch", "dinner", "snacks"].map(function (m) {
              return '<button class="btn btn-sm ' + (sc.meal === m ? "btn-primary" : "btn-secondary") + '" data-scmeal="' + m + '">' + mealLabel(m) + '</button>';
            }).join("") + '</div>' +
            '<input type="date" class="input" style="width:auto" id="sc-date" value="' + sc.date + '" />' +
          '</div>' +
          (sc.cameraActive
            ? '<div class="scan-preview"><video id="sc-video" playsinline muted autoplay></video><div style="position:absolute;bottom:14px;left:0;right:0;display:flex;justify-content:center;gap:12px">' +
              '<button class="btn btn-primary btn-lg" id="sc-snap">' + ICONS.camera + ' Capture Photo</button>' +
              '<button class="btn btn-secondary" id="sc-stopcam">Cancel</button></div></div>'
            : sc.image
              ? '<div class="scan-preview"><img src="' + sc.image + '" alt="preview" />' +
                (sc.analyzing ? '<div class="scan-overlay"><div class="scan-beam"></div><div class="spinner"></div><strong class="mt-3">Analyzing meal...</strong><span class="xs mt-1" style="opacity:.8">Estimating foods, portions &amp; macros</span></div>'
                : '<button class="btn btn-secondary btn-icon" style="position:absolute;top:10px;right:10px" id="sc-clear">' + ICONS.close + '</button>') + '</div>'
              : '<div class="dropzone" id="sc-drop">' +
                '<div class="feature-icon" style="width:58px;height:58px;margin:0 auto 14px">' + ICONS.camera + '</div>' +
                '<div class="bold" style="font-size:16px">Take a photo or upload a meal image</div>' +
                '<p class="xs muted mt-1">Drag &amp; drop a photo here, open your camera, or choose a file.</p>' +
                '<div class="flex justify-center gap-2 mt-4 flex-wrap">' +
                  '<button class="btn btn-primary" id="sc-opencam">' + ICONS.camera + ' Open Camera</button>' +
                  '<button class="btn btn-secondary" id="sc-upload">' + ICONS.upload + ' Upload Image</button>' +
                '</div>' +
                '<input type="file" accept="image/*" id="sc-file" style="display:none" />' +
              '</div>') +
          '<div><label class="label">Optional Hint (improves estimate)</label><input class="input" id="sc-hint" value="' + esc(sc.hint) + '" placeholder="e.g., Fried rice with egg, half rice..." /></div>' +
          (sc.image ? '<button class="btn btn-primary btn-lg w-full" id="sc-analyze"' + (sc.analyzing ? ' disabled' : '') + '>' + ICONS.spark + ' Analyze Food with AI</button>' : '') +
          '<div style="border-top:1px solid var(--border);padding-top:14px"><div class="xs bold muted mb-2">Or test instantly with a sample meal:</div>' +
            '<div class="flex flex-wrap gap-2">' + Object.keys(D.SCAN_SAMPLES).map(function (k) {
              var s = D.SCAN_SAMPLES[k];
              return '<button class="chip" data-sample="' + k + '">' + s.emoji + ' ' + esc(s.label) + '</button>';
            }).join("") + '</div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function viewDatabase() {
    var list = D.FOODS.filter(function (f) {
      var okCat = state.dbCategory === "All" || f.category === state.dbCategory;
      if (!okCat) return false;
      if (!state.dbQuery.trim()) return true;
      var q = state.dbQuery.toLowerCase();
      return f.name.toLowerCase().indexOf(q) >= 0 || (f.localName && f.localName.toLowerCase().indexOf(q) >= 0);
    });
    return (
      '<div class="flex-col gap-5 fade-in">' +
        '<div class="flex justify-between items-center flex-wrap gap-2"><div><h1 style="margin:0;font-size:26px;font-weight:850">Food Database</h1><div class="small muted">' + list.length + ' Malaysian &amp; everyday staple foods (approximate estimates).</div></div>' +
        '<span class="badge badge-amber">MyFCD &amp; USDA approx.</span></div>' +
        '<div class="card flex-col gap-3"><input class="input" id="db-q" placeholder="Search Nasi Lemak, Roti Canai, Chicken Rice, Char Kuey Teow, Teh Tarik..." value="' + esc(state.dbQuery) + '" />' +
        '<div class="chip-row">' + D.FOOD_CATEGORIES.map(function (c) { return '<button class="chip' + (state.dbCategory === c ? " active" : "") + '" data-dbcat="' + esc(c) + '">' + esc(c) + '</button>'; }).join("") + '</div></div>' +
        '<div class="grid-3">' + list.map(function (f) {
          return '<div class="card card-compact flex-col justify-between gap-3">' +
            '<div class="flex items-center gap-3"><div class="entry-thumb" style="font-size:24px">' + f.emoji + '</div>' +
            '<div class="flex-1"><div class="bold small truncate">' + esc(f.name) + '</div><div class="xs muted">' + esc(f.serving) + ' · ~RM' + f.priceRM.toFixed(2) + '</div></div></div>' +
            '<div class="grid-4 text-center" style="background:var(--bg-muted);border-radius:12px;padding:8px">' +
              '<div><div class="xs subtle">Kcal</div><div class="bold text-brand tabular">' + f.calories + '</div></div>' +
              '<div><div class="xs subtle">Prot</div><div class="bold small tabular">' + f.protein + 'g</div></div>' +
              '<div><div class="xs subtle">Carb</div><div class="bold small tabular">' + f.carbs + 'g</div></div>' +
              '<div><div class="xs subtle">Fat</div><div class="bold small tabular">' + f.fat + 'g</div></div>' +
            '</div>' +
            '<div class="flex justify-between items-center"><span class="xs subtle">' + esc(f.source) + '</span>' +
            '<button class="btn btn-primary btn-sm" data-dbadd="' + f.id + '">' + ICONS.plus + ' Log Today</button></div>' +
          '</div>';
        }).join("") + '</div>' +
      '</div>'
    );
  }

  function viewProgress() {
    var g = getGoals(), t = D.todayISO(), days = state.progressRange === "week" ? 7 : 30;
    var calRows = [], proRows = [], sumCal = 0, sumPro = 0, logged = 0, onGoal = 0;
    for (var i = days - 1; i >= 0; i--) {
      var iso = D.offsetISO(t, -i), s = getDaySummary(iso);
      var lbl = state.progressRange === "week" ? formatWeekday(iso) : formatShortDate(iso);
      calRows.push({ label: lbl, value: s.calories });
      proRows.push({ label: lbl, value: s.protein });
      if (s.calories > 0) {
        sumCal += s.calories; sumPro += s.protein; logged++;
        if (Math.abs(s.calories - g.dailyCalories) <= g.dailyCalories * 0.15) onGoal++;
      }
    }
    var avgCal = logged ? Math.round(sumCal / logged) : 0;
    var avgPro = logged ? r1(sumPro / logged) : 0;
    var goalPct = logged ? Math.round((onGoal / logged) * 100) : 0;

    var weights = (state.data.weights || []).slice().sort(function (a, b) { return a.date.localeCompare(b.date); });
    var startW = weights.length ? weights[0].kg : state.data.profile.currentWeightKg;
    var currW = weights.length ? weights[weights.length - 1].kg : state.data.profile.currentWeightKg;
    var targetW = state.data.profile.targetWeightKg;
    var change = r1(currW - startW);

    return (
      '<div class="flex-col gap-5 fade-in">' +
        '<div class="flex justify-between items-center flex-wrap gap-3">' +
          '<div><h1 style="margin:0;font-size:26px;font-weight:850">Progress &amp; Analytics</h1><div class="small muted">Track calorie averages, protein, and weight changes.</div></div>' +
          '<div class="seg"><button class="' + (state.progressTab === "analytics" ? "active" : "") + '" id="pt-an">Analytics</button><button class="' + (state.progressTab === "weight" ? "active" : "") + '" id="pt-w">Weight Tracking</button></div>' +
        '</div>' +
        (state.progressTab === "analytics"
          ? '<div class="grid-4">' +
              '<div class="card card-compact"><div class="xs muted bold">DAILY AVG</div><div class="extrabold tabular" style="font-size:24px">' + fmt(avgCal) + '</div><div class="xs muted">kcal (' + logged + ' days)</div></div>' +
              '<div class="card card-compact"><div class="xs muted bold">AVG PROTEIN</div><div class="extrabold tabular" style="font-size:24px">' + avgPro + ' g</div><div class="xs muted">Goal: ' + g.protein + ' g</div></div>' +
              '<div class="card card-compact"><div class="xs muted bold">ON TARGET</div><div class="extrabold tabular" style="font-size:24px">' + goalPct + '%</div><div class="xs muted">Within ±15% goal</div></div>' +
              '<div class="card card-compact"><div class="xs muted bold">WEIGHT DELTA</div><div class="extrabold tabular" style="font-size:24px">' + (change > 0 ? "+" : "") + change + ' kg</div><div class="xs muted">' + getStreak() + 'd streak</div></div>' +
            '</div>' +
            '<div class="flex justify-end"><div class="seg"><button class="' + (state.progressRange === "week" ? "active" : "") + '" id="pr-wk">7 Days</button><button class="' + (state.progressRange === "month" ? "active" : "") + '" id="pr-mo">30 Days</button></div></div>' +
            '<div class="card"><strong style="font-size:16px">' + (state.progressRange === "week" ? "Weekly" : "Monthly") + ' Calorie Consumption</strong><div class="xs muted mb-3">Goal: ' + fmt(g.dailyCalories) + ' kcal/day</div>' + buildBarChartSVG(calRows, g.dailyCalories, "#22c55e", "kcal") + '</div>' +
            '<div class="card"><strong style="font-size:16px">Protein Intake History (g)</strong><div class="xs muted mb-3">Goal: ' + g.protein + ' g/day</div>' + buildBarChartSVG(proRows, g.protein, "#0ea5e9", "g") + '</div>'
          : '<div class="grid-4">' +
              '<div class="card card-compact"><div class="xs muted bold">CURRENT</div><div class="extrabold tabular" style="font-size:24px">' + Number(currW).toFixed(1) + ' kg</div><div class="xs muted">Start: ' + Number(startW).toFixed(1) + ' kg</div></div>' +
              '<div class="card card-compact"><div class="xs muted bold">TARGET</div><div class="extrabold tabular text-brand" style="font-size:24px">' + Number(targetW).toFixed(1) + ' kg</div><div class="xs muted">' + Math.abs(r1(targetW - currW)) + ' kg diff</div></div>' +
              '<div class="card card-compact"><div class="xs muted bold">CHANGE</div><div class="extrabold tabular" style="font-size:24px">' + (change > 0 ? "+" : "") + change + ' kg</div><div class="xs muted">' + weights.length + ' logs</div></div>' +
              '<div class="card card-compact"><div class="xs muted bold">STREAK</div><div class="extrabold tabular" style="font-size:24px">' + getStreak() + ' d</div><div class="xs muted">Tracking streak</div></div>' +
            '</div>' +
            '<form class="card flex-col gap-3" id="w-form"><strong style="font-size:16px">Log Weight</strong>' +
              '<div class="grid-3" style="grid-template-columns:repeat(3,1fr);gap:10px">' +
                '<div><label class="label">Date</label><input class="input" type="date" name="date" required value="' + t + '" /></div>' +
                '<div><label class="label">Weight (kg)</label><input class="input" type="number" step="0.1" min="25" max="350" name="kg" required value="' + currW + '" /></div>' +
                '<div><label class="label">Note</label><input class="input" type="text" name="note" placeholder="Morning weigh-in" /></div>' +
              '</div><button class="btn btn-primary" style="align-self:flex-start" type="submit">' + ICONS.plus + ' Save Measurement</button>' +
            '</form>' +
            '<div class="card"><strong style="font-size:16px">Weight Trend</strong><div class="mb-3"></div>' + buildLineChartSVG(weights.map(function (w) { return { label: formatShortDate(w.date), value: w.kg }; }), targetW, "#16a34a", "kg") + '</div>' +
            '<div class="card" style="padding:0;overflow:hidden"><div style="padding:14px 18px"><strong style="font-size:15px">Measurement History</strong></div>' +
              weights.slice().reverse().map(function (w) {
                return '<div class="entry-row"><div class="flex-1"><div class="semibold small">' + w.date + '</div><div class="xs muted">' + esc(w.note || "") + '</div></div><strong class="tabular">' + Number(w.kg).toFixed(1) + ' kg</strong><button class="btn btn-ghost btn-icon" style="width:32px;height:32px;color:var(--rose)" data-wdel="' + w.id + '">' + ICONS.trash + '</button></div>';
              }).join("") +
            '</div>') +
      '</div>'
    );
  }

  function formatMD(text) {
    return esc(text).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>").replace(/\*(.*?)\*/g, "<em>$1</em>").replace(/\n/g, "<br/>");
  }

  function viewAssistant() {
    var prompts = [
      "How many calories should I eat today?",
      "What should I eat for dinner?",
      "How can I reach 130g of protein?",
      "Is nasi lemak good for weight loss?",
      "How much protein is in two eggs?",
      "Suggest a high-protein meal under RM10."
    ];
    return (
      '<div class="chat-wrap fade-in">' +
        '<div class="flex justify-between items-center mb-3"><div><h1 style="margin:0;font-size:24px;font-weight:850;display:flex;align-items:center;gap:8px">' + ICONS.spark + ' AI Nutrition Assistant</h1><div class="xs muted">Goal-aware coaching grounded in your live calorie targets</div></div>' +
        '<button class="btn btn-ghost btn-sm" id="c-clear">Clear</button></div>' +
        '<div class="card flex-1" style="padding:0;display:flex;flex-direction:column;overflow:hidden">' +
          '<div class="chat-scroll" id="c-scroll">' + state.chat.map(function (m) {
            return '<div class="bubble ' + (m.role === "user" ? "bubble-user" : "bubble-ai") + '">' + (m.role === "assistant" ? formatMD(m.text) : esc(m.text)) + '</div>';
          }).join("") + '</div>' +
        '</div>' +
        '<div class="chip-row mt-3">' + prompts.map(function (p) { return '<button class="chip" data-prompt="' + esc(p) + '">' + esc(p) + '</button>'; }).join("") + '</div>' +
        '<form class="flex gap-2 mt-2" id="c-form"><input class="input" id="c-input" placeholder="Ask about calories, macros, or Malaysian meals..." /><button class="btn btn-primary btn-icon" style="width:46px;height:44px" type="submit">' + ICONS.send + '</button></form>' +
      '</div>'
    );
  }

  function viewProfile() {
    var p = state.data.profile, g = getGoals(), bc = bmiCategory(g.bmi);
    var savedKey = "";
    try { savedKey = localStorage.getItem(API_KEY_STORAGE) || ""; } catch (e) {}

    return (
      '<div class="flex-col gap-5 fade-in" style="max-width:740px;margin:0 auto">' +
        '<div class="flex justify-between items-center flex-wrap gap-3"><div><h1 style="margin:0;font-size:26px;font-weight:850">Profile &amp; Settings</h1><div class="small muted">' + esc(state.user.email) + '</div></div>' +
        '<button class="btn btn-secondary" style="color:var(--rose)" id="p-logout">Log Out</button></div>' +

        '<div class="card grid-4 text-center">' +
          '<div><div class="xs muted bold">BMI</div><div class="extrabold" style="font-size:22px">' + g.bmi + '</div><div class="xs bold ' + bc.cls + '">' + bc.label + '</div></div>' +
          '<div><div class="xs muted bold">BMR</div><div class="extrabold tabular" style="font-size:22px">' + fmt(g.bmr) + '</div><div class="xs subtle">kcal rest</div></div>' +
          '<div><div class="xs muted bold">TDEE</div><div class="extrabold tabular" style="font-size:22px">' + fmt(g.tdee) + '</div><div class="xs subtle">maintenance</div></div>' +
          '<div><div class="xs muted bold">TARGET</div><div class="extrabold tabular text-brand" style="font-size:22px">' + fmt(g.dailyCalories) + '</div><div class="xs subtle">P ' + g.protein + 'g · C ' + g.carbs + 'g · F ' + g.fat + 'g</div></div>' +
        '</div>' +

        '<form class="card flex-col gap-4" id="p-form"><strong style="font-size:16px">Personal Metrics &amp; Goal</strong>' +
          '<div class="grid-2"><div><label class="label">Full Name</label><input class="input" name="name" value="' + esc(p.name) + '" /></div>' +
          '<div><label class="label">Gender</label><select class="select" name="gender"><option value="male"' + (p.gender === "male" ? " selected" : "") + '>Male</option><option value="female"' + (p.gender === "female" ? " selected" : "") + '>Female</option><option value="other"' + (p.gender === "other" ? " selected" : "") + '>Other</option></select></div></div>' +
          '<div class="grid-4">' +
            '<div><label class="label">Age</label><input class="input" type="number" name="age" value="' + p.age + '" /></div>' +
            '<div><label class="label">Height (cm)</label><input class="input" type="number" name="heightCm" value="' + p.heightCm + '" /></div>' +
            '<div><label class="label">Current (kg)</label><input class="input" type="number" step="0.1" name="currentWeightKg" value="' + p.currentWeightKg + '" /></div>' +
            '<div><label class="label">Target (kg)</label><input class="input" type="number" step="0.1" name="targetWeightKg" value="' + p.targetWeightKg + '" /></div>' +
          '</div>' +
          '<div class="grid-3" style="grid-template-columns:repeat(3,1fr);gap:10px">' +
            '<div><label class="label">Activity</label><select class="select" name="activityLevel">' + Object.keys(D.ACTIVITY_FACTORS).map(function (k) { return '<option value="' + k + '"' + (p.activityLevel === k ? " selected" : "") + '>' + D.ACTIVITY_FACTORS[k].label + '</option>'; }).join("") + '</select></div>' +
            '<div><label class="label">Workouts/wk</label><input class="input" type="number" min="0" max="14" name="exerciseFrequency" value="' + (p.exerciseFrequency || 3) + '" /></div>' +
            '<div><label class="label">Goal</label><select class="select" name="fitnessGoal"><option value="lose_weight"' + (p.fitnessGoal === "lose_weight" ? " selected" : "") + '>Lose weight</option><option value="maintain"' + (p.fitnessGoal === "maintain" ? " selected" : "") + '>Maintain</option><option value="build_muscle"' + (p.fitnessGoal === "build_muscle" ? " selected" : "") + '>Build muscle</option></select></div>' +
          '</div>' +
          '<button class="btn btn-primary" style="align-self:flex-start" type="submit">Save &amp; Recalculate Targets</button>' +
        '</form>' +

        '<div class="card flex justify-between items-center flex-wrap gap-3"><div><strong>Appearance</strong><div class="xs muted">Currently ' + (isDark() ? "Dark" : "Light") + ' mode</div></div>' +
        '<button class="btn btn-secondary" data-theme>' + (isDark() ? ICONS.sun + " Switch to Light" : ICONS.moon + " Switch to Dark") + '</button></div>' +

        '<div class="card flex-col gap-3"><strong>Optional OpenAI Vision Key (Browser Only)</strong>' +
          '<div class="xs muted">Leave blank to use safe Demo estimation. For production security, use the server-side Next.js app in <code>nutriscan-ai/</code> so keys stay secret.</div>' +
          '<div class="flex gap-2"><input class="input" type="password" id="p-key" value="' + esc(savedKey) + '" placeholder="sk-..." /><button class="btn btn-secondary" id="p-savekey">Save</button></div>' +
        '</div>' +

        '<div class="card flex justify-between items-center flex-wrap gap-3"><div><strong>Your Data</strong><div class="xs muted">Export or reset demo data anytime.</div></div>' +
        '<div class="flex gap-2"><button class="btn btn-secondary btn-sm" id="p-export">Export JSON</button><button class="btn btn-secondary btn-sm" id="p-reset">Reset Demo</button></div></div>' +
      '</div>'
    );
  }

  /* -------------------- Shell Wrapper -------------------- */
  function renderAppShell(inner) {
    var nav = [
      { id: "dashboard", label: "Home", icon: ICONS.home },
      { id: "diary", label: "Food Diary", icon: ICONS.diary },
      { id: "scan", label: "AI Scanner", icon: ICONS.camera, cta: true },
      { id: "database", label: "Food Database", icon: ICONS.search },
      { id: "progress", label: "Progress", icon: ICONS.chart },
      { id: "assistant", label: "AI Assistant", icon: ICONS.spark },
      { id: "profile", label: "Profile", icon: ICONS.user }
    ];
    return (
      '<div class="app-shell">' +
        '<aside class="sidebar">' +
          '<div style="padding:4px 6px 20px"><button class="btn btn-ghost" style="padding:0" data-nav="dashboard">' + brandLogo(false, true) + '</button></div>' +
          '<nav class="flex-1 flex-col gap-1">' + nav.map(function (n) {
            return '<button class="nav-link' + (n.cta ? " scan-cta" : "") + (state.view === n.id ? " active" : "") + '" data-nav="' + n.id + '">' + n.icon + '<span>' + n.label + '</span></button>';
          }).join("") + '</nav>' +
          '<div style="border-top:1px solid var(--border);padding-top:12px" class="flex-col gap-2">' +
            '<div class="flex justify-between items-center"><span class="xs muted semibold truncate">' + esc(state.data.profile.name) + '</span>' +
            '<button class="btn btn-secondary btn-icon" style="width:32px;height:32px" data-theme aria-label="Toggle theme">' + (isDark() ? ICONS.sun : ICONS.moon) + '</button></div>' +
            '<span class="badge badge-amber" style="justify-content:center">Local Browser Mode</span>' +
          '</div>' +
        '</aside>' +
        '<div class="app-main">' +
          '<header class="mobile-topbar">' +
            '<button class="btn btn-ghost" style="padding:0" data-nav="dashboard">' + brandLogo(true, false) + '</button>' +
            '<div class="flex items-center gap-1"><button class="btn btn-ghost btn-icon" data-nav="assistant">' + ICONS.spark + '</button>' +
            '<button class="btn btn-ghost btn-icon" data-theme>' + (isDark() ? ICONS.sun : ICONS.moon) + '</button></div>' +
          '</header>' +
          '<main class="page-container">' + inner + '</main>' +
        '</div>' +
        '<nav class="bottom-nav">' +
          '<button class="bottom-item' + (state.view === "dashboard" ? " active" : "") + '" data-nav="dashboard">' + ICONS.home + '<span>Home</span></button>' +
          '<button class="bottom-item' + (state.view === "diary" ? " active" : "") + '" data-nav="diary">' + ICONS.diary + '<span>Diary</span></button>' +
          '<button class="bottom-item" data-nav="scan"><span class="bottom-scan">' + ICONS.camera + '</span><span class="text-brand">Scan</span></button>' +
          '<button class="bottom-item' + (state.view === "progress" ? " active" : "") + '" data-nav="progress">' + ICONS.chart + '<span>Progress</span></button>' +
          '<button class="bottom-item' + (state.view === "profile" ? " active" : "") + '" data-nav="profile">' + ICONS.user + '<span>Profile</span></button>' +
        '</nav>' +
      '</div>'
    );
  }

  /* -------------------- Master Render & Event Binding -------------------- */
  function render() {
    var root = document.getElementById("app");
    if (["dashboard", "diary", "scan", "database", "progress", "assistant", "profile"].indexOf(state.view) >= 0) {
      if (!state.user) { state.view = "login"; }
      else if (!state.data || !state.data.profile || !state.data.profile.onboardingCompleted) { state.view = "onboarding"; }
    }

    var html = "";
    if (state.view === "landing") html = viewLanding();
    else if (state.view === "login") html = viewAuth("login");
    else if (state.view === "signup") html = viewAuth("signup");
    else if (state.view === "forgot") html = viewAuth("forgot");
    else if (state.view === "onboarding") html = viewOnboarding();
    else if (state.view === "dashboard") html = renderAppShell(viewDashboard());
    else if (state.view === "diary") html = renderAppShell(viewDiary());
    else if (state.view === "scan") html = renderAppShell(viewScan());
    else if (state.view === "database") html = renderAppShell(viewDatabase());
    else if (state.view === "progress") html = renderAppShell(viewProgress());
    else if (state.view === "assistant") html = renderAppShell(viewAssistant());
    else if (state.view === "profile") html = renderAppShell(viewProfile());

    root.innerHTML = html;
    bindEvents();
  }

  function bindEvents() {
    document.querySelectorAll("[data-nav]").forEach(function (el) {
      el.onclick = function () { navigate(el.getAttribute("data-nav")); };
    });
    document.querySelectorAll("[data-theme]").forEach(function (el) {
      el.onclick = toggleTheme;
    });
    var bd1 = document.getElementById("btn-demo"); if (bd1) bd1.onclick = loginAsDemo;
    var bd2 = document.getElementById("btn-demo-2"); if (bd2) bd2.onclick = loginAsDemo;

    // Auth form
    var af = document.getElementById("auth-form");
    if (af) af.onsubmit = async function (e) {
      e.preventDefault();
      var fd = new FormData(af);
      var email = String(fd.get("email") || "").trim().toLowerCase();
      var pw = String(fd.get("password") || "");
      var msg = document.getElementById("auth-msg");

      if (state.view === "forgot") {
        msg.innerHTML = '<div class="alert alert-brand">Local Browser Mode: To use real email password resets, connect Supabase Auth in the Next.js project (<code>nutriscan-ai/</code>).</div>';
        return;
      }

      var accounts = readLS(ACCOUNTS_KEY, []);
      if (state.view === "signup") {
        if (accounts.some(function (a) { return a.email === email; })) {
          msg.innerHTML = '<div class="alert alert-rose">An account with this email already exists.</div>';
          return;
        }
        var salt = uid("s"), hash = await hashPassword(pw, salt), id = uid("u");
        var name = String(fd.get("name") || email.split("@")[0]).trim();
        accounts.push({ id: id, email: email, name: name, salt: salt, hash: hash });
        writeLS(ACCOUNTS_KEY, accounts);
        state.user = { id: id, email: email, name: name, isDemo: false };
        writeLS(SESSION_KEY, state.user);
        loadUserData(state.user);
        state.onbDraft.name = name;
        state.onbStep = 1;
        toast("Account created! Let's personalize your plan.");
        navigate("onboarding");
      } else {
        var acc = accounts.find(function (a) { return a.email === email; });
        if (!acc) { msg.innerHTML = '<div class="alert alert-rose">No account found. Try Sign Up or Explore Demo Account.</div>'; return; }
        var check = await hashPassword(pw, acc.salt);
        if (check !== acc.hash) { msg.innerHTML = '<div class="alert alert-rose">Incorrect password.</div>'; return; }
        state.user = { id: acc.id, email: acc.email, name: acc.name, isDemo: false };
        writeLS(SESSION_KEY, state.user);
        loadUserData(state.user);
        toast("Welcome back!");
        navigate(state.data.profile.onboardingCompleted ? "dashboard" : "onboarding");
      }
    };

    // Onboarding bindings
    function syncOnb() {
      var n = document.getElementById("o-name"); if (n) state.onbDraft.name = n.value;
      var a = document.getElementById("o-age"); if (a) state.onbDraft.age = Number(a.value) || 26;
      var h = document.getElementById("o-h"); if (h) state.onbDraft.heightCm = Number(h.value) || 170;
      var cw = document.getElementById("o-cw"); if (cw) state.onbDraft.currentWeightKg = Number(cw.value) || 70;
      var tw = document.getElementById("o-tw"); if (tw) state.onbDraft.targetWeightKg = Number(tw.value) || 68;
      var fr = document.getElementById("o-freq"); if (fr) state.onbDraft.exerciseFrequency = Number(fr.value) || 3;
    }
    document.querySelectorAll("[data-og]").forEach(function (b) { b.onclick = function () { syncOnb(); state.onbDraft.gender = b.getAttribute("data-og"); render(); }; });
    document.querySelectorAll("[data-oa]").forEach(function (b) { b.onclick = function () { syncOnb(); state.onbDraft.activityLevel = b.getAttribute("data-oa"); render(); }; });
    document.querySelectorAll("[data-ogoal]").forEach(function (b) { b.onclick = function () { syncOnb(); state.onbDraft.fitnessGoal = b.getAttribute("data-ogoal"); render(); }; });
    var ofr = document.getElementById("o-freq"); if (ofr) ofr.oninput = function () { state.onbDraft.exerciseFrequency = Number(ofr.value); render(); };
    var ob = document.getElementById("o-back"); if (ob) ob.onclick = function () { syncOnb(); state.onbStep--; render(); };
    var on = document.getElementById("o-next"); if (on) on.onclick = function () { syncOnb(); state.onbStep++; render(); };
    var od = document.getElementById("o-done"); if (od) od.onclick = function () {
      syncOnb();
      state.data.profile = Object.assign({}, state.onbDraft, { name: state.onbDraft.name.trim() || "User", onboardingCompleted: true });
      state.data.weights = [{ id: uid("w"), date: D.todayISO(), kg: state.data.profile.currentWeightKg, note: "Starting weight" }];
      saveUserData();
      toast("Your personalized nutrition plan is ready!");
      navigate("dashboard");
    };

    // Dashboard bindings
    document.querySelectorAll("[data-add]").forEach(function (b) {
      b.onclick = function () { openAddFoodModal(b.getAttribute("data-add"), state.view === "diary" ? state.selectedDate : D.todayISO()); };
    });
    var wp = document.getElementById("w-plus"); if (wp) wp.onclick = function () {
      var t = D.todayISO(); state.data.dailyMeta[t] = state.data.dailyMeta[t] || { burned: 0, waterMl: 0 };
      state.data.dailyMeta[t].waterMl += 250; saveUserData(); render();
    };
    var wm = document.getElementById("w-minus"); if (wm) wm.onclick = function () {
      var t = D.todayISO(); state.data.dailyMeta[t] = state.data.dailyMeta[t] || { burned: 0, waterMl: 0 };
      state.data.dailyMeta[t].waterMl = Math.max(0, state.data.dailyMeta[t].waterMl - 250); saveUserData(); render();
    };
    var dburn = document.getElementById("dash-edit-burn"); if (dburn) dburn.onclick = function () {
      var t = D.todayISO(); state.data.dailyMeta[t] = state.data.dailyMeta[t] || { burned: 0, waterMl: 0 };
      var mr = document.getElementById("modal-root");
      mr.innerHTML = '<div class="modal-backdrop" id="m-bg"><form class="modal-panel" style="max-width:360px" id="bf"><div class="modal-header"><strong>Active Calories Burned</strong><button type="button" class="btn btn-ghost btn-icon" id="m-x">' + ICONS.close + '</button></div><div class="modal-body"><label class="label">Calories burned today (kcal)</label><input class="input" type="number" min="0" name="b" value="' + state.data.dailyMeta[t].burned + '" /></div><div class="modal-footer"><button type="submit" class="btn btn-primary">Save</button></div></form></div>';
      document.getElementById("m-bg").onclick = function (e) { if (e.target.id === "m-bg") closeModal(); };
      document.getElementById("m-x").onclick = closeModal;
      document.getElementById("bf").onsubmit = function (e) { e.preventDefault(); state.data.dailyMeta[t].burned = Math.max(0, Math.round(Number(new FormData(e.target).get("b") || 0))); saveUserData(); closeModal(); toast("Calories burned updated!"); render(); };
    };
    var qaw = document.getElementById("qa-weight"); if (qaw) qaw.onclick = function () { state.progressTab = "weight"; navigate("progress"); };

    // Diary bindings
    var dp = document.getElementById("d-prev"); if (dp) dp.onclick = function () { state.selectedDate = D.offsetISO(state.selectedDate, -1); render(); };
    var dn = document.getElementById("d-next"); if (dn) dn.onclick = function () { state.selectedDate = D.offsetISO(state.selectedDate, 1); render(); };
    var dt = document.getElementById("d-today"); if (dt) dt.onclick = function () { state.selectedDate = D.todayISO(); render(); };
    document.querySelectorAll("[data-scan-meal]").forEach(function (b) { b.onclick = function () { state.scan.meal = b.getAttribute("data-scan-meal"); state.scan.date = state.selectedDate; navigate("scan"); }; });
    document.querySelectorAll("[data-edit]").forEach(function (b) {
      b.onclick = function () {
        var entry = state.data.entries.find(function (x) { return x.id === b.getAttribute("data-edit"); });
        if (entry) openEditFoodModal(entry);
      };
    });
    document.querySelectorAll("[data-del]").forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-del");
        var entry = state.data.entries.find(function (x) { return x.id === id; });
        if (!entry) return;
        showConfirm("Delete food entry?", 'Remove "' + entry.name + '" (' + entry.calories + ' kcal)? Daily totals update automatically.', "Delete", true, function () {
          state.data.entries = state.data.entries.filter(function (x) { return x.id !== id; });
          saveUserData(); toast("Deleted " + entry.name); render();
        });
      };
    });

    // Scanner bindings
    document.querySelectorAll("[data-scmeal]").forEach(function (b) { b.onclick = function () { state.scan.meal = b.getAttribute("data-scmeal"); render(); }; });
    var scDate = document.getElementById("sc-date"); if (scDate) scDate.onchange = function () { state.scan.date = scDate.value; };
    var scHint = document.getElementById("sc-hint"); if (scHint) scHint.oninput = function () { state.scan.hint = scHint.value; };
    var scReset = document.getElementById("sc-reset"); if (scReset) scReset.onclick = function () { stopCamera(); state.scan.image = null; state.scan.sampleKey = null; state.scan.result = null; state.scan.hint = ""; render(); };
    var scClear = document.getElementById("sc-clear"); if (scClear) scClear.onclick = function () { state.scan.image = null; state.scan.sampleKey = null; render(); };
    var scAn = document.getElementById("sc-analyze"); if (scAn) scAn.onclick = analyzeScan;
    var scUp = document.getElementById("sc-upload"); if (scUp) scUp.onclick = function () { document.getElementById("sc-file").click(); };
    var scFile = document.getElementById("sc-file");
    if (scFile) scFile.onchange = function (e) {
      var file = e.target.files && e.target.files[0]; if (!file) return;
      var reader = new FileReader();
      reader.onload = function () { state.scan.image = reader.result; state.scan.sampleKey = null; render(); };
      reader.readAsDataURL(file);
    };
    var scDrop = document.getElementById("sc-drop");
    if (scDrop) {
      scDrop.ondragover = function (e) { e.preventDefault(); scDrop.classList.add("dragover"); };
      scDrop.ondragleave = function () { scDrop.classList.remove("dragover"); };
      scDrop.ondrop = function (e) {
        e.preventDefault(); scDrop.classList.remove("dragover");
        var file = e.dataTransfer.files && e.dataTransfer.files[0];
        if (!file || !file.type.startsWith("image/")) return;
        var reader = new FileReader();
        reader.onload = function () { state.scan.image = reader.result; state.scan.sampleKey = null; render(); };
        reader.readAsDataURL(file);
      };
    }
    var scOpen = document.getElementById("sc-opencam");
    if (scOpen) scOpen.onclick = async function () {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast("Camera unavailable in this browser — use Upload Image instead.", "error"); return;
      }
      try {
        activeStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" }, audio: false });
        state.scan.cameraActive = true; render();
        var vid = document.getElementById("sc-video"); if (vid) { vid.srcObject = activeStream; vid.play().catch(function () {}); }
      } catch (e) { toast("Camera permission denied. Upload a photo instead.", "error"); }
    };
    var scStop = document.getElementById("sc-stopcam"); if (scStop) scStop.onclick = function () { stopCamera(); render(); };
    var scSnap = document.getElementById("sc-snap"); if (scSnap) scSnap.onclick = function () {
      var vid = document.getElementById("sc-video"); if (!vid) return;
      var c = document.createElement("canvas"); c.width = vid.videoWidth || 640; c.height = vid.videoHeight || 480;
      c.getContext("2d").drawImage(vid, 0, 0, c.width, c.height);
      state.scan.image = c.toDataURL("image/jpeg", 0.82); state.scan.sampleKey = null; stopCamera(); render();
    };
    document.querySelectorAll("[data-sample]").forEach(function (b) {
      b.onclick = function () {
        var k = b.getAttribute("data-sample"), s = D.SCAN_SAMPLES[k];
        state.scan.sampleKey = k; state.scan.hint = s.foodName; state.scan.image = sampleSvgUrl(s.emoji, s.label);
        analyzeScan();
      };
    });

    // Editable AI Result bindings
    var sr = state.scan.result;
    if (sr) {
      var bindNum = function (id, key) { var el = document.getElementById(id); if (el) el.oninput = function () { sr[key] = Number(el.value) || 0; }; };
      var sn = document.getElementById("sr-name"); if (sn) sn.oninput = function () { sr.foodName = sn.value; };
      var sp = document.getElementById("sr-portion"); if (sp) sp.oninput = function () { sr.portion = sp.value; };
      var sd = document.getElementById("sr-date"); if (sd) sd.onchange = function () { state.scan.date = sd.value; };
      bindNum("sr-cal", "calories"); bindNum("sr-pro", "protein"); bindNum("sr-carb", "carbs"); bindNum("sr-fat", "fat");
      document.querySelectorAll("[data-smult]").forEach(function (b) {
        b.onclick = function () {
          var next = Number(b.getAttribute("data-smult")), ratio = next / Math.max(0.1, sr.multiplier || 1);
          sr.multiplier = next;
          sr.calories = Math.round(sr.calories * ratio);
          sr.protein = r1(sr.protein * ratio);
          sr.carbs = r1(sr.carbs * ratio);
          sr.fat = r1(sr.fat * ratio);
          render();
        };
      });
      document.querySelectorAll("[data-itog]").forEach(function (b) {
        b.onclick = function () {
          var id = b.getAttribute("data-itog");
          sr.items.forEach(function (it) { if (it.id === id) it.included = !it.included; });
          var act = sr.items.filter(function (i) { return i.included; });
          var m = sr.multiplier || 1;
          sr.calories = Math.round(act.reduce(function (a, b) { return a + b.calories; }, 0) * m);
          sr.protein = r1(act.reduce(function (a, b) { return a + b.protein; }, 0) * m);
          sr.carbs = r1(act.reduce(function (a, b) { return a + b.carbs; }, 0) * m);
          sr.fat = r1(act.reduce(function (a, b) { return a + b.fat; }, 0) * m);
          render();
        };
      });
      var sSave = document.getElementById("sr-save"); if (sSave) sSave.onclick = function () {
        state.data.entries.unshift({
          id: uid("ai"), date: state.scan.date, meal: state.scan.meal,
          name: sr.foodName.trim() || "Scanned Meal",
          portion: (sr.multiplier || 1) === 1 ? sr.portion : sr.multiplier + " × " + sr.portion,
          multiplier: sr.multiplier || 1,
          calories: Math.max(0, Math.round(sr.calories)),
          protein: Math.max(0, r1(sr.protein)),
          carbs: Math.max(0, r1(sr.carbs)),
          fat: Math.max(0, r1(sr.fat)),
          image: state.scan.sampleKey ? null : state.scan.image,
          source: "ai_scan"
        });
        saveUserData();
        state.selectedDate = state.scan.date;
        state.scan.result = null; state.scan.image = null; state.scan.sampleKey = null; state.scan.hint = "";
        toast("Saved meal to " + mealLabel(state.scan.meal) + "!");
        navigate("diary");
      };
    }

    // Food Database bindings
    var dbq = document.getElementById("db-q");
    if (dbq) dbq.oninput = function () { state.dbQuery = dbq.value; render(); var el = document.getElementById("db-q"); if (el) { el.focus(); el.setSelectionRange(state.dbQuery.length, state.dbQuery.length); } };
    document.querySelectorAll("[data-dbcat]").forEach(function (b) { b.onclick = function () { state.dbCategory = b.getAttribute("data-dbcat"); render(); }; });
    document.querySelectorAll("[data-dbadd]").forEach(function (b) {
      b.onclick = function () {
        var f = D.FOODS.find(function (x) { return x.id === b.getAttribute("data-dbadd"); });
        if (!f) return;
        state.data.entries.unshift({ id: uid("m"), date: D.todayISO(), meal: "lunch", name: f.name, portion: f.serving, multiplier: 1, calories: f.calories, protein: f.protein, carbs: f.carbs, fat: f.fat, source: "database" });
        saveUserData(); toast("Added " + f.name + " to today's Lunch!");
      };
    });

    // Progress bindings
    var pta = document.getElementById("pt-an"); if (pta) pta.onclick = function () { state.progressTab = "analytics"; render(); };
    var ptw = document.getElementById("pt-w"); if (ptw) ptw.onclick = function () { state.progressTab = "weight"; render(); };
    var prw = document.getElementById("pr-wk"); if (prw) prw.onclick = function () { state.progressRange = "week"; render(); };
    var prm = document.getElementById("pr-mo"); if (prm) prm.onclick = function () { state.progressRange = "month"; render(); };
    var wf = document.getElementById("w-form"); if (wf) wf.onsubmit = function (e) {
      e.preventDefault();
      var fd = new FormData(wf), date = String(fd.get("date")), kg = Number(fd.get("kg")), note = String(fd.get("note") || "").trim();
      var existing = state.data.weights.find(function (w) { return w.date === date; });
      if (existing) { existing.kg = kg; existing.note = note; }
      else state.data.weights.push({ id: uid("w"), date: date, kg: kg, note: note });
      state.data.weights.sort(function (a, b) { return a.date.localeCompare(b.date); });
      state.data.profile.currentWeightKg = state.data.weights[state.data.weights.length - 1].kg;
      saveUserData(); toast("Logged " + kg.toFixed(1) + " kg!"); render();
    };
    document.querySelectorAll("[data-wdel]").forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-wdel");
        state.data.weights = state.data.weights.filter(function (w) { return w.id !== id; });
        saveUserData(); toast("Weight entry deleted."); render();
      };
    });

    // Assistant bindings
    function sendChat(txt) {
      var clean = String(txt || "").trim(); if (!clean) return;
      state.chat.push({ role: "user", text: clean });
      state.chat.push({ role: "assistant", text: generateLocalReply(clean) });
      render();
      var sc = document.getElementById("c-scroll"); if (sc) sc.scrollTop = sc.scrollHeight;
    }
    var cf = document.getElementById("c-form"); if (cf) cf.onsubmit = function (e) { e.preventDefault(); sendChat(document.getElementById("c-input").value); };
    document.querySelectorAll("[data-prompt]").forEach(function (b) { b.onclick = function () { sendChat(b.getAttribute("data-prompt")); }; });
    var cc = document.getElementById("c-clear"); if (cc) cc.onclick = function () { state.chat = state.chat.slice(0, 1); render(); };

    // Profile bindings
    var pf = document.getElementById("p-form"); if (pf) pf.onsubmit = function (e) {
      e.preventDefault();
      var fd = new FormData(pf);
      state.data.profile = Object.assign({}, state.data.profile, {
        name: String(fd.get("name")).trim() || "User",
        gender: String(fd.get("gender")),
        age: Number(fd.get("age")) || 26,
        heightCm: Number(fd.get("heightCm")) || 170,
        currentWeightKg: Number(fd.get("currentWeightKg")) || 70,
        targetWeightKg: Number(fd.get("targetWeightKg")) || 68,
        activityLevel: String(fd.get("activityLevel")),
        exerciseFrequency: Number(fd.get("exerciseFrequency")) || 3,
        fitnessGoal: String(fd.get("fitnessGoal")),
        onboardingCompleted: true
      });
      saveUserData(); toast("Profile updated & targets recalculated!"); render();
    };
    var psk = document.getElementById("p-savekey"); if (psk) psk.onclick = function () {
      try { localStorage.setItem(API_KEY_STORAGE, document.getElementById("p-key").value.trim()); } catch (e) {}
      toast("API key preference saved in this browser.");
    };
    var pexp = document.getElementById("p-export"); if (pexp) pexp.onclick = function () {
      var blob = new Blob([JSON.stringify(state.data, null, 2)], { type: "application/json" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "nutriscan-ai-data.json"; a.click();
      toast("Data exported as JSON!");
    };
    var prst = document.getElementById("p-reset"); if (prst) prst.onclick = function () {
      showConfirm("Reset demo data?", "Restore the default Malaysian meal logs and weight history?", "Reset", true, function () {
        state.data = D.createDemoSeed(); saveUserData(); toast("Demo data restored!"); render();
      });
    };
    var plo = document.getElementById("p-logout"); if (plo) plo.onclick = function () {
      showConfirm("Log out?", "You can log back in or re-open the demo anytime.", "Log Out", false, function () {
        state.user = null; state.data = null; state.chat = [];
        try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
        navigate("landing");
      });
    };
  }

  /* -------------------- Boot -------------------- */
  if (state.user) {
    loadUserData(state.user);
    state.view = state.data && state.data.profile && state.data.profile.onboardingCompleted ? "dashboard" : "onboarding";
  }
  render();
})();
