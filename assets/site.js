/* Aerial Data BR — shared page behavior, conversion tracking and consent.
   Every block checks for its own elements, so one file serves every page. */
(function(){
  var WA_NUMBER='5521996317970';
  var page=document.body.getAttribute('data-page')||'home';
  var service=document.body.getAttribute('data-service')||'';
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce)document.documentElement.classList.add('rm');

  /* ---------- attribution: first and last touch (UTMs, gclid, fbclid) ---------- */
  var KEYS=['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid','gbraid','wbraid'];
  var qs=new URLSearchParams(location.search), touch={};
  KEYS.forEach(function(k){var v=qs.get(k); if(v)touch[k]=v.slice(0,120);});
  try{
    if(Object.keys(touch).length){
      touch.landing=location.pathname; touch.at=new Date().toISOString();
      if(!localStorage.getItem('ad_first_touch'))localStorage.setItem('ad_first_touch',JSON.stringify(touch));
      localStorage.setItem('ad_last_touch',JSON.stringify(touch));
    }
  }catch(e){}
  function attribution(){
    try{return JSON.parse(localStorage.getItem('ad_last_touch')||'null')||{};}catch(e){return {};}
  }
  function firstTouch(){
    try{return JSON.parse(localStorage.getItem('ad_first_touch')||'null')||{};}catch(e){return {};}
  }

  /* ---------- tracking helper: GA4 (gtag) + Meta Pixel + dataLayer for GTM ---------- */
  function track(name,params,metaEvent){
    params=params||{}; params.page_type=page; if(service)params.service=service;
    var a=attribution(); if(a.utm_source)params.utm_source=a.utm_source; if(a.utm_campaign)params.utm_campaign=a.utm_campaign;
    try{ window.dataLayer=window.dataLayer||[]; window.dataLayer.push(Object.assign({event:name},params)); }catch(e){}
    try{ if(window.gtag)gtag('event',name,params); }catch(e){}
    try{ if(window.fbq&&metaEvent)fbq('track',metaEvent,{content_name:service||page}); }catch(e){}
  }
  window.adTrack=track;

  /* ---------- header + mobile drawer ---------- */
  var header=document.getElementById('header');
  if(header){ var onScroll=function(){header.classList.toggle('scrolled',window.scrollY>40);}; window.addEventListener('scroll',onScroll,{passive:true}); onScroll(); }
  var btn=document.getElementById('menuBtn'),drawer=document.getElementById('drawer');
  if(btn&&drawer){
    var setMenu=function(open){drawer.classList.toggle('open',open);btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');var u=btn.querySelector('use');if(u)u.setAttribute('href',open?'#i-close':'#i-menu');};
    btn.addEventListener('click',function(){setMenu(!drawer.classList.contains('open'));});
    drawer.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false);});});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer.classList.contains('open')){setMenu(false);btn.focus();}});
  }

  /* ---------- WhatsApp links: prefilled message with page/service and campaign reference ---------- */
  var SERVICE_LABEL={'acompanhamento-de-obras':'acompanhamento de obra com drone','vistoria-de-fachadas':'vistoria de fachada e telhado com drone','mapeamento-aereo':'mapeamento aéreo (ortomosaico / modelo 3D)'};
  function waText(){
    var s=SERVICE_LABEL[service];
    var msg='Olá! Vim pelo site da Aerial Data'+(s?' e quero um orçamento de '+s:' e quero um orçamento')+'.';
    var a=attribution(); if(a.utm_source||a.gclid||a.fbclid){ msg+=' [ref: '+(a.utm_source||(a.gclid?'google':'meta'))+(a.utm_campaign?' / '+a.utm_campaign:'')+']'; }
    return msg;
  }
  document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a){
    a.href='https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(waText());
    a.addEventListener('click',function(){ track('whatsapp_click',{method:'whatsapp',link_location:a.getAttribute('data-loc')||'page'},'Contact'); track('generate_lead',{method:'whatsapp'}); });
  });
  document.querySelectorAll('a[href^="tel:"]').forEach(function(a){a.addEventListener('click',function(){track('phone_click',{method:'phone'},'Contact');});});
  document.querySelectorAll('a[href^="mailto:"]').forEach(function(a){a.addEventListener('click',function(){track('email_click',{method:'email'},'Contact');});});

  /* ---------- hero quilt unfold ---------- */
  var quilt=document.getElementById('quilt'), hero=document.getElementById('inicio');
  if(quilt&&hero){
    /* scroll unfolds the map; while idle the patches breathe and the whole quilt orbits slowly */
    var sp=0, live=true, t0=performance.now();
    var readScroll=function(){sp=Math.min(1,Math.max(0,window.scrollY/(hero.offsetHeight*0.75)));};
    window.addEventListener('scroll',readScroll,{passive:true}); readScroll();
    new IntersectionObserver(function(es){live=es[0].isIntersecting;},{threshold:0}).observe(quilt);
    var TAU=Math.PI*2;
    var frame=function(t){
      if(live&&!document.hidden){
        var s=(t-t0)/1000, idle=1-sp;
        var breathe=(.07+.07*Math.sin(s*TAU/8.5))*idle;
        quilt.style.setProperty('--unfold',Math.min(1,sp+breathe).toFixed(4));
        quilt.style.setProperty('--oy',(7*Math.sin(s*TAU/28)*idle).toFixed(3)+'deg');
        quilt.style.setProperty('--ox',(3.5*Math.cos(s*TAU/28)*idle).toFixed(3)+'deg');
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  /* ---------- muted clips play while on screen (controls shown with reduced motion) ---------- */
  var clips=document.querySelectorAll('.clip video');
  if(clips.length){
    if(reduce)clips.forEach(function(v){v.controls=true;});
    var vio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.play().catch(function(){});}else{e.target.pause();}});},{threshold:.35});
    clips.forEach(function(v){v.autoplay=true;vio.observe(v);});
  }

  /* ---------- rotating patches: images cross-fade, hidden ones load just in time ---------- */
  document.querySelectorAll('.rot').forEach(function(box,n){
    var imgs=box.querySelectorAll('img'); if(imgs.length<2)return; var tag=box.querySelector('.tag'); var i=0;
    var load=function(k){var im=imgs[k%imgs.length]; if(im.dataset.src&&!im.getAttribute('src'))im.src=im.dataset.src;};
    /* irregular rhythm: each patch waits 2.8–5.6 s, so the swaps never line up */
    var next=function(){ setTimeout(function(){
      if(!document.hidden){
        imgs[i].classList.remove('on'); i=(i+1)%imgs.length; load(i); imgs[i].classList.add('on'); load(i+1);
        if(tag){var t=imgs[i].getAttribute('data-tag'); tag.style.opacity=t?1:0; if(t)tag.textContent=t;}
      }
      next();
    },2800+Math.random()*2800); };
    setTimeout(function(){ load(1); next(); },600+700*n);
  });

  /* ---------- flight diary: one flight held at a time ---------- */
  var lensImg=document.getElementById('lensImg');
  if(lensImg){
    var lensTitle=document.getElementById('lensTitle'),lensMeta=document.getElementById('lensMeta');
    var buttons=document.querySelectorAll('#flights button');
    var showFlight=function(b){
      buttons.forEach(function(o){o.setAttribute('aria-pressed','false');});
      b.setAttribute('aria-pressed','true');
      var src=b.querySelector('img').src, pre=new Image();
      lensImg.classList.add('swap');
      pre.onload=pre.onerror=function(){ setTimeout(function(){ lensImg.src=src;lensImg.alt=b.dataset.alt;lensTitle.textContent=b.dataset.title;lensMeta.textContent=b.dataset.meta; lensImg.classList.remove('swap'); },220); };
      pre.src=src;
    };
    /* carousel: walks the flights in date order, so the site reads as an obra advancing; a click takes over */
    var auto=true, seen=false, k=[].findIndex.call(buttons,function(b){return b.getAttribute('aria-pressed')==='true';});
    buttons.forEach(function(b){b.addEventListener('click',function(){auto=false;showFlight(b);});});
    new IntersectionObserver(function(es){seen=es[0].isIntersecting;},{threshold:.3}).observe(lensImg);
    setInterval(function(){ if(!auto||!seen||document.hidden)return; k=(k+1)%buttons.length; showFlight(buttons[k]); },3800);
  }

  /* ---------- floating WhatsApp hides while the contact section is on screen ---------- */
  var floatWa=document.getElementById('floatWa'), contato=document.getElementById('contato');
  if(floatWa&&contato){ new IntersectionObserver(function(es){es.forEach(function(e){floatWa.classList.toggle('hide',e.isIntersecting);});},{threshold:.15}).observe(contato); }

  /* ---------- FAQ opens count as engagement ---------- */
  document.querySelectorAll('.faq details').forEach(function(d){d.addEventListener('toggle',function(){ if(d.open)track('faq_open',{question:(d.querySelector('summary')||{}).textContent||''}); });});

  /* ---------- quote form: validation, attribution fields, Lead only on success ---------- */
  var form=document.getElementById('leadForm');
  if(form){
    var fBtn=document.getElementById('fBtn'),box=document.getElementById('fMsgBox');
    var a=attribution(), ft=firstTouch();
    var hidden={pagina:location.pathname,servico_pagina:service||'home',utm_source:a.utm_source,utm_medium:a.utm_medium,utm_campaign:a.utm_campaign,utm_term:a.utm_term,utm_content:a.utm_content,gclid:a.gclid,fbclid:a.fbclid,primeira_origem:ft.utm_source?(ft.utm_source+' / '+(ft.utm_campaign||'')):''};
    Object.keys(hidden).forEach(function(k){ if(!hidden[k])return; var i=document.createElement('input'); i.type='hidden'; i.name=k; i.value=hidden[k]; form.appendChild(i); });
    var started=false; form.addEventListener('input',function(){ if(!started){started=true; track('form_start',{form:'orcamento'});} });
    var show=function(kind,html){box.className='msg show '+kind;box.innerHTML=html;};
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var missing=[].filter.call(form.querySelectorAll('[required]'),function(i){return !i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value));});
      if(missing.length){show('err','Confira '+missing.map(function(i){return form.querySelector('label[for="'+i.id+'"]').textContent.replace(' *','');}).join(', ')+' e tente de novo.');missing[0].focus();return;}
      fBtn.disabled=true;fBtn.textContent='Enviando…';box.className='msg';
      fetch(form.action,{method:'POST',body:new FormData(form),headers:{'Accept':'application/json'}})
        .then(function(r){
          if(!r.ok)throw new Error('http');
          track('generate_lead',{method:'form',form:'orcamento'},'Lead');
          form.reset();show('ok','<strong>Pedido enviado.</strong> Em breve entramos em contato pelo WhatsApp ou e-mail que você informou.');
          fBtn.textContent='Pedido enviado';
        })
        .catch(function(){
          fBtn.disabled=false;fBtn.textContent='Enviar pedido de orçamento';
          show('err','Não conseguimos enviar agora. Seus dados continuam no formulário: tente de novo ou <a href="https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(waText())+'" target="_blank" rel="noopener">chame no WhatsApp</a>.');
        });
    });
  }

  /* ---------- cookie notice (LGPD): choice is stored; "Recusar" turns off ads/analytics cookies ---------- */
  var choice=null; try{choice=localStorage.getItem('ad_consent');}catch(e){}
  if(!choice){
    var bar=document.createElement('div'); bar.className='consent'; bar.setAttribute('role','region'); bar.setAttribute('aria-label','Aviso de cookies');
    bar.innerHTML='<p>Usamos cookies para medir visitas e anúncios. <a href="/politica-de-privacidade/">Política de privacidade</a></p><div><button type="button" class="btn btn-ghost" data-c="denied">Recusar</button><button type="button" class="btn btn-ink" data-c="granted">Aceitar</button></div>';
    document.body.appendChild(bar);
    bar.addEventListener('click',function(e){
      var v=e.target.getAttribute&&e.target.getAttribute('data-c'); if(!v)return;
      try{localStorage.setItem('ad_consent',v);}catch(err){}
      var s=v==='granted'?'granted':'denied';
      try{ if(window.gtag)gtag('consent','update',{ad_storage:s,analytics_storage:s,ad_user_data:s,ad_personalization:s}); }catch(err){}
      try{ if(window.fbq)fbq('consent',v==='granted'?'grant':'revoke'); }catch(err){}
      bar.remove();
    });
  }
})();
