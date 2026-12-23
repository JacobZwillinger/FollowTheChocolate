# Follow the Chocolate

30 years of Washington, DC's budget in plain English: where each $100 went, how that shifted, and what it costs per resident.

It is a static site with no build tools. Open `index.html`, or serve the folder from any static host.

## Updating the numbers

1. Add a row to the files in `data/`. Each row names the report and exhibit it came from. Amounts are in thousands of dollars.
2. Add the new year to `years` in `scripts/build.py`.
3. Run `python3 scripts/build.py`. It adds up every year, compares the result with the total printed in the city's report, and stops if they differ. Then it writes `data.js`.
4. Some sentences in `index.html` quote figures directly (the headline, the $7.5 billion section and the questions). Update those by hand.

## Things to know

- Fiscal years 1995 to 2001 cover the General Fund. From 2002 (GASB Statement 34) the figures cover all governmental funds. Comparisons across that line are partly bookkeeping.
- Capital outlay is recorded in the data but left out of the category comparisons.
- Totals like these can show drift. They cannot show fraud, which takes payment-level data.
