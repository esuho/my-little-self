(() => {
  const id = 'G-4S8VDZPQCT', key = 'mls_analytics_v1';
  let choice = null, loaded = false;
  try { choice = localStorage.getItem(key); } catch (_) {}
  const panel = document.getElementById('analytics-panel');
  const state = document.getElementById('analytics-state');
  function activate() {
    if (loaded || !/^https?:$/.test(location.protocol)) return;
    loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){window.dataLayer.push(arguments);};
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js', new Date());
    gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});
    const tag = document.createElement('script'); tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(tag);
  }
  function update() {
    state.textContent = choice === 'yes' ? '현재: 허용' : choice === 'no' ? '현재: 거부' : '현재: 선택 전 (수집 안 함)';
  }
  function choose(value) {
    choice = value;
    try { localStorage.setItem(key,value); } catch (_) {}
    if(value === 'yes') {
      if(loaded) { window['ga-disable-'+id]=false; gtag('consent','update',{analytics_storage:'granted'}); }
      else activate();
    } else {
      window['ga-disable-'+id]=true;
      if(loaded) gtag('consent','update',{analytics_storage:'denied'});
      for(const part of document.cookie.split(';')) {
        const name=part.split('=')[0].trim();
        if(/^_ga(?:_|$)/.test(name)) for(const path of ['/',location.pathname.replace(/[^/]*$/,'')]) for(const domain of ['',location.hostname,'.'+location.hostname]) document.cookie=name+'=; Max-Age=0; path='+path+(domain?'; domain='+domain:'');
      }
    }
    update(); panel.hidden=true;
  }
  window.mlsTrack = (name, params = {}) => { if(choice==='yes' && loaded && typeof gtag==='function') gtag('event',name,params); };
  document.getElementById('analytics-yes').onclick=()=>choose('yes');
  document.getElementById('analytics-no').onclick=()=>choose('no');
  document.getElementById('analytics-settings').onclick=()=>{panel.hidden=!panel.hidden;};
  update(); panel.hidden=choice==='yes'||choice==='no';
  if(choice==='yes') activate();
})();
