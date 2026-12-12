(() => {
  'use strict';
  const site = ({
    'saudesemsegredosje.vercel.app': 'blog',
    'e-book-alimenta-o.vercel.app': 'ebook',
    'alimentacao-quiz.vercel.app': 'quiz'
  })[location.hostname];
  if (!site) return;
  const id = 'G-CP1KVR1KN7', key = 'sss-ga4-choice-v1';
  const denyAds = {ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
  let active = false, choice = null;
  try { choice = localStorage.getItem(key); } catch {}
  const save = value => { choice = value; try { localStorage.setItem(key,value); } catch {} };
  const cleanUrl = () => {
    const inUrl = new URL(location.href), out = new URL('/',inUrl.origin);
    if (site === 'blog') {
      const post = inUrl.searchParams.get('post');
      if (post && /^[a-z0-9-]{1,100}$/.test(post)) out.searchParams.set('post',post);
    }
    const fields = {
      utm_source:['tiktok','instagram','blogger','blog_vercel','whatsapp','site','quiz'],
      utm_medium:['organic_social','owned_content','organic','referral'],
      utm_campaign:['sss_30dias_dez2026'],
      utm_content:['bio','card_ebook','card_quiz','artigo_da_bio']
    };
    for (const [k, accepted] of Object.entries(fields)) {
      const v=inUrl.searchParams.get(k); if (accepted.includes(v)) out.searchParams.set(k,v);
    }
    return out.href;
  };
  const meta = () => {
    let ref = '';
    try { const u = new URL(document.referrer); if (u.protocol === 'https:') ref = u.origin + '/'; } catch {}
    return {page_location:cleanUrl(),page_title:'Saúde Sem Segredos | '+site,page_referrer:ref,site_area:site};
  };
  const start = () => {
    if (active) return;
    active = true;
    window['ga-disable-'+id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
    window.gtag('consent','default',{...denyAds,analytics_storage:'denied'});
    window.gtag('consent','update',{...denyAds,analytics_storage:'granted'});
    window.gtag('js',new Date());
    window.gtag('config',id,{...meta(),send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:60*60*24*90,cookie_update:false,cookie_domain:'none'});
    window.gtag('event','page_view',{...meta(),send_to:id});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(tag);
  };
  document.addEventListener('click',e=>{
    if (!active || choice !== 'allow' || !(e.target instanceof Element)) return;
    const a=e.target.closest('a[href]'); if (!a) return;
    const h=new URL(a.href).hostname;
    let event = '';
    if(h === 'pay.cakto.com.br') event = 'checkout_click';
    if(site === 'blog' && a.closest('#alimentacao-inteligente')) {
      if(h === 'drive.google.com') event = 'sample_open_click';
      if(h === 'alimentacao-quiz.vercel.app') event = 'quiz_open_click';
      if(h === 'e-book-alimenta-o.vercel.app') event = 'ebook_open_click';
    }
    if(event) window.gtag('event',event,{...meta(),send_to:id});
  }, true);
  const setup = () => {
    const box=document.createElement('section');
    box.setAttribute('aria-label','Preferências de medição do Google Analytics');
    box.style.cssText='box-sizing:border-box;position:fixed;inset:auto 12px 12px auto;max-width:min(390px,calc(100vw - 24px));color:#142820;background:#fff;border:1px solid #7eab92;border-radius:12px;box-shadow:0 4px 20px #0003;padding:14px;z-index:9999;font:14px/1.4 system-ui,sans-serif;';
    const msg=document.createElement('p'); msg.textContent='Quer permitir o Google Analytics para medir visitas e cliques? Não enviamos suas respostas do quiz nem dados de compra.'; msg.style.margin='0 0 10px';
    const controls=document.createElement('div');controls.style.cssText='display:flex;gap:8px;flex-wrap:wrap';
    const btn=(label)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='border:1px solid #21744d;border-radius:6px;background:white;color:#143a26;padding:8px 11px;cursor:pointer;font:inherit;';return b;};
    const accept=btn('Permitir medição'), reject=btn('Não permitir'), prefs=btn('Preferências de medição');
    prefs.style.cssText+='display:block;margin:12px auto;';
    controls.append(accept,reject);box.append(msg,controls);box.hidden=choice!==null;
    accept.addEventListener('click',()=>{save('allow');box.hidden=true;start();});
    reject.addEventListener('click',()=>{
      save('deny');box.hidden=true;
      if(active){
        window['ga-disable-'+id]=true;
        window.gtag('consent','update',{...denyAds,analytics_storage:'denied'});
        active=false;
        location.reload();
      }
    });
    prefs.addEventListener('click',()=>{box.hidden=!box.hidden;if(!box.hidden)accept.focus();});
    document.body.append(prefs,box);
    if(choice==='allow') start();
  };
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',setup,{once:true});
  else setup();
})();
