# Kosova (2026) — E-Learning Accessibility, Psychological Field & Affordances (English Translation)

English translation, structured datasets, and searchable GitHub Pages web edition of **Yekaterina A. Kosova's** Russian-language paper and accompanying WCAG 2.2 affordance assets, published with full attribution under **CC BY 4.0**.

## Original Source & Attribution

- **Paper:** Kosova, Y. A. (2026). *Analysis of Digital Accessibility in E-Learning Using the Concepts of Psychological Field and Affordances* (*Анализ цифровой доступности электронного обучения с использованием концепций психологического поля и аффордансов*). *Open Education* (*Открытое образование*), Vol. 30, No. 4, pp. 52–69.  
  DOI: [10.21686/1818-4243-2026-5-52-69](http://dx.doi.org/10.21686/1818-4243-2026-5-52-69)
- **Dataset:** Kosova, Y. (2026). *WCAG 2.2 E-Learning Affordance Dataset: Classification and Psychological Field Structures*. Figshare.  
  DOI: [10.6084/m9.figshare.32745591](https://doi.org/10.6084/m9.figshare.32745591)
- **Author:** Yekaterina A. Kosova, Institute of Physics and Technology, V.I. Vernadsky Crimean Federal University, Simferopol, Russia.
- **License:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE).

## Repository Structure

```text
kosova-elearning-affordances/
├── README.md                              # Project overview, attribution, and usage
├── LICENSE                                # CC BY 4.0 license text & attribution
├── CITATION.cff                           # Machine-readable citation metadata
├── docs/
│   └── index.html                         # Searchable, navigable GitHub Pages site
├── source/
│   ├── paper-en.md                        # Full English translation of the paper
│   ├── appendix-a-en.md                   # Appendix A: 38 affordance groups table
│   └── appendix-b-en.md                   # Appendix B: 38-item assessment checklist
├── data/
│   ├── affordances-en.csv                 # Sheet 1: 4 principles, 13 guidelines, 95 affordances
│   ├── psychological-field-en.csv         # Sheet 2: 38 groups & Lewin field structures
│   └── dataset-en.json                    # Combined structured JSON dataset
└── originals/
    ├── 1331-3418-1-PB.pdf                 # Original Russian paper (Open Education, 2026)
    ├── Affordances_Psychological Field_WCAG 2.2.xlsx  # Original 2-sheet Excel dataset
    ├── Appendix A.docx                    # Original Russian Appendix A
    └── Appendix B.docx                    # Original Russian Appendix B
```

## GitHub Pages Web Edition

The static, zero-dependency web application in `docs/index.html` provides:
- **Global full-text search** across the translated paper, all 95 WCAG 2.2 affordance mappings, all 38 psychological field groups, and the 38-item checklist.
- **Navigable paper reader** with sticky section navigation and accessible English SVG diagrams (Figures 1–3).
- **Interactive Dataset Explorer** with filters by WCAG 2.2 principle, conformance level (`A` / `AA` / `AAA`), defective affordance class (`Hidden`, `False`, `Unsuccessful`, `Phantom`), and proxy affordance class.
- **Psychological Field & Appendix A Explorer** comparing learner field dynamics (`P→B(O)→?G` vs. `P→A/C/S/V, O→G`).
- **Interactive Appendix B Checklist** with live scoring by affordance class and printable/exportable HTML report generation.

To serve via GitHub Pages, enable **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/docs`**.

## License & Changes Made

The original Russian paper is published under **CC BY 4.0**. Changes made in this repository consist of translating the Russian text, tables, and diagrams into English, exporting the Excel workbook into UTF-8 CSV and JSON formats, and building a static HTML/CSS/JS web interface for search and navigation. Original Russian files are preserved unmodified in `originals/`.
