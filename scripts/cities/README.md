# City files

Each city has two files:

- `scripts/cities/<slug>.py` downloads the city's own budget data and writes the JSON. It must run from a clean start with only the Python standard library, `curl` and `pdftotext`. It takes a work folder as its first argument.
- `data/cities/<slug>.json` is what it writes.

`python3 scripts/build_cities.py --check <slug>` checks the JSON and writes the page.

## Which numbers

Use the city's own published budget. Pick the newest fiscal year with a complete adopted budget or complete actual spending, by department and at least one level below (program, division or fund). Prefer the city's open data over a PDF. Include every fund in the city's "all funds" or "total budget" figure, so the total equals a number the city prints. Take out transfers between the city's own funds when the city publishes a net total, and say so in `notes`.

`total` must equal the total the city publishes. Never add a filler piece to make the sum work. If the source itself has a gap, name it for what it is (for example "Transfers between funds") and explain it in `notes`.

## Format (amounts are whole thousands of dollars)

```
{"slug": "houston", "fiscal_year": 2026, "basis": "adopted" or "actual", "total": 7012345,
 "headline": "At most 95 characters. About the whole city, plain and specific, inviting people to break the bar open.",
 "intro": "optional, 1 or 2 sentences",
 "source_line": "Source: City of Houston, Fiscal Year 2026 Adopted Budget, all funds.",
 "years": [2024, 2025, 2026], "plan": [2025, 2026], "year_note": "optional, what the bars mean",
 "tree": [{"i": "safety", "k": [
     {"i": "police", "n": "Police", "d": "What it does, one plain sentence.", "v": 1000000, "o": "Official department name", "u": "https://link to its budget pages", "e": 6500,
      "y": [900000, 950000, 1000000], "c": [["pay", 800000], ["con", 200000]],
      "w": "optional caution about this number", "q": "optional question a resident could ask", "k": [{"i": "police-patrol", "n": "Patrol", "d": "...", "v": 700000}, ...]}]}],
 "facts": [["police", "A short finding with a number, shown beside the chart."]],
 "runs_title": "What Houston's city government does and doesn't run", "runs": ["1 to 3 short paragraphs"],
 "questions": ["3 to 5 questions residents could ask, each built on a number in the data"],
 "revenue": [["Property tax", 1500000], ...], "revenue_total": 7012345, "revenue_title": "optional", "revenue_note": "optional",
 "notes": ["what is in and out of the total, transfers, anything odd"], "sources": [["Label", "https://..."]]}
```

- Top level ids must come from: safety, human, edu, ops, util, parks, econ, gov, debt, transfer. Names are filled in. Leave out the ones that don't apply.
- Second level is departments. Go as deep as the data honestly allows below that. A piece needs two or more children or none.
- `y` and `years` are optional. Leave them out unless every year is on the same basis.
- `c` types: pay, ot, ben, add, con, svc, gua, sub, trn, sup, uti, equ, ren, dbt, oth, cap, int, pen.
- `e` is budgeted full-time jobs.

## Writing

Write for a resident who has never read a budget. Use everyday words, sentence case and no em dashes. Spell out abbreviations. State what the numbers show, not what they prove: a big number is not evidence of waste or fraud. Every number in the text must come from the data file or a source listed in `sources`.
