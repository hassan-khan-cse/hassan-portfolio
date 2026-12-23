# Selected work · accessibility and performance

The portfolio contains Home, Projects, About, three case studies and a custom error page. An initial axe-core scan identified a heading jump from h1 to h3 on Projects. Using h2 for each case study fixed it. A repeat scan found no violations. The layout fit 320, 390, 768 and 1366 CSS pixels. The three routes and the recovery link on the custom error page were exercised in Chromium.

## Mobile Lighthouse results

Measured on 23 December 2026 using Lighthouse 13.9.1 on the local homepage in Chromium with simulated mobile throttling. Hosted results can vary.

| Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- |
| 100 | 100 | 100 | 100 |

![Lighthouse report for Selected work](lighthouse.png)

Automated checks cannot establish WCAG conformance. A manual screen-reader review remains useful.
