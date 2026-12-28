# CSCA Prep Hub

A lightweight, bilingual (EN / 中文) web application for practicing the **China Scholastic Competency Assessment (CSCA)**, hosted on GitHub Pages.

🔗 **Live Site:** https://taysirjawadi2018-ux.github.io/csca_prep_web/

## Features

- **Real Exams Section (Subject Categories)** — Exams are automatically grouped by subject (Physics, Mathematics, Chemistry, etc.) and include full 48-question past Physics papers:
  - CSCA Physics Exam — December 21, 2025 (`physics_dec_2025.js`)
  - CSCA Physics Exam — January 2026 (`physics_jan_2026.js`)
  - CSCA Physics Exam — March 2026 (`physcs_march_2026.js`)
  - CSCA Physics Exam — April 25, 2026 (`physics_25_04_2026.js`)
  - CSCA Physics Exam — November 2026 (`physics_nov_2026.js`)
- **CBT Exam-Room Interface** — Practice in a realistic single-question layout featuring:
  - A left-hand **question navigation grid** to jump between questions (saved questions turn green)
  - A **2×2 option grid** (A/C, B/D) with **Save & Next** flow
  - A **Submit** button that calculates your final score and displays a **post-submit review** with explanations for every incorrect or unanswered question
- **Diagram & Option Image Support** — Questions and individual answer choices render cropped diagrams directly from the `images/` folder (`image` and `optionImages` properties).
- **Timed Mock Tests & Formula Guide** — Built-in practice hub, timed mock mode, results tracking via browser `localStorage`, and a quick formula reference modal.
- **Responsive & Bilingual UI** — Mobile-friendly navigation (including Real Exams), dark/light theme toggle, and EN / 中文 language switch.
- **Visitor Counter** — Public hit-counter badge in the header via `visitor-badge.laobi.icu`.

## Project Structure

```text
csca_prep_web/
├── index.html                 # Main app layout, styles, and logic (Tailwind CSS + JS)
├── physics_dec_2025.js        # December 21, 2025 Physics real exam (48 questions)
├── physics_jan_2026.js        # January 2026 Physics real exam (48 questions)
├── physcs_march_2026.js       # March 2026 Physics real exam (48 questions)
├── physics_25_04_2026.js      # April 25, 2026 Physics real exam (48 questions)
├── physics_nov_2026.js        # November 2026 Physics real exam (48 questions)
└── images/                    # Cropped question diagrams and option images