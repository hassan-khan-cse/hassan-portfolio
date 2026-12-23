# Mend Studio · accessibility and performance

Five pages were checked in Chromium. The home, services, about, gallery and contact pages each passed the following checks.

| Issue | Implementation | Result |
| --- | --- | --- |
| Repeated navigation | The first Tab reaches a skip link. | Enter moved focus to main on all five pages. |
| Layout at small widths | Navigation wraps and columns stack. | No horizontal overflow at 320, 390, 768 or 1366 CSS pixels. |
| Keyboard form operation | Visible labels and a status region for previews. | Tab and Enter produced a repair note without sending data. |
| Automated accessibility | axe-core 4.10.3 checked each initial page. | No violations reported. |

## Mobile Lighthouse results

Measured on 23 December 2026 using Lighthouse 13.9.1 on the local homepage in Chromium with simulated mobile throttling. Hosted results can vary.

| Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- |
| 100 | 100 | 100 | 100 |

![Lighthouse report for Mend Studio](lighthouse.png)

Automated checks cannot establish WCAG conformance. A manual screen-reader review remains useful.
