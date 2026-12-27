# CSCA Prep Hub

A lightweight, bilingual (EN / 中文) web application for practicing the **China Scholastic Competency Assessment (CSCA)**, hosted on GitHub Pages.

🔗 **Live Site:** https://taysirjawadi2018-ux.github.io/csca_prep_web/

## Features

- **Real Exams Section** — Practice full 48-question past Physics exams with instant explanations:
  - CSCA Physics Exam — January 2026 (`physics_jan_2026.js`)
  - CSCA Physics Exam — March 2026 (`physcs_march_2026.js`)
  - CSCA Physics Exam — April 25, 2026 (`physics_25_04_2026.js`)
  - CSCA Physics Exam — December 21, 2025 (`physics_dec_2025.js`)
- **Diagram & Option Image Support** — Questions and individual answer choices render cropped diagrams directly from the `images/` folder (`image` and `optionImages` properties).
- **Timed Mock Tests & Formula Guide** — Built-in practice hub, timed mock mode, results tracking via browser `localStorage`, and a quick formula reference modal.
- **Responsive & Bilingual UI** — Mobile-friendly navigation, dark/light theme toggle, and EN / 中文 language switch.
- **Visitor Counter** — Public hit-counter badge in the header via `visitor-badge.laobi.icu`.

## Project Structure

```text
csca_prep_web/
├── index.html                 # Main app layout, styles, and logic (Tailwind CSS + JS)
├── physics_jan_2026.js        # January 2026 Physics real exam (48 questions)
├── physcs_march_2026.js       # March 2026 Physics real exam (48 questions)
├── physics_25_04_2026.js      # April 25, 2026 Physics real exam (48 questions)
├── physics_dec_2025.js        # december 21  , 2025 physics real exam (48 questions)
└── images/                    # Cropped question diagrams and option images