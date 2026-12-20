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
├── docs/                                  # GitHub Pages site (Jekyll + Just the Docs theme)
│   ├── _config.yml                        # Site settings and theme
│   ├── index.md                           # Home page
│   ├── papers/                            # Generated from source/ by scripts/build_site.py
│   ├── tools/                             # Dataset explorer, field groups, checklist
│   └── assets/                            # Figures, tool script, copy of the JSON dataset
├── scripts/
│   └── build_site.py                      # Copies source/ and data/ into docs/
├── source/
│   ├── paper-en.md                        # Full English translation of the paper
│   ├── appendix-a-en.md                   # Appendix A: 38 affordance groups table
│   ├── appendix-b-en.md                   # Appendix B: 38-item assessment checklist
│   ├── kosova-galustyan-2025-integral-model-en.md        # Kosova & Galustyan (2025), CC BY 4.0
│   ├── kosova-2023-case-method-en.md                     # Kosova (2023), CC BY 4.0
│   └── kosova-redkokosh-2022-competences-methodology-en.md  # Kosova & Redkokosh (2022), CC BY-NC 4.0
├── data/
│   ├── affordances-en.csv                 # Sheet 1: 4 principles, 13 guidelines, 95 affordances
│   ├── psychological-field-en.csv         # Sheet 2: 38 groups & Lewin field structures
│   ├── dataset-en.json                    # Combined structured JSON dataset
│   └── remediation-steps-en.json          # Site addition: numbered steps per checklist item, from W3C guidance
└── originals/
    ├── 1331-3418-1-PB.pdf                 # Original Russian paper (Open Education, 2026)
    ├── Affordances_Psychological Field_WCAG 2.2.xlsx  # Original 2-sheet Excel dataset
    ├── Appendix A.docx                    # Original Russian Appendix A
    └── Appendix B.docx                    # Original Russian Appendix B
```

## GitHub Pages Web Edition

The site in `docs/` uses [Jekyll](https://jekyllrb.com/) with the [Just the Docs](https://just-the-docs.com/) theme, which GitHub Pages builds by itself. It provides:
- **Every translation as a readable page**, with a menu and full-text search that work on phones.
- **WCAG 2.2 dataset explorer** with filters by level and by actual, defective and proxy affordance class.
- **Psychological field groups** (Appendix A) with the learner's field before and after remediation.
- **Interactive Appendix B checklist** with live counts and a downloadable HTML report.

To publish, keep **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/docs`**.

To update the site after editing a file in `source/` or `data/dataset-en.json`, run `python3 scripts/build_site.py` and commit the changes in `docs/`. To preview locally, run `bundle install && bundle exec jekyll serve` inside `docs/`.

## Remediation Steps (Site Addition)

`data/remediation-steps-en.json` holds numbered remediation steps for each of the 38 checklist items, used by the site's accessibility report tool. They are **not** part of Kosova (2026) or its dataset. The paper's original tool showed numbered steps (Figure 4), but its lookup table was not published, so these were written for this web edition from W3C's [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/). The author's own recommendation for each item is the proxy affordance in `data/dataset-en.json`.

## Additional Translations

| Translation | Original | Licence |
|:--|:--|:--|
| `source/kosova-galustyan-2025-integral-model-en.md` | Kosova, Ye. A., & Galustyan, O. V. (2025). *Tomsk State University Journal*, 510, 169–182. [10.17223/15617793/510/18](https://doi.org/10.17223/15617793/510/18) | CC BY 4.0 |
| `source/kosova-2023-case-method-en.md` | Kosova, Ye. A. (2023). *Informatics and Education*, 38(1), 33–44. [10.32517/0234-0453-2023-38-1-33-44](https://doi.org/10.32517/0234-0453-2023-38-1-33-44) | CC BY 4.0 |
| `source/kosova-redkokosh-2022-competences-methodology-en.md` | Kosova, Y. A., & Redkokosh, K. I. (2022). *RUDN Journal of Psychology and Pedagogics*, 19(3), 488–509. [10.22363/2313-1683-2022-19-3-488-509](https://doi.org/10.22363/2313-1683-2022-19-3-488-509) | **CC BY-NC 4.0** (non-commercial use only) |

## License & Changes Made

The original Russian paper is published under **CC BY 4.0**. Changes made in this repository consist of translating the Russian text, tables, and diagrams into English, exporting the Excel workbook into UTF-8 CSV and JSON formats, and building a static HTML/CSS/JS web interface for search and navigation. Original Russian files are preserved unmodified in `originals/`.
