# Client Visit Log: Android app

Offline app for internal auditors. Enter each client visit live on the route and export the report in your sheet format (Excel).

This folder is a ready project. It builds an Android app with Capacitor. You need a computer (Windows, Mac or Linux) for the build. A phone alone cannot build it.

## What you need once
1. Node.js 20 or newer: https://nodejs.org
2. Android Studio (includes the Android SDK and Java): https://developer.android.com/studio
3. A Google Play developer account (one-time fee, US$25) for Play Store publishing: https://play.google.com/console

## Build steps
Open a terminal in this folder.

```
npm install exceljs @capacitor/core @capacitor/cli @capacitor/android @capacitor/filesystem @capacitor/share
npm install -D @capacitor/assets
npm run build
npx cap add android
npm run icons
npm run sync
npm run open
```

1. `npm run build` copies the app into `www/` and bundles the Excel library so it works offline.
2. `npx cap add android` creates the `android/` project.
3. `npm run icons` makes the launcher icon and splash screen from the `assets/` folder.
4. `npm run open` opens Android Studio.

Before step 2, open `capacitor.config.json` and change `appId` to your own unique id, for example `com.yourname.clientvisitlog`. It cannot be changed after you publish.

## Try it on your phone
In Android Studio, plug in your phone with USB debugging on, then press the green Run button.

## Make the Play Store file
1. Android Studio: Build > Generate Signed App Bundle / APK > Android App Bundle.
2. Create a new keystore when asked. Save the keystore file and passwords somewhere safe. If you lose them you cannot update the app.
3. Upload the `.aab` file in Play Console > Create app > Production (or Internal testing first).
4. Use the texts and images in `store-listing/` for the store page. The privacy policy text is in `store-listing/privacy-policy.md`. Play Console needs it as a public web page link, so paste it into a free page (Google Sites or a GitHub page).

## After you change the app
Edit `src/index.html`, then run `npm run sync` and rebuild in Android Studio. Raise `versionCode` and `versionName` in `android/app/build.gradle` for each Play Store update.

## Notes
- All data stays on the phone. Use Report > Download backup before changing phones.
- Download Excel opens the Android share sheet. Choose Files, Drive, WhatsApp or email.
- The "Improve wording" sentence helper works only in the Claude-hosted version, not in this app.
- `src/` also works as a website or installable web app (PWA) if you host it on any https site.
