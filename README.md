# Fiscc Money Log: type what you spent, get it sorted

Say what you spent in plain words ("tea 40, auto 80") or paste a bank or UPI message, and Fiscc fills in the amount, category, payment method and date. Track budgets, savings goals and insights, and use it offline as an installable app (PWA) with optional Firebase sync. Each person's data is private to their own login.

- **Live app:** https://sampatwardhan100-lab.github.io/Fisc-Minimal-Daily-Log/
- **Test version:** https://sampatwardhan100-lab.github.io/Fisc-Minimal-Daily-Log/beta/ — new changes land here first. It uses the same sign-in and cloud data as the live app, so test with care.

Current version: **v4.13.1** · Android download page: `/download/`

## Releasing a change

1. Put the new file in `beta/` and bump `VERSION` in `beta/sw.js`.
2. Try it on your phone at `/Fisc-Minimal-Daily-Log/beta/`.
3. When it's good, copy `beta/index.html` over the top-level `index.html` (remove "beta" from the `<title>`) and bump `VERSION` in `sw.js`.

The live app and the test version keep separate offline caches, so one never overwrites the other.

## Files

`index.html` (the whole app in one file), `sw.js`, `manifest.json`, `firestore.rules`, the `icons/` folder, plus the same app files inside `beta/`. Keep the file names. Never upload backups or exported data files: they hold your spending history.

## Firebase (one time)

1. Authentication → Sign-in method → enable **Email/Password**; Settings → Authorized domains → add `<username>.github.io`.
2. Firestore → Rules → paste `firestore.rules` → Publish (each user can only read and write their own `users/{uid}` data). If you already have rules, compare them first so you don't remove anything you rely on. From v4.9 the saved card list is stored at `users/{uid}/settings/accounts`, and from v4.9.1 your settings at `users/{uid}/settings/prefs`, so your rules must allow everything under `users/{uid}` (the file here does). If they only allow `users/{uid}/expenses`, cards and settings stay on the device, the app tells you so, and "remove data from this device" on sign-out will refuse to run.
3. The web config is in `index.html`. Publishing your own copy? Replace it with your project's config.

## What's inside

- **Quick bar:** `tea 40, auto 80` · press the tick (or Enter on a phone) to log and close the keyboard · several entries in one line · long-press the + button to dictate.
- **Message decoder:** paste a bank or UPI SMS and it reads the amount, merchant and payment method.
- **Home:** monthly spend, income, net cashflow and savings rate, safe-to-spend today, budget and savings goals, today card and smart tips.
- **Ledger:** entries grouped by day, filters, search, swipe to edit or delete, undo.
- **Insights:** category donut and bars, day-by-day chart, category budgets, recurring bills and subscriptions, weekly review.
- **Month and year jump:** tap the month name to go to any month or year.
- **Layouts:** one column with a bottom bar on phones and small tablets; side rail, wider content and a multi-column dashboard from 1024 px (three columns from 1600 px).
- **Currencies:** enter spends in other currencies; they convert to ₹ at the day's rate and keep the original amount.
- **Cards & accounts:** per-card, bank and UPI spending with last 4 digits; matched from bank messages and the quick log.
- **Account and safety:** optional app lock (hashed PIN, biometrics where supported), automatic backup copy on the device with one-tap recovery, rolling snapshots before risky changes, cloud sync with a choice to keep both, use the cloud copy or use this device only.
- **Look and feel:** five colour palettes plus automatic light and dark, en-IN number formatting, multi-currency entry with live rates.

## Before inviting others

- Publish the Firestore rules above before anyone else signs in.
- Consider Firebase **App Check** and a budget alert on the Blaze plan.
- Add a privacy policy and terms page (you store users' spending data). As the Firebase project owner you can see stored data in the console. Say so.
- Receipt scan is a simulation.
- Foldable and dual-screen devices use the standard phone or tablet layout for now.

## Version history

- **v4.13.1**: quick log latches payment mode from the chosen card; typed mode picks the single matching card.
- **v4.13.0**: payment mode filters the card/account list (and the reverse); single match auto-picked.
- **v4.12.1**: Android download page at `/download/` (service worker leaves it alone).
- **v4.12.0**: Android reminders (bills due, statement days, evening nudge), "5L" lakh fix, legend wrap.
- **v4.11.2**: iPhone auto-log guide (Shortcuts → ?sms= link) in More.
- **v4.11.1**: cards and settings sync even with entries-only Firestore rules; refresh every minute.
- **v4.11.0**: optional Playful style (quick-action row on Home, round coloured category icons, softer corners).
- **v4.10.3**: quality pass from a five-tester review (escaping, small-screen chart, labels and keyboard focus, month-end subscriptions).
- **v4.10.2**: clearer spending chart on Insights.
- **v4.10.1**: visual polish for subscriptions and goals; top goals on Home.
- **v4.10.0**: Subscriptions (due dates, one-tap Log, found from your entries) and multiple savings goals.
- **v4.9.2**: Android app (see below). Exports use the share sheet inside it.
- **v4.9.1**: privacy. Fisc opens on a sign-in screen when you are signed out; signing out lets you remove your data from the device or keep it; budgets, goals and categories now sync with your account.
- **v4.9.0**: saved cards sync with your account, the exchange rate of the entry's own day for past foreign payments, card statement day and limit, lent money stays out of spending.
- **v4.8.0**: real currency conversion, saved cards persist.
- **v4.7.0**: cards and accounts, About screen, edit sheet fix.
- **v4.6.3**: new Fisc logo, wordmark and app icons.
- **v4.6**: month and year picker, tick/Enter closes the keyboard on phones, shorter cloud sync screens, desktop layout.
- **v4.5**: quick bar collapses to + while scrolling and reopens at the top; entry-count toast only for changes from another device.
- **v4.4**: data safety (device backup, snapshots), hashed PIN, quick log bar restored.
- **v4.3**: safe-to-spend, goals, category budgets, recurring bills, weekly review.
- **v4.0**: Mobile Core redesign.
- **v3.8**: message decoder.

## Android app

Fisc also comes as an installable Android app. It is a thin shell around the live web app (`android-app/`, built with Capacitor), so it always runs the latest version and needs no reinstall for updates. Your data is the same account and cloud data as the web app.

**Get the APK**
1. On GitHub open **Actions → Build Android APK → Run workflow** (about 5 minutes). It rebuilds by itself whenever the Android files change.
2. When it finishes, open **Releases → Fisc for Android (latest build)** (on your phone is easiest) and download `fisc-android.apk`.
3. Copy it to your phone, open it, and allow "install unknown apps" for the app you opened it from.

**Keeping updates installable (optional, once).** Each build is signed with a fresh temporary key, so installing a new build over an old one fails until you uninstall the old app (your data is in your account). To avoid that, make one key and save it as a secret:
1. `keytool -genkey -v -keystore debug.keystore -alias androiddebugkey -storepass android -keypass android -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Android Debug,O=Android,C=US"`
2. `base64 -i debug.keystore | pbcopy` (Mac) and add it under Settings → Secrets and variables → Actions as `ANDROID_DEBUG_KEYSTORE_B64`.
3. Keep `debug.keystore` somewhere safe. Never commit it.

Notes: the app id is `app.fisc.money` and cannot change once the app is published. This build is for installing on your own devices. Publishing to Google Play needs a release-signed bundle and a developer account, which is a separate step.
