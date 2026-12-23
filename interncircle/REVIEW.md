# Notes for mentor review

Prepared for Hassan Khan with ChatGPT assistance for design, code, writing and testing.

## 01 · [Developer profile](01-profile/)

On phones, the work list sits directly below the introduction. One tap jumps to all three projects, so the main action stays visible without opening a menu.

## 02 · [Daylist](02-tasks/)

Daylist stores a JSON array of task text and completion flags in localStorage after each change. On reload it validates the array and redraws the list. Try Enter, Done, then reload.

## 03 · [Folio Press](03-pricing/)

Yearly billing charges for ten months. The Studio plan changes from ₹599 per month to ₹5,990 per year. Both screenshots are in the README.

## 04 · [Skyline](04-weather/)

Skyline checks city names, empty search results, HTTP errors and incomplete forecasts. A new search cancels the old request, and a 14-second timeout lets the visitor retry.

## 05 · [Form Press](05-shop/)

Art prints make it easy to compare distinct designs side by side. The cart multiplies each unit price by its quantity, then sums those lines in rupees. Checkout is a preview.

## 06 · [Field Notes](06-journal/)

Field Notes uses a featured story and four linked articles. CSS illustrations and system fonts reduce downloads. Local mobile Lighthouse scored 100 in all four categories. Screenshot in README.

## 07 · [Join the club](07-signup/)

Visible labels, field-specific descriptions and live error messages work together. On submit, focus moves to the first invalid field. The demo stores no passwords.

## 08 · [Orbit](08-gallery/)

Orbit uses six credited NASA images, responsive WebP files and lazy loading. Filter by subject and use the arrow keys and Escape in the viewer. Local mobile Lighthouse performance was 92. Screenshot in README.

## 09 · [Pocketbook](09-budget/)

Pocketbook stores integer paise and recalculates the category totals and balance after edits. The screenshot in the README shows ten sample entries, ₹8,500 income, ₹5,525 spent and ₹2,975 left.

## 10 · [Mend Studio](10-studio/)

Mend Studio is a five-page fictional bike workshop. The skip link, keyboard flow, labels and narrow layouts were checked. AUDIT.md and the Lighthouse screenshot are included.

## 11 · [Watchlist](11-shows/)

Watchlist waits 360 ms after typing, aborts the previous search and checks a request number before rendering. A slow response cannot overwrite the latest query. Favourites persist in localStorage.

## 12 · [Selected work](12-portfolio/)

The portfolio includes three case studies, an About page and a custom error page for unknown project routes. Local mobile Lighthouse scored 100 in all four categories. The README includes the reflection and audit.
