# My money

A personal money app: income dates, bills, spending, budget vs actual, a list of what you could let go, and a six month savings forecast. Amounts in KGS or USD. Imports bank statements (.xlsx).

Everything runs on your computer. Your data is encrypted with a passphrase before it is saved.

## Run it

You need [Node.js](https://nodejs.org) 18 or newer and [Git](https://git-scm.com). Check with `node -v` and `git --version`.

1. Clone the repo and go into the folder:

   ```
   git clone https://github.com/bt-diana/my-money.git
   cd my-money
   ```

2. Install dependencies (there are none, so this finishes at once and only makes the setup standard):

   ```
   npm install
   ```

3. Start the app:

   ```
   npm start
   ```

4. Open http://localhost:5173 in your browser.

The first time, choose a passphrase. After that, enter it to unlock. Stop the app with `Ctrl+C` in the terminal. Your data stays in `data/vault.json`, so it is there the next time you start.

Use another port with `PORT=8080 npm start` (on Windows PowerShell: `$env:PORT=8080; npm start`).

### Update to a newer version

```
git pull
npm start
```

Your `data/` folder is not touched by updates.

### If something goes wrong

- **`npm: command not found`:** install Node.js, then open a new terminal.
- **Port already in use:** start it on another port, as above.
- **Blank page or "Secure storage unavailable":** open `http://localhost:5173`, not the file directly and not your computer's network address. Browsers only allow encryption on localhost or HTTPS.
- **Forgot the passphrase:** the data cannot be recovered. Restore a backup file on the unlock screen, or delete `data/vault.json` to start fresh.

## Use it online (GitHub Pages) with a file on your computer

The app is also published at https://bt-diana.github.io/my-money/. Open it in Chrome, Edge or Opera on a computer. The first time, choose **Create a new data file**, pick where to save it, and choose a passphrase. Next time, choose **Continue with my-money.vault.json** and enter the passphrase. The browser asks for permission to use the file each session.

Your data never goes to the website. The page loads from GitHub, but everything you enter is encrypted in your browser and written straight to your file. In other browsers (Firefox, Safari, phones) the app keeps the encrypted data in that browser and you use Plan > Backup and security > Download encrypted backup to keep a copy.

## Where your data lives

- `data/vault.json` in this folder (ignored by git). It is a single encrypted file. `vault.json.bak` is the previous save.
- Opening `docs/index.html` directly, without the server, also works. Data is then kept encrypted in that browser only.

## How the encryption works

- Your passphrase never leaves the browser and is never written anywhere. A new passphrase must be at least 14 characters, with 4 or more words or a mix of letters, numbers and symbols, and must not be a common password. The app can generate a strong one for you.
- A key is derived with PBKDF2-SHA256 (600,000 iterations, random 16 byte salt) and used for AES-256-GCM. Every save uses a fresh random IV.
- The server only stores and returns the encrypted file. It listens on 127.0.0.1 and rejects requests for any other host name.
- The app locks itself after 15 idle minutes, or with the Lock button.
- **If you forget the passphrase, the data cannot be recovered.** Use Plan > Backup and security > Download encrypted backup now and then, and keep the file somewhere safe. To restore, choose "Restore from a backup file" on the unlock screen.

## Income that changes

Add each income with its usual amount and the latest day of the month you expect it. Those are used for every month and for the forecast, and Home shows the date as "by 28.12". Any month, tap that income in Still to come on Home, or in Plan, and enter the actual amount and the actual date. That month then uses them, other months keep the usual values, and the row is marked "actual" or "expected".

## One-time income

Money you get once, like a bonus, a gift or a refund. Add it with + > Income and set Repeats to One time, or tap Add one-time income in Plan > Income. Enter the amount and the date. It counts only in the month of that date: in Income on Home, in what is left, in budgets and in the forecast. A date up to today is marked as received; a later date shows in Still to come until you tick it. Plan > Income lists the month's one-time income under the regular income.

## Bills

A bill's amount is an estimate: enter the average or the highest you usually pay. For any month, tap the bill in Spending or Home and record the real amount. A bill can repeat every month or once a year.

## Regular spending

Things you buy again and again for about the same price (groceries, drinking water, taxi). Add them with + > Regular, or in Plan > Regular spending. Repeat them on a schedule (every 2 weeks, every 3 days, starting on a date) or as a number of times a month.

The whole calendar month is counted: "2 times a month at 1 320" is 2 640 for the month, whatever day it is. Each purchase appears on Home as a row with a checkbox, like a bill. Tick it when you buy it, and tap the row to enter the real price. The month's total is what you ticked (at the real price, if you entered one) plus the typical price of what you have not bought yet, so a purchase that cost more or less than usual changes the month. The month's total is subtracted from what is left and from the forecast, on top of your daily spending.

Do not also log a ticked purchase as spending, or it is counted twice. To record a purchase you actually made, use + > Spent and pick the regular item in "This pays a bill or a regular item": that ticks it at the real price instead of adding spending. A bank import matches rows to your regular spending and ticks them for you. Nothing is guessed: a logged purchase is counted as everyday spending unless it is linked this way.

## Goals and the daily spending goal

Plan > Savings and investing goals: add as many goals as you like, each marked Savings or Investing, with the amount to put aside each month (in KGS or USD), an optional target and what is saved so far. Goals with a target show progress and roughly how many months are left.

On Home, the **Daily spending goal** is what you can spend on everyday things this month: income minus bills, regular spending, and all your savings and investing goals. It shows how much is left and about how much per day for the days remaining. **Pace this month** sits next to it and compares your current spending rate with that goal.

## Trust and safety notes

- When you use the online version, you trust the code GitHub serves. Turn on two-factor authentication for your GitHub account. The page sets a content security policy that only allows connections back to its own site, so injected code could not send your data elsewhere. For the strictest setup, run it locally with `npm start` and update only when you choose to `git pull`.
- Use a long passphrase. Someone who copies your data file can try guesses offline.
- Keep a second copy of your data file. Lost file or forgotten passphrase means lost data.

## Importing a bank statement

Spending tab > drop one or more statement files on the import area (or click it to choose files). Several files are read together into one preview, and a file that cannot be read is listed without stopping the others. Reads the Дебет, Кредит and Назначение платежа columns. Rows containing "пополнение" or "перевод с карты на карту" are skipped (editable in Settings tab). Only debits are imported, as spending. Categories are guessed from the description, and the app remembers the ones you correct.

Each row is also matched to your bills, by the bill name in the description or by a similar category and amount. A matched row marks that bill paid for the month and saves the real amount, and is not counted again as spending. Use the first dropdown on a row to choose Spending, a different bill, or New bill. Your choices are remembered for next time.

## Files

- `server.js` local server and vault file storage
- `docs/index.html` the whole app
- `docs/vendor/` SheetJS (Apache-2.0) for reading .xlsx files

## Currencies

Settings > Currencies lists the currencies you can use. The first one is the main currency (rate 1) and every other rate says how many of the main currency one unit is worth, for example `{ "code": "USD", "rate": 87.5 }`. Add as many as you like, either in the app or in the `currencies` list of your settings file. A currency that is in use cannot be removed. The switch at the top picks the currency that totals are shown in.

## Saving and investing

Use the Save/invest tab in the + Add dialog (or pick a goal in the import preview) to record money you moved to savings or investments. It is not counted as spending, it adds to the chosen goal's saved amount, and Home shows how much you have put aside against what you planned.

## Personal import rules and the settings file

Settings > Import rules lets you edit the words that skip a bank row, fixed prices (for example a 17 or 40 KGS bus fare goes to Transport) and your own keyword rules. A keyword or a fixed price can send a payment to a spending category, to one of your bills or regular spending, or to a savings or investing goal. The skip words, fixed prices, keywords and the exchange rate are also kept in their own encrypted file, with the same passphrase as your data. With `npm start` it is `data/settings.json` and updates by itself. Otherwise use Save settings file and Load settings file. `settings.example.json` is a plain starter file you can load, and it is encrypted as soon as the app saves it.

## Built with AI

Written with Claude (Claude Sonnet 5.5, Anthropic) in December 2026. See [AI_DISCLOSURE.md](AI_DISCLOSURE.md) for the model, scope, limits and a log to extend with each AI assisted change.

This repository is public. Never commit your `data/` folder or a backup file, because they hold your financial data (encrypted, but still yours). Both are in `.gitignore`.

## Budgets and skipped bills

On Plan, every category has a budget for bills, regular spending and everyday spending together. It is worked out automatically, or you type your own. On Forecast, "What you could let go" lists the optional categories, bills and subscriptions based on the months you have filled in. Tap Set budget on a category to give it a budget, or Skip it on a bill to leave that bill out of this month or next (or every month until you cancel). Skipped bills show on Home and in Plan, and the forecast counts the skipped amount as saved.

Older versions had "spending goals" on a category (cut by a percentage, or keep under a maximum). They are now budgets: the first one that applied from this month on becomes that category's budget (its bills and regular items plus the limit), unless you already had your own budget there. Month by month and percentage goals are no longer separate.

## Categories

In Settings, Categories lists the built-in categories. Tap one to rename it, change how essential it is, pick a colour or delete it; if anything uses it, you choose which category to move those items to. Add your own at the bottom, and use Restore to bring back built-in ones you deleted. "Other" always stays as the catch-all. The list is saved in your settings file.

## Bills that end

A bill can stop after a number of months (for example an instalment plan): set "Stop after (months)" and the first month in the bill. Months before and after are left out, and payments already recorded stay. Bank import reuses an existing bill with the same name instead of creating a second one, and a bill that has duplicates offers to delete them all.
