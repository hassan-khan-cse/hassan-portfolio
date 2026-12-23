# Test record

27 checks passed in a JavaScript test harness with simulated document elements, browser storage and HTTP responses. This test run covers application logic only. No claim is made about live service uptime, layout on a real device or the outcome of a Lighthouse run.

1. Task add+trim
2. Task complete and restore
3. Filter completed
4. Delete and persist
5. Empty blocked
6. Annual prices
7. Monthly restore
8. Weather invalid city
9. Five forecast tiles
10. Weather API error
11. Empty cart
12. Cart total
13. Checkout
14. Cart last removal
15. Four required errors
16. Password mismatch
17. Form pass
18. Six images
19. Filter Mars
20. Lightbox wrap
21. Budget sample
22. Edit paise
23. Reload and delete
24. Local note
25. Saved show
26. Toggle favourite
27. Out of order results

## Chromium checks on 23 December 2026

- All 12 project flows ran in headless Chromium. The checks included storage across reloads, plan previews, cart arithmetic, form errors and focus, keyboard gallery navigation, paise rounding and the portfolio's custom route recovery.
- All 29 HTML documents fit at 320, 390, 768 and 1366 CSS pixels. An axe-core 4.10.3 scan of the initial pages reported zero violations after the Projects heading fix. No physical phone or screen-reader test was conducted.
- Open-Meteo geocoding and forecast data for Delhi and TVmaze results and detail data for Dark were retrieved separately and replayed in the browser tests. The tests simulated an HTTP 503 and a missing city. The TV demo also handled unavailable poster images. Live API availability depends on the network.
- Mobile Lighthouse reports for [Field Notes](06-journal/), [Orbit](08-gallery/), [Mend Studio](10-studio/) and [Selected work](12-portfolio/) were captured on localhost. The scores refer to those runs.
