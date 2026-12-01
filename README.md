# Fiscc Money Log

Type naturally. Track instantly.
Say what you spent, and Fiscc sorts it into amount, category, payment method and date. No forms.

**Live app:** https://sampatwardhan100-lab.github.io/Fisc-Minimal-Daily-Log/
**Beta channel:** https://sampatwardhan100-lab.github.io/Fisc-Minimal-Daily-Log/beta/

Current version: **v4.6.1**

## What it does

- **Quick log bar.** Type "tea 40, auto 80" and press the tick (or Enter). Entries are logged and the keyboard closes on phones. Several entries in one line work.
- **Message decoder.** Paste a bank or UPI SMS and Fiscc reads the amount, merchant and payment method.
- **Voice dictation.** Long-press the + button to speak an entry.
- **Home.** Monthly spend, income, net cashflow and savings rate, plus safe-to-spend today, budget and savings goals, a today card and smart tips.
- **Ledger.** Entries grouped by day, with filters, search, swipe to edit or delete, and undo.
- **Insights.** Category donut and bars, day-by-day chart, category budgets, recurring bills and subscriptions, and a weekly review.
- **Month and year jump.** Tap the month name to pick any month or year.
- **Multi-currency display** with en-IN number formatting.

## Your data

- Stored on your device (localStorage) and mirrored to IndexedDB. If the main copy goes missing, Fiscc offers to recover from the mirror.
- Rolling safety snapshots are kept automatically before risky changes.
- Optional sign-in with Firebase syncs across devices. When your device and the cloud both have entries, you choose to keep both, use the cloud copy, or use this device only.
- Optional app lock with a hashed PIN (and biometrics where the browser supports it).

## Design

- Mobile first, installable to the home screen as a PWA. Works offline.
- Bottom sheets, back-gesture support, 48 px touch targets, 16 px inputs, safe-area and reduced-motion support.
- Five colour palettes plus auto light/dark.
- Responsive layouts:
  - Phones and small tablets: a single column with a bottom nav.
  - Laptops and desktops (1024 px and up): a side rail, a wider content area, and a multi-column dashboard (three columns from 1600 px).

## Project layout

| Path | What it is |
| --- | --- |
| `index.html` | Live app (single file: Tailwind CDN, Firebase, vanilla JS) |
| `beta/` | Beta build with its own service worker |
| `sw.js`, `manifest.json`, `icons/` | PWA shell |

## Version history

- **v4.6.1**: month and year picker, tick/Enter closes the keyboard on phones, shorter cloud sync sheets, desktop layout.
- **v4.5.x**: quick bar collapses to + while scrolling and reopens at the top; hidden on More; entry-count toast only for changes from another device.
- **v4.4.x**: data safety (IndexedDB mirror, snapshots), hashed PIN, quick log bar restored.
- **v4.3**: safe-to-spend, goals, category budgets, recurring bills, weekly review.
- **v4.0**: Mobile Core redesign.
- **v3.8**: message decoder.

## Known limits

- Receipt scan is a simulation.
- Lent money counts as spend until it is settled.
- Foldable and dual-screen devices use the standard phone or tablet layout for now.
