# My money

A personal money app: income dates, bills, spending, budget vs actual, a list of what you could let go, and a six month savings forecast. Amounts in KGS or USD. Imports bank statements (.xlsx).

Everything runs on your computer. Your data is encrypted with a passphrase before it is saved.

## Run it

Needs [Node.js](https://nodejs.org) 18 or newer. No packages to install.

```
npm start
```

Open http://localhost:5173 in your browser. The first time, choose a passphrase. After that, enter it to unlock.

Use another port with `PORT=8080 npm start`.

## Where your data lives

- `data/vault.json` in this folder (ignored by git). It is a single encrypted file. `vault.json.bak` is the previous save.
- Opening `public/index.html` directly, without the server, also works. Data is then kept encrypted in that browser only.

## How the encryption works

- Your passphrase never leaves the browser and is never written anywhere.
- A key is derived with PBKDF2-SHA256 (600,000 iterations, random 16 byte salt) and used for AES-256-GCM. Every save uses a fresh random IV.
- The server only stores and returns the encrypted file. It listens on 127.0.0.1 and rejects requests for any other host name.
- The app locks itself after 15 idle minutes, or with the Lock button.
- **If you forget the passphrase, the data cannot be recovered.** Use Plan > Backup and security > Download encrypted backup now and then, and keep the file somewhere safe. To restore, choose "Restore from a backup file" on the unlock screen.

## Importing a bank statement

Spending tab > Choose statement file. Reads the Дебет, Кредит and Назначение платежа columns. Rows containing "пополнение" or "перевод с карты на карту" are skipped (editable in Plan > Settings). Only debits are imported, as spending. Categories are guessed from the description, and the app remembers the ones you correct.

## Files

- `server.js` local server and vault file storage
- `public/index.html` the whole app
- `public/vendor/` SheetJS (Apache-2.0) for reading .xlsx files

## Built with AI

Written with Claude (Claude Sonnet 5.5, Anthropic) in December 2026. See [AI_DISCLOSURE.md](AI_DISCLOSURE.md) for the model, scope, limits and a log to extend with each AI assisted change.

This repository is public. Never commit your `data/` folder or a backup file, because they hold your financial data (encrypted, but still yours). Both are in `.gitignore`.
