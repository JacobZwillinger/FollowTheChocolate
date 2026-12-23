# Follow the Chocolate

30 years of Washington, DC's budget in plain English: where each $100 went, how that shifted, and what it costs per resident.

The hero is a zoomable treemap of 2025 spending: category, agency, program, activity. Below it are the 30-year comparisons.

It is a static site with no build tools. The only library is `d3-hierarchy`, loaded from a CDN. Open `index.html`, or serve the folder from any static host.

## Updating the numbers

1. Add a row to the files in `data/`. Each row names the report and exhibit it came from. Amounts are in thousands of dollars.
2. Add the new year to `years` in `scripts/build.py`.
3. Run `python3 scripts/build.py`. It adds up every year, compares the result with the total printed in the city's report, and stops if they differ. Then it writes `data.js`.
4. Some sentences in `index.html` quote figures directly (the headline, the $7.5 billion section and the questions). Update those by hand.

## The zoomable chart

- `scripts/extract_chapters.py` downloads the city's budget chapters and audited report, reads their tables, and writes `data/agencies_2025.csv` and `data/activities.csv`. Needs `curl` and `pdftotext`. You only need it for a new year.
- `scripts/extract_tables.py` reads the “Tables” PDF beside each chapter and writes `data/teams.csv` (spending and staff by office) and `data/costs.csv` (spending by type of cost). These feed the “Split it by” buttons. Agencies whose tables don't add up are left out and printed.
- `data/words.json` holds the plain-English names, descriptions and questions. `data/notes.json` holds the facts shown beside the chart, cautions about agencies whose codes changed, and name fixes. Edit these by hand.
- `python3 scripts/build_tree.py` checks that activities add up to programs, programs to agencies, and agencies to the audited $17,652,203 thousand. It stops if they don't. Then it writes `tree.js`.
- `explore.js` draws the chart. Every piece has a link, such as `#ht0` or `#human`.

## Other cities

`cities/` has a page for each of the 20 biggest US cities. `scripts/extract_census.py` gets the Census figures used to compare them, `scripts/cities/` has one script and the file format for each city's own budget, and `python3 scripts/build_cities.py` checks everything and writes the pages.

## Things to know

- The chart uses the city's budget accounting ($17.7 billion). The 30-year comparisons use governmental-fund accounting ($19.6 billion). Don't mix the two.
- The Department of Housing and Community Development's chapter is $3.4 million above its audited figure. The chart keeps the audited total and says so.
- DC Public Schools has no activity table in its chapter, so it is split by type of cost or by school.
- Teams and programs are two separate cuts of the same total. The city doesn't publish how they overlap, so the chart never combines them.
- The Office of the Chief Financial Officer's tables PDF is a scan, and the Public Employee Relations Board's page links another agency's file, so neither has team or cost splits.
- Programs get recoded often. Compare years at the agency level only.

- Fiscal years 1995 to 2001 cover the General Fund. From 2002 (GASB Statement 34) the figures cover all governmental funds. Comparisons across that line are partly bookkeeping.
- Capital outlay is recorded in the data but left out of the category comparisons.
- Totals like these can show drift. They cannot show fraud, which takes payment-level data.
