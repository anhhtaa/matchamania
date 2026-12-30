/* ads.js: shows ONE small ad strip, only when an ad is available.
   While there is no ad, nothing is shown and the game fills the whole screen. */
(function(){
  var C = window.ADS_CONFIG || {};
  var native = !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());
  var H = 0, notify = function(){}, bar = null, started = false;
  var T = function(s){ try{ return (document.documentElement.lang === 'vi' && window.VI && VI.ui[s]) || s; }catch(e){ return s; } };
  function setH(h){ H = h; document.documentElement.style.setProperty('--ad', h + 'px'); try{ notify(); }catch(e){} }

  /* ---- website: the strip sits at the bottom, invisible until an ad fills it ---- */
  function makeBar(){
    bar = document.createElement('div'); bar.id = 'adbar'; bar.setAttribute('role', 'complementary');
    bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;height:62px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#FBF6EA;border-top:2px solid #8A6F5A;z-index:50;opacity:0;pointer-events:none;transition:opacity .25s';
    bar.innerHTML = '<div style="font:10px/1 Itim,sans-serif;color:#8A6F5A;margin-bottom:2px"></div><div id="adbox" style="width:320px;max-width:100%;height:50px;display:flex;align-items:center;justify-content:center;overflow:hidden"></div>';
    document.body.appendChild(bar); return bar.querySelector('#adbox');
  }
  function show(label){ if(!bar) return; bar.firstChild.textContent = T(label || 'Advertisement'); bar.style.opacity = 1; bar.style.pointerEvents = 'auto'; setH(62); }
  function hide(){ if(bar){ bar.style.opacity = 0; bar.style.pointerEvents = 'none'; } setH(0); }

  function sponsors(list, box){
    if(!list || !list.length) return;
    var i = 0;
    function draw(){
      var s = list[i % list.length]; i++; box.innerHTML = '';
      var a = document.createElement('a'); a.href = s.url; a.target = '_blank'; a.rel = 'sponsored noopener';
      a.style.cssText = 'display:flex;align-items:center;justify-content:center;width:100%;height:100%;color:#4A3B2F;text-decoration:none;font:15px Itim,sans-serif;text-align:center';
      if(s.img){ var im = document.createElement('img'); im.src = s.img; im.alt = s.text || ''; im.style.cssText = 'max-width:100%;max-height:100%'; a.appendChild(im); } else a.textContent = s.text;
      box.appendChild(a);
    }
    draw(); show('Sponsored'); if(list.length > 1) setInterval(draw, 20000);
  }

  function adsense(cfg, box){
    if(!cfg || !cfg.client || /X{4}/.test(cfg.client)) return;   /* not set up yet */
    var sc = document.createElement('script'); sc.async = true; sc.crossOrigin = 'anonymous';
    sc.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(cfg.client); document.head.appendChild(sc);
    var ins = document.createElement('ins'); ins.className = 'adsbygoogle'; ins.style.cssText = 'display:inline-block;width:320px;height:50px';
    ins.setAttribute('data-ad-client', cfg.client); ins.setAttribute('data-ad-slot', cfg.slot); box.appendChild(ins);
    new MutationObserver(function(){ var st = ins.getAttribute('data-ad-status'); if(st === 'filled') show('Advertisement'); else if(st === 'unfilled') hide(); })
      .observe(ins, {attributes:true, attributeFilter:['data-ad-status']});
    try{ (window.adsbygoogle = window.adsbygoogle || []).push({}); }catch(e){}
  }

  /* ---- phone app: native AdMob banner (plugin: @capacitor-community/admob) ---- */
  function admob(cfg){
    var P = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.AdMob; if(!P) return;
    var plat = (Capacitor.getPlatform && Capacitor.getPlatform()) || 'android';
    var id = cfg.banner && cfg.banner[plat]; if(!id) return;
    P.addListener('bannerAdSizeChanged', function(sz){ setH(sz && sz.height ? sz.height : 0); });
    P.addListener('bannerAdFailedToLoad', function(){ setH(0); });
    
Promise.resolve()
      .then(function(){
        return P.initialize({initializeForTesting: !!cfg.testMode});
      })
      .then(function(){
        if (!P.requestConsentInfo) return null;
        return P.requestConsentInfo().then(function(info){
          if (info && info.isConsentFormAvailable && info.status === 'REQUIRED') {
            return P.showConsentForm();
          }
        }).catch(function(){
          return null;
        });
      })
      .then(function(){
        return P.showBanner({
          adId: id,
          adSize: 'BANNER',
          position: 'BOTTOM_CENTER',
          margin: 0,
          isTesting: !!cfg.testMode
        });
      })
      .catch(function(err){
        console.warn('AdMob unavailable. Continuing without ads.', err);
        setH(0);
      });

  }

  function start(page, onChange){
    if(started) return; started = true; if(onChange) notify = onChange;
    var cfg = native ? C.app : C.web, place = cfg && cfg.placements;
    if(!cfg || !place || !place[page] || cfg.provider === 'none'){
      if(native){ var P = window.Capacitor && Capacitor.Plugins && Capacitor.Plugins.AdMob; if(P && P.removeBanner) try{ P.removeBanner(); }catch(e){} }
      return;
    }
    if(native){ if(cfg.provider === 'admob') admob(cfg); return; }
    var box = makeBar();
    if(cfg.provider === 'adsense') adsense(cfg.adsense, box);
    else if(cfg.provider === 'sponsors') sponsors(cfg.sponsors, box);
  }
  window.MatchaAds = {start:start, reserved:function(){ return H; }};
})();
