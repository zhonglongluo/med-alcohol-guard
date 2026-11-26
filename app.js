(function () {
  const STORAGE_KEY = "med_alcohol_guard_v1";

  const I18N = {
    zh: {
      appTitle: "Med × Alcohol Guard · 吃药能喝酒吗",
      appSub: "离线药物×酒精禁忌红绿灯 · 多杯累计代谢估算 · 肠胃养护指南",
      disclaimer: "⚠️ 医学免责声明：本工具内置 26 类常见药物与酒精交互数据仅作科普自查参考，不构成医疗诊断或用药指导。个体肝肾代谢存在差异，涉及处方药调整、突发不适或驾驶决策，请务必遵循医生/药师意见，且酒后严禁驾车。",
      sec1Title: "1. 勾选近期在服药物（实时红绿灯判定）",
      clearBtn: "清空选择",
      quickScenario: "常见场景一键自测：",
      searchPh: "搜索中英文药名或别名（如：头孢、布洛芬、泰诺、专注达、二甲双胍、Ibuprofen）...",
      selectedOnly: "仅看已选",
      sec2Title: "2. 多杯累计酒精量 & 代谢时长估算",
      clearDrinks: "清空酒杯",
      drinkHint: "点击快捷酒杯可累加本次饮酒记录，或手动输入度数与毫升：",
      addDrink: "+ 计入一杯",
      weightLbl: "体重 (kg)",
      sexLbl: "生理代谢系数",
      maleOpt: "男性 (~0.68)",
      femaleOpt: "女性 (~0.55)",
      hoursLbl: "饮酒跨度 (小时)",
      sec3Title: "3. 酒前 / 酒后肠胃养护与避坑清单",
      resetCheck: "重置勾选",
      allCat: "全部",
      cats: {
        antibiotics: "抗菌药",
        pain_cold: "止痛/感冒",
        mental_sleep: "助眠/情绪",
        adhd: "ADHD",
        cardio: "心血管/抗凝",
        diabetes: "降糖药",
        gi: "肠胃药",
        otc: "抗过敏/OTC"
      },
      riskLabels: {
        danger: "🔴 严禁饮酒",
        high: "🟠 高度风险",
        caution: "🟡 谨慎评估"
      },
      careItems: [
        { phase: "酒前 30 分钟", text: "垫一层复合碳水 + 优质蛋白/脂肪（酸奶、鸡蛋、全麦面包或温热主食），绝不空腹喝酒" },
        { phase: "饮酒过程中", text: "每喝一杯酒配一杯温白开水，放慢节奏，避免混饮碳酸饮料加速酒精吸收" },
        { phase: "饮酒过程中", text: "检查是否正在服用复方感冒药、止痛药、抗生素或含酒精中成药（如藿香正气水）" },
        { phase: "酒后当晚", text: "补充电解质水或温淡蜂蜜水，保持侧卧防误吸，确保充足睡眠" },
        { phase: "次日早晨", text: "温热清淡早餐（小米粥、燕麦、蒸蛋），避免空腹黑咖啡与辛辣刺激" }
      ],
      dontHtml: "<strong>🚫 酒后绝对避坑：</strong>① 绝不用<strong>对乙酰氨基酚（泰诺/感冒药）</strong>或<strong>布洛芬</strong>治宿醉头痛（伤肝/伤胃）；② 绝不喝浓茶或冰水“解酒”；③ 切勿“饮酒 + 助眠药”。"
    },
    en: {
      appTitle: "Med × Alcohol Guard",
      appSub: "Offline Medication–Alcohol Traffic-Light Checker · Multi-Drink BAC Estimator · Recovery Guide",
      disclaimer: "⚠️ Medical Disclaimer: This offline reference covers 26 common medication classes for educational self-awareness ONLY. It is NOT medical advice. Individual metabolism varies — always consult a licensed physician or pharmacist, and never use BAC estimates to decide whether to drive.",
      sec1Title: "1. Select Recent Medications (Live Traffic-Light Check)",
      clearBtn: "Clear",
      quickScenario: "Quick test scenarios:",
      searchPh: "Search generic or brand (e.g. Cephalosporin, Ibuprofen, Tylenol, Concerta, Metformin)...",
      selectedOnly: "Selected only",
      sec2Title: "2. Multi-Drink Cumulative BAC & Clearance Estimator",
      clearDrinks: "Clear drinks",
      drinkHint: "Tap presets to stack drinks in one session, or add custom ABV & volume:",
      addDrink: "+ Add drink",
      weightLbl: "Weight (kg)",
      sexLbl: "Widmark r-factor",
      maleOpt: "Male (~0.68)",
      femaleOpt: "Female (~0.55)",
      hoursLbl: "Duration (hrs)",
      sec3Title: "3. Pre / Post-Drinking Gut & Recovery Checklist",
      resetCheck: "Reset",
      allCat: "All",
      cats: {
        antibiotics: "Antibiotics",
        pain_cold: "Pain & Cold",
        mental_sleep: "Mood & Sleep",
        adhd: "ADHD",
        cardio: "Cardio",
        diabetes: "Diabetes",
        gi: "Stomach / GI",
        otc: "Allergy / OTC"
      },
      riskLabels: {
        danger: "🔴 Danger · Avoid",
        high: "🟠 High Risk",
        caution: "🟡 Caution"
      },
      careItems: [
        { phase: "30 min Before", text: "Eat protein + complex carbs (eggs, yogurt, whole grains) — never drink on an empty stomach." },
        { phase: "During", text: "Alternate every alcoholic drink with a full glass of water; avoid mixing with carbonated sugary mixers." },
        { phase: "During", text: "Double-check hidden alcohol in OTC cold meds, cough syrups, or herbal tinctures." },
        { phase: "After", text: "Rehydrate with electrolytes before sleep; avoid taking sedatives or sleep aids after drinking." },
        { phase: "Next Morning", text: "Choose warm, bland recovery food (oats, broth, eggs); delay strong coffee on an empty stomach." }
      ],
      dontHtml: "<strong>🚫 Never Do After Drinking:</strong> (1) Never take <strong>Acetaminophen/Tylenol</strong> or <strong>Ibuprofen</strong> for hangover headaches (liver/stomach injury); (2) Skip strong tea/ice water; (3) Never mix alcohol with sleep aids."
    }
  };

  const defaultState = {
    lang: "zh",
    theme: "dark",
    selectedMeds: [],
    activeCat: "all",
    selectedOnly: false,
    drinks: [{ id: "init-1", name: "Lager / 拉格啤酒", abv: 5.0, vol: 330 }],
    weight: 70,
    sex: "0.68",
    hours: 1.0,
    careChecks: {}
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...structuredClone(defaultState), ...JSON.parse(raw) } : structuredClone(defaultState);
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  const saveState = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

  function esc(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function t() { return I18N[state.lang] || I18N.zh; }

  function applyThemeAndLang() {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    const dict = t();
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) el.textContent = dict[k];
    });
    document.getElementById("disclaimerBox").textContent = dict.disclaimer;
    document.getElementById("medSearch").placeholder = dict.searchPh;
    document.getElementById("langToggleBtn").textContent = state.lang === "zh" ? "Switch to EN" : "切换中文";
    document.getElementById("themeToggleBtn").textContent =
      state.theme === "dark" ? (state.lang === "zh" ? "🌙 暗色" : "🌙 Dark") : (state.lang === "zh" ? "☀️ 浅色" : "☀️ Light");
    document.getElementById("dontBox").innerHTML = dict.dontHtml;
  }

  function renderScenarios() {
    const el = document.getElementById("scenarioChips");
    el.innerHTML = window.SCENARIO_PRESETS.map((s) => {
      const label = state.lang === "zh" ? s.label_zh : s.label_en;
      return `<button type="button" class="chip" data-scenario="${s.id}">${esc(label)}</button>`;
    }).join("");
  }

  function renderCategoryTabs() {
    const dict = t();
    const el = document.getElementById("categoryTabs");
    const keys = ["all", ...Object.keys(dict.cats)];
    el.innerHTML = keys
      .map((k) => {
        const label = k === "all" ? dict.allCat : dict.cats[k];
        return `<button type="button" class="cat-btn ${state.activeCat === k ? "active" : ""}" data-cat="${k}">${esc(label)}</button>`;
      })
      .join("");
  }

  function renderVerdict() {
    const el = document.getElementById("verdictPanel");
    const picked = window.MED_ALCOHOL_DB.filter((m) => state.selectedMeds.includes(m.id));
    const isZh = state.lang === "zh";

    if (!picked.length) {
      el.className = "verdict verdict-safe";
      el.innerHTML = isZh
        ? "<strong>🟢 绿灯 · 未勾选高危禁忌药</strong><br/>如确认近期无其他处方药/复方感冒药且身体状态良好，可结合右侧酒精计算器控制饮量。"
        : "<strong>🟢 Clear · No Interacting Meds Selected</strong><br/>If you haven't taken any other prescription or OTC cold meds, use the right-hand calculator to pace responsibly.";
      return;
    }

    const hasDanger = picked.some((m) => m.risk === "danger");
    const hasHigh = picked.some((m) => m.risk === "high");
    const names = picked.map((m) => (isZh ? m.name_zh.split("（")[0] : m.name_en.split(" (")[0])).join(isZh ? "、" : ", ");

    // Detect compound risks
    const cnsCount = picked.filter((m) => (m.flags || []).includes("cns")).length;
    const liverCount = picked.filter((m) => (m.flags || []).includes("liver")).length;
    const compoundNotes = [];
    if (cnsCount >= 2) {
      compoundNotes.push(isZh ? "⚠️ 叠加警示：同时勾选了多种中枢神经作用药物，与酒精联用极易导致过度镇静或断片！" : "⚠️ Compound Alert: Multiple CNS-active meds selected — severe sedation/blackout risk with alcohol.");
    }
    if (liverCount >= 2) {
      compoundNotes.push(isZh ? "⚠️ 肝脏叠加警示：同时勾选了多种经肝代谢/潜在肝损药物，饮酒会成倍加重肝脏负担！" : "⚠️ Liver Compound Alert: Multiple hepatically stressful meds selected.");
    }
    const extraHtml = compoundNotes.length ? `<div style="margin-top:6px"><strong>${compoundNotes.map(esc).join("<br/>")}</strong></div>` : "";

    if (hasDanger) {
      el.className = "verdict verdict-danger";
      el.innerHTML = isZh
        ? `<strong>🔴 红灯警报 · 今日严禁饮酒！</strong><br/>已勾选高危禁忌药：${esc(names)}。存在双硫仑反应、呼吸抑制、严重低血糖或急性肝损伤风险。${extraHtml}`
        : `<strong>🔴 RED LIGHT · DO NOT DRINK ALCOHOL</strong><br/>Selected high-danger med(s): ${esc(names)}. Risk of disulfiram reaction, respiratory suppression, severe hypoglycemia, or liver toxicity.${extraHtml}`;
    } else if (hasHigh) {
      el.className = "verdict verdict-high";
      el.innerHTML = isZh
        ? `<strong>🟠 橙灯警示 · 强烈建议今日不饮酒</strong><br/>已勾选：${esc(names)}。酒精会显著放大胃黏膜损伤、血压心率波动或情绪/镇静副作用。${extraHtml}`
        : `<strong>🟠 HIGH RISK · Strongly Avoid Alcohol Today</strong><br/>Selected: ${esc(names)}. Alcohol significantly amplifies GI bleeding, BP/heart-rate shifts, or CNS side effects.${extraHtml}`;
    } else {
      el.className = "verdict verdict-caution";
      el.innerHTML = isZh
        ? `<strong>🟡 黄灯提示 · 需谨慎评估并严格限量</strong><br/>已勾选：${esc(names)}。请留意下方具体机制与间隔建议，如肠胃或精力不佳建议改喝无醇饮品。${extraHtml}`
        : `<strong>🟡 CAUTION · Limit Strictly or Skip Alcohol</strong><br/>Selected: ${esc(names)}. Review individual notes below; choose alcohol-free drinks if unsure.${extraHtml}`;
    }
  }

  function renderMeds() {
    const dict = t();
    const isZh = state.lang === "zh";
    const q = document.getElementById("medSearch").value.trim().toLowerCase();

    const filtered = window.MED_ALCOHOL_DB.filter((m) => {
      if (state.selectedOnly && !state.selectedMeds.includes(m.id)) return false;
      if (state.activeCat !== "all" && m.category !== state.activeCat) return false;
      if (!q) return true;
      const hay = `${m.name_zh} ${m.name_en} ${m.aliases} ${m.mechanism_zh} ${m.mechanism_en}`.toLowerCase();
      return hay.includes(q);
    });

    document.getElementById("medCountText").textContent = isZh
      ? `显示 ${filtered.length} / ${window.MED_ALCOHOL_DB.length} 条 · 已勾选 ${state.selectedMeds.length} 项`
      : `Showing ${filtered.length} / ${window.MED_ALCOHOL_DB.length} · ${state.selectedMeds.length} selected`;

    const el = document.getElementById("medList");
    if (!filtered.length) {
      el.innerHTML = `<div class="muted small" style="padding:14px">${isZh ? "未找到匹配药物，请尝试输入通用名或英文名。" : "No matching medication found. Try a generic name or category."}</div>`;
    } else {
      el.innerHTML = filtered
        .map((m) => {
          const checked = state.selectedMeds.includes(m.id);
          const title = isZh ? m.name_zh : m.name_en;
          const catLbl = dict.cats[m.category] || m.category;
          const mech = isZh ? m.mechanism_zh : m.mechanism_en;
          const wait = isZh ? m.wait_zh : m.wait_en;
          const sym = isZh ? m.symptoms_zh : m.symptoms_en;
          return `
            <label class="med-item ${checked ? "selected" : ""}">
              <input type="checkbox" class="med-cb" data-id="${m.id}" ${checked ? "checked" : ""} />
              <div>
                <div class="med-head">
                  <strong>${esc(title)}</strong>
                  <span class="pill">${esc(catLbl)}</span>
                  <span class="risk-badge risk-${m.risk}">${esc(dict.riskLabels[m.risk])}</span>
                </div>
                <div class="med-detail"><strong>${isZh ? "机制：" : "Mechanism: "}</strong>${esc(mech)}</div>
                <div class="med-detail"><strong>${isZh ? "典型风险：" : "Symptoms: "}</strong>${esc(sym)}</div>
                <div class="med-detail"><strong>⏱️ ${isZh ? "间隔建议：" : "Waiting window: "}</strong>${esc(wait)} <span class="pill">${esc(m.source)}</span></div>
              </div>
            </label>`;
        })
        .join("");
    }
    renderVerdict();
  }

  function renderDrinkPresets() {
    const isZh = state.lang === "zh";
    document.getElementById("drinkPresetBar").innerHTML = window.DRINK_PRESETS.map(
      (d) => `<button type="button" class="chip" data-drink-preset="${d.id}">+ ${esc(isZh ? d.name_zh : d.name_en)}</button>`
    ).join("");
  }

  function renderSessionDrinks() {
    const isZh = state.lang === "zh";
    const el = document.getElementById("sessionDrinks");
    if (!state.drinks.length) {
      el.innerHTML = `<span class="muted small">${isZh ? "当前尚未添加酒杯（点击上方快捷项添加）" : "No drinks added yet."}</span>`;
    } else {
      el.innerHTML = state.drinks
        .map(
          (d) => `<span class="drink-tag">${esc(d.name)} (${d.vol}ml · ${d.abv}%) <button type="button" data-del-drink="${esc(d.id)}" aria-label="remove">✕</button></span>`
        )
        .join("");
    }
    renderBac();
  }

  function renderBac() {
    const isZh = state.lang === "zh";
    const weight = Math.max(35, Number(state.weight) || 70);
    const r = Number(state.sex) || 0.68;
    const hours = Math.max(0, Number(state.hours) || 0);

    const totalGrams = state.drinks.reduce((acc, d) => acc + d.vol * (d.abv / 100) * 0.789, 0);
    // Widmark estimate adjusted for elapsed drinking duration (approx 15 mg/100ml per hour elimination)
    const rawBacMg = (totalGrams / (weight * r)) * 100;
    const estBacMg = Math.max(0, rawBacMg - hours * 15);
    const bacPct = estBacMg / 1000;
    const clearHours = totalGrams > 0 ? Math.max(0, totalGrams / 8 - hours * 0.85) : 0;
    const whoUnits = totalGrams / 10;

    // Reference bar against 15g (CN Dietary Guideline adult daily cap) & 45g high-load marker
    const pctFill = Math.min(100, (totalGrams / 50) * 100);
    let tone = isZh
      ? "🟢 温和摄入区间：配合温水与食物对身体负担较小。"
      : "🟢 Low-to-moderate intake: pace with water and food.";
    if (totalGrams > 15 && totalGrams <= 35) {
      tone = isZh
        ? "🟡 已超过中国居民膳食指南单日建议上限（15g 纯酒精），建议放慢节奏并补水。"
        : "🟡 Exceeds low-risk daily threshold (~15g pure alcohol). Slow down and hydrate.";
    } else if (totalGrams > 35) {
      tone = isZh
        ? "🔴 酒精负荷偏高：显著增加次日肠胃不适、睡眠碎片化与心率偏高风险，建议到此为止。"
        : "🔴 High alcohol load: strong risk of poor sleep, GI irritation, and next-day hangover. Consider stopping here.";
    }

    let driveRef = "";
    if (estBacMg >= 80) {
      driveRef = isZh ? "⚠️ 估算浓度已达醉酒驾驶参考线（≥80 mg/100ml），严禁驾车！" : "⚠️ Estimated BAC ≥ 0.08% (legal DUI limit in many regions). Never drive!";
    } else if (estBacMg >= 20) {
      driveRef = isZh ? "⚠️ 估算浓度已达饮酒驾驶参考线（≥20 mg/100ml），严禁驾车！" : "⚠️ Estimated BAC ≥ 0.02% — impaired driving threshold. Do not drive!";
    } else if (totalGrams > 0) {
      driveRef = isZh ? "ℹ️ 只要饮酒均不建议驾车，实际血醇受空腹与个体酶活性影响极大。" : "ℹ️ Never rely on calculators to judge fitness to drive.";
    }

    document.getElementById("bacPanel").innerHTML = `
      <div class="metrics">
        <div class="metric">
          <strong>${totalGrams.toFixed(1)} g</strong>
          <span class="muted small">${isZh ? "纯酒精总量" : "Pure Alcohol"}</span>
        </div>
        <div class="metric">
          <strong>~${estBacMg.toFixed(0)} <small style="font-size:11px">mg/100ml</small></strong>
          <span class="muted small">${isZh ? `估算 BAC (${bacPct.toFixed(3)}%)` : `Est. BAC (${bacPct.toFixed(3)}%)`}</span>
        </div>
        <div class="metric">
          <strong>~${clearHours.toFixed(1)} h</strong>
          <span class="muted small">${isZh ? "保守代谢剩余" : "Est. Clear Time"}</span>
        </div>
      </div>
      <div class="small muted">${isZh ? `约合 WHO 标准饮酒单位：${whoUnits.toFixed(1)} 单位（10g/单位）` : `WHO Standard Units (10g): ${whoUnits.toFixed(1)}`}</div>
      <div class="meter-bar"><div class="meter-fill" style="width:${pctFill}%"></div></div>
      <div>${tone}</div>
      ${driveRef ? `<div class="small muted" style="margin-top:5px">${driveRef}</div>` : ""}
    `;
  }

  function renderCareList() {
    const dict = t();
    document.getElementById("careList").innerHTML = dict.careItems
      .map((item, idx) => {
        const checked = !!state.careChecks[idx];
        return `
          <li>
            <input type="checkbox" class="care-cb" data-idx="${idx}" ${checked ? "checked" : ""} />
            <div><strong>[${esc(item.phase)}]</strong> ${esc(item.text)}</div>
          </li>`;
      })
      .join("");
  }

  // === Event Listeners ===
  document.getElementById("langToggleBtn").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    saveState();
    renderAll();
  });

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyThemeAndLang();
  });

  document.getElementById("scenarioChips").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-scenario]");
    if (!btn) return;
    const sc = window.SCENARIO_PRESETS.find((s) => s.id === btn.dataset.scenario);
    if (!sc) return;
    state.selectedMeds = [...sc.meds];
    state.activeCat = "all";
    saveState();
    renderCategoryTabs();
    renderMeds();
  });

  document.getElementById("categoryTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.activeCat = btn.dataset.cat;
    saveState();
    renderCategoryTabs();
    renderMeds();
  });

  document.getElementById("medSearch").addEventListener("input", renderMeds);

  document.getElementById("selectedOnlyToggle").addEventListener("change", (e) => {
    state.selectedOnly = e.target.checked;
    saveState();
    renderMeds();
  });

  document.getElementById("medList").addEventListener("change", (e) => {
    if (!e.target.classList.contains("med-cb")) return;
    const id = e.target.dataset.id;
    if (e.target.checked) {
      if (!state.selectedMeds.includes(id)) state.selectedMeds.push(id);
    } else {
      state.selectedMeds = state.selectedMeds.filter((x) => x !== id);
    }
    saveState();
    renderMeds();
  });

  document.getElementById("clearMedsBtn").addEventListener("click", () => {
    state.selectedMeds = [];
    saveState();
    renderMeds();
  });

  document.getElementById("drinkPresetBar").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-drink-preset]");
    if (!btn) return;
    const p = window.DRINK_PRESETS.find((d) => d.id === btn.dataset.drinkPreset);
    if (!p) return;
    state.drinks.push({
      id: "d-" + Date.now() + Math.random().toString(16).slice(2, 5),
      name: state.lang === "zh" ? p.name_zh.split(" (")[0] : p.name_en.split(" (")[0],
      abv: p.abv,
      vol: p.vol
    });
    saveState();
    renderSessionDrinks();
  });

  document.getElementById("customDrinkForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const abv = Math.max(0.5, Number(document.getElementById("customDrinkAbv").value) || 5);
    const vol = Math.max(10, Number(document.getElementById("customDrinkVol").value) || 330);
    const name = document.getElementById("customDrinkName").value.trim() || (state.lang === "zh" ? "自定义饮品" : "Custom Drink");
    state.drinks.push({ id: "d-" + Date.now(), name, abv, vol });
    document.getElementById("customDrinkName").value = "";
    saveState();
    renderSessionDrinks();
  });

  document.getElementById("sessionDrinks").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-del-drink]");
    if (!btn) return;
    state.drinks = state.drinks.filter((d) => d.id !== btn.dataset.delDrink);
    saveState();
    renderSessionDrinks();
  });

  document.getElementById("clearDrinksBtn").addEventListener("click", () => {
    state.drinks = [];
    saveState();
    renderSessionDrinks();
  });

  ["bodyWeight", "bodySex", "drinkHours"].forEach((id) => {
    document.getElementById(id).addEventListener("input", () => {
      state.weight = Number(document.getElementById("bodyWeight").value) || 70;
      state.sex = document.getElementById("bodySex").value;
      state.hours = Number(document.getElementById("drinkHours").value) || 0;
      saveState();
      renderBac();
    });
  });

  document.getElementById("careList").addEventListener("change", (e) => {
    if (!e.target.classList.contains("care-cb")) return;
    state.careChecks[e.target.dataset.idx] = e.target.checked;
    saveState();
  });

  document.getElementById("resetCareBtn").addEventListener("click", () => {
    state.careChecks = {};
    saveState();
    renderCareList();
  });

  function renderAll() {
    applyThemeAndLang();
    document.getElementById("selectedOnlyToggle").checked = state.selectedOnly;
    document.getElementById("bodyWeight").value = state.weight;
    document.getElementById("bodySex").value = state.sex;
    document.getElementById("drinkHours").value = state.hours;
    renderScenarios();
    renderCategoryTabs();
    renderMeds();
    renderDrinkPresets();
    renderSessionDrinks();
    renderCareList();
  }

  renderAll();
})();
