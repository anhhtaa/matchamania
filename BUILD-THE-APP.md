# Build the Matcha Game app (Android + iPhone)

You already have the game as a website. Capacitor puts the same files inside a real app.
Do the steps in order. Anything in `code style` is typed in a terminal, in your game folder.

## 0. What you need
- A computer with **Node.js** (nodejs.org, the LTS version).
- **Android Studio** (developer.android.com/studio) for the Android app.
- **A Mac with Xcode** for the iPhone app (free in the Mac App Store). No Mac? Use a cloud Mac build service, or ask a friend.
- Accounts: Google Play Console ($25 once), Apple Developer Program ($99 a year), AdMob (free).

## 1. Folder layout (keep the app OUT of the website folder)
Make one parent folder with two folders inside:
```
matcha/
  web/   <- your website files (index.html, css/, js/, assets/ ...). This is what GitHub and Cloudflare publish.
  app/   <- the app kit. Put package.json, capacitor.config.json and build-www.js here.
```
Why two folders: the app tools create very large folders (node_modules, android, ios). If they sit in the website folder, Cloudflare would publish them or try to build them. The kit copies the game files from `web` into the app each time, so there is only one copy of the game to edit.
Open the terminal inside the `app` folder for every command below.

## 2. Install
```
npm install
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios @capacitor-community/admob
npm install -D @capacitor/assets
npx cap add android
npx cap add ios
```
(`npx cap add ios` only works on a Mac. Skip it on Windows.)

## 3. App icon
Make a square PNG, 1024 x 1024, named `icon-only.png`, and put it in a new folder called `assets` inside the `app` folder. Then run:
```
npm run assets
```
It makes every icon size for both stores.

## 4. Lock the game sideways and fill the whole screen
- **Android:** open `android/app/src/main/AndroidManifest.xml`, find the `<activity ... android:name=".MainActivity"` line and add `android:screenOrientation="sensorLandscape"`.
  Then open `android/app/src/main/res/values/styles.xml`, find the `AppTheme.NoActionBar` style and add these two lines inside it, so the game uses the whole screen and goes under a phone's camera notch:
  `<item name="android:windowFullscreen">true</item>`
  `<item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>`
- **iPhone:** in Xcode, click the App project, then General, then Deployment Info, and untick Portrait and Upside Down. Tick "Hide status bar" and "Requires full screen". In `Info.plist`, set `UIViewControllerBasedStatusBarAppearance` to NO.
The game fits itself to every screen size and notch, so these settings are all it needs.

## 5. Ads (one full-screen ad when the game opens)
1. In admob.google.com, add your app twice (Android and iOS). Copy each **App ID** (looks like `ca-app-pub-123~456`).
2. Create one **Interstitial** ad unit for each. Copy the unit IDs.
3. In `js/ads-config.js`, under `app`, replace the two `launchAd` test IDs with your unit IDs. Keep `testMode: true` while testing. Set it to `false` only for the final release.
4. **Android:** in `AndroidManifest.xml`, inside `<application>`, add:
   `<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="YOUR_ANDROID_APP_ID"/>`
5. **iPhone:** in `ios/App/App/Info.plist`, add `GADApplicationIdentifier` (your iOS App ID) and `NSUserTrackingUsageDescription` ("This lets us show you ads that fit you better."). The AdMob plugin page lists the SKAdNetwork items to paste in too.
6. In AdMob, open Privacy & messaging and turn on the consent message for Europe and the UK.

The game shows the ad once when the welcome page opens, and not again for 30 minutes.

## 6. Build and test
```
npm run android     (opens Android Studio: press Run with a phone or emulator)
npm run ios         (opens Xcode on a Mac: press Run with a phone or simulator)
```
Play through all five pages on a real phone before you submit. You should see Google's TEST ad once.

## 7. Publish
**Google Play**
1. Android Studio, Build, Generate Signed Bundle, choose Android App Bundle. Keep the key file safe forever.
2. In Play Console, create the app, upload the bundle to **Closed testing**, and add at least 12 testers. New personal accounts must keep 12 testers for 14 days in a row before production.
3. Fill in: store listing (name, short text, screenshots in landscape), privacy policy URL `https://makemematcha.rsvp/privacy.html`, content rating, target audience (not children), and Data safety (say it collects device or advertising IDs for ads).
4. After the 14 days, apply for production access and submit.

**App Store**
1. In Xcode, set your Team, pick Any iOS Device, then Product, Archive, then Distribute App.
2. In App Store Connect, create the app, add screenshots, the privacy URL, the age rating and the App Privacy answers (advertising data and identifiers).
3. Test with TestFlight, then Submit for Review.

## 8. Updating the app later
1. Change the game files in `web`, then run `npm run sync` inside `app`.
2. In `android/app/build.gradle`, raise `versionCode` by 1 (and update `versionName`).
3. Build a new signed bundle and upload it to Play Console. On iPhone, raise the Build number in Xcode and archive again.

## 9. Before you submit (both stores)
- `testMode: false` and your real AdMob IDs in `js/ads-config.js`.
- On the welcome page the app hides the "Download the app" button by itself.
- The fonts are stored inside the game (the `fonts` folder), so the app looks the same offline and online.
- Re-run `npm run sync` (inside the `app` folder) after any change to the game files in `web`.
