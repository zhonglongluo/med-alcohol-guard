<div align="center">

# 🚦 Med × Alcohol Guard

**Can I drink on this medication?**

An **offline, zero-dependency, bilingual (EN/中文)** medication–alcohol interaction traffic-light checker, multi-drink BAC & clearance estimator, and pre/post-drinking stomach recovery guide.

[简体中文](./README_CN.md) · [Live Demo](https://zhonglongluo.github.io/med-alcohol-guard/) · [Features](#-features) · [Quick Start](#-quick-start) · [Contributing](./CONTRIBUTING.md)

![Zero Dependencies](https://img.shields.io/badge/dependencies-0-7db4a6?style=flat-square)
![Medications](https://img.shields.io/badge/medications-26%20classes-e69f44?style=flat-square)
![Bilingual](https://img.shields.io/badge/i18n-EN%20%2F%20%E4%B8%AD%E6%96%87-5c9a8b?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

<br/>

<img src="./assets/preview.svg" alt="Med Alcohol Guard Preview" width="900" />

</div>

---

## 💡 Why This Project?

People taking everyday medications — **antibiotics (cephalosporins, metronidazole), cold & flu pills (acetaminophen/Tylenol), painkillers (ibuprofen), sleep aids, SSRIs, ADHD meds, blood pressure or diabetes meds** — often wonder right before a dinner or party: *"Is it actually safe to have a drink?"*

Commercial interaction checkers are buried behind ads, logins, or paywalls. **Med × Alcohol Guard** puts a clean, instant, **100% offline** traffic-light reference in your browser with zero tracking.

---

## ✨ Features

1. **🚦 26-Class Medication × Alcohol Traffic-Light Database (8 Categories)**
   - Covers **Antibiotics, Pain/Cold Meds, Mood & Sleep Aids, ADHD Meds, Cardiovascular/Blood Thinners, Diabetes Meds, Stomach/GI Meds, and Allergy/Hidden-Alcohol OTCs**.
   - Supports **multi-medication selection** with automatic **compound-risk warnings** (e.g., stacked CNS depressants or hepatotoxic drugs).
   - Instant bilingual search by generic or brand name + **one-click common scenario buttons** (Cold meds + Ibuprofen, Dental antibiotics, Sleep/Mood meds, etc.).
2. **🥃 Multi-Drink Cumulative BAC & Clearance Estimator**
   - Stack multiple drinks in one session (beer, craft IPA, wine, whisky, baijiu, soju, or custom ABV/ml).
   - Computes total pure alcohol (g), WHO standard drink units, estimated peak BAC (`mg/100ml` & `%`), and conservative clearance hours.
3. **🥣 Pre / Post-Drinking Stomach & Recovery Checklist**
   - Interactive 5-step gut-protection checklist + explicit **"Never Do" hangover safety alerts** (no acetaminophen/ibuprofen for hangover headaches, no alcohol + sleep aids).
4. **🌐 Bilingual (EN / 中文), Dark/Light Theme, 100% Local-First**
   - Zero npm packages, zero backend, works offline via `index.html` or installable as a PWA.

---

## 🚀 Quick Start

```bash
git clone https://github.com/zhonglongluo/med-alcohol-guard.git
cd med-alcohol-guard
open index.html   # or double-click index.html on Windows/Linux
```

Or try the hosted static version directly: **https://zhonglongluo.github.io/med-alcohol-guard/**

---

## ⚠️ Medical Disclaimer

All interaction data and BAC formulas in this project are provided strictly for **educational and personal self-awareness purposes**. They do **not** constitute medical advice, diagnosis, or prescription guidance. Individual liver/kidney metabolism varies significantly. Always consult a licensed physician or pharmacist regarding your medications, and **never** use any BAC calculator to decide whether you are safe to drive.

---

## 🤝 Contributing

We welcome PRs adding new medication classes to `data/medications.js` with authoritative clinical references (FDA, NHS, NIAAA, NMPA, or peer-reviewed pharmacology sources). See [CONTRIBUTING.md](./CONTRIBUTING.md).

## 🔗 More Local-First Tools
- ⚡ **[Spoon Planner](https://github.com/zhonglongluo/spoon-planner)** — Offline energy-budget task manager for low-energy days & ADHD brains.

## 📄 License
[MIT](./LICENSE)
