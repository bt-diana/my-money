# AI disclosure

This project was written by an AI assistant (Claude) working with the repository owner, who directed the work, reviewed the results and owns the project.

## Details

| | |
|---|---|
| Assistant | Claude, made by Anthropic |
| Model | Claude Sonnet 5.5 (`claude-sonnet-5-5`) |
| Reasoning effort | Not recorded. The session did not expose an effort setting to the assistant. |
| Interface | Claude mobile app, agent session with file, shell and artifact tools |
| Date | 2026-12-13 (Asia/Bishkek, UTC+06:00) |
| Repository visibility | Public |

## What the AI did

- Designed and wrote the app: income and bill calendar, spending log, budget vs actual, "what you could let go", six month forecast, KGS and USD handling.
- Wrote the bank statement importer (reads Дебет, Кредит and Назначение платежа; skips "пополнение" and "перевод с карты на карту").
- Wrote the local server (`server.js`) and the encrypted vault: PBKDF2-SHA256 with 600,000 iterations and AES-256-GCM, running in the browser with the Web Crypto API.
- Tested the lock, save, wrong passphrase and unlock flow, and the import, in a headless browser with made-up sample data.

## What the AI did not do

- It had no access to real financial data. The only file it saw was an empty sample bank statement. Any transactions used in testing were invented.
- It has not had an independent security review. Treat the encryption as a careful implementation of standard primitives, not an audited product.
- It could not recover a forgotten passphrase, and neither can anyone else.

## Third party code

- SheetJS `xlsx` 0.18.5 (Apache-2.0), vendored in `docs/vendor/` for reading .xlsx files.

## Keeping this record accurate

When a later change is made with an AI assistant, add a row to the log below and put a `Co-Authored-By` line in the commit message.

| Date | Model | Effort | Change |
|---|---|---|---|
| 2026-12-13 | Claude Sonnet 5.5 | not recorded | First version: app, importer, local server, encrypted storage |
| 2026-12-13 | Claude Sonnet 5.5 | not recorded | Passphrase strength rules, data file mode (File System Access API), GitHub Pages hosting from docs/ |
| 2026-12-13 | Claude Sonnet 5.5 | not recorded | Logic review: fixed remembered categories for Russian descriptions, regular spending totals ignoring real prices, identical same-day bank rows dropped as duplicates, one save per import; removed dead code |
| 2026-12-13 | Claude Sonnet 5.5 | not recorded | Goals: replaced assumed months, carry-over and projection with planned amount versus logged amount |
| 2026-12-13 | Claude Sonnet 5.5 | not recorded | Regular spending: removed purchase guessing (`looksLike`); a purchase is linked to a regular item explicitly in Add > Spent or by bank import |
| 2026-12-13 | Claude Sonnet 5.5 | not recorded | Budgets: category spending goals folded into category budgets (with migration); bill skips kept as their own feature |
| 2026-12-27 | Claude (Anthropic) | not recorded | One-time income: income with Repeats set to One time counts only in the month of its date; listed in Plan > Income |
