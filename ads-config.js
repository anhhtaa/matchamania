/* ===================================================================
   ADS SETTINGS: the only file you edit to turn ads on.
   - An ad strip only appears when an ad is really available.
     If there is no ad (or provider is 'none'), the game uses the full screen.
   - "web"  = the website version.   "app" = the phone app (Capacitor).
   - placements: where the small strip may show. welcome = start page, game = game pages.
   See PUBLISH-AND-EARN.md for how to get the codes below.
   =================================================================== */

/* The welcome page shows a locked "Download the app" button until the app is published.
   To unlock it: set unlocked to true and paste your store links. */
window.APP_LINKS = {
  unlocked: false,
  android: '',   // https://play.google.com/store/apps/details?id=...
  ios: ''        // https://apps.apple.com/app/...
};

window.ADS_CONFIG = {
  web: {
    provider: 'none',                       // 'adsense' | 'sponsors' | 'none'
    adsense: { client: 'ca-pub-3826966455051652', slot: '0000000000' },   // from your AdSense account
    sponsors: [                             // your own deals / affiliate links (no ad network needed)
      // { text: 'Matcha tins 10% off at MyShop', url: 'https://example.com/?ref=matchagame' },
      // { img: 'assets/sponsor1.png', text: 'Brand name', url: 'https://example.com' }
    ],
    placements: { welcome: true, game: true }
  },
  app: {
    provider: 'admob',                      // 'admob' | 'none'
    testMode: true,                         // keep true while testing. Set false before you publish.
    banner: {                               // Google's public TEST ids. Replace with your own banner ad unit ids.
      android: 'ca-app-pub-3940256099942544/6300978111',
      ios:     'ca-app-pub-3940256099942544/2934735716'
    },
    placements: { welcome: true, game: true }
  }
};
