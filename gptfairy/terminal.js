(()=>{'use strict';
const root=document.documentElement,defaults={enabled:true,boot:true,sound:true,split:true,motion:true,fairyName:''};let cfg={...defaults},booted=false,queued=false,lastMain=null,lastError='';
const el=(tag,cls,txt)=>{let n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n};
const remove=id=>document.getElementById(id)?.remove();
const findMain=()=>document.querySelector('main,[role="main"],#main');
function markRoot(){if(!root.classList.contains('cheng-hdd'))root.classList.add('cheng-hdd');if(root.classList.contains('cheng-no-motion')===cfg.motion)root.classList.toggle('cheng-no-motion',!cfg.motion);}
function fallback(){if(document.getElementById('cheng-fallback'))return;const n=el('div','','H.D.D. / THEME ACTIVE');n.id='cheng-fallback';n.setAttribute('aria-hidden','true');document.body.append(n);}
function screen(id){const n=el('section','cheng-screen');n.id=id;n.setAttribute('aria-hidden','true');const top=el('div','cheng-screen-top');top.append(el('b','','H.D.D.'),el('span','','辅助系统 / 01'));const glass=el('div','cheng-glass');const eye=el('div','cheng-eye');eye.append(el('i','cheng-orbit'),el('i','cheng-lens'),el('i','cheng-pupil'),el('i','cheng-glint'));glass.append(el('span','cheng-glass-code','CH. 01'),eye,el('span','cheng-glass-live','● LINK'));const foot=el('div','cheng-screen-foot');foot.append(el('strong','cheng-display-name',FairyIdentity.display(cfg.fairyName)),el('small','','AI / 01'),el('span','cheng-signal','待命'));n.append(top,glass,foot);return n;}
function boot(){if(booted)return;booted=true;if(!cfg.boot||!cfg.motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const n=el('div');n.id='cheng-boot';const field=el('div','cheng-boot-field');field.append(el('div','cheng-boot-mark','H.D.D.'),el('b','','空洞深潜系统'),el('small','','HOLLOW DEEP DIVE SYSTEM'));const load=el('div','cheng-load');load.append(el('i'));field.append(load,el('span','cheng-boot-status','辅助模块接入中 · '+FairyIdentity.display(cfg.fairyName)));const b=el('button','','跳过');b.type='button';b.addEventListener('click',()=>n.remove());n.append(field,b);document.body.append(n);setTimeout(()=>n.remove(),1900);}
const layoutIds = ['cheng-home', 'cheng-monitor', 'cheng-masthead', 'fairy-film-top', 'fairy-film-bottom'];
let composerElements = new Map();
const layoutObserver = new ResizeObserver(() => schedule());

function clearLayout() {
  layoutObserver.disconnect();
  lastMain?.classList.remove('cheng-conversation', 'cheng-split', 'cheng-homepage');
  lastMain?.removeAttribute('data-cheng-main');
  lastMain?.style.removeProperty('--fairy-right-edge');
  lastMain = null;
  layoutIds.forEach(remove);
}

function restore() {
  root.classList.remove('cheng-hdd', 'cheng-no-motion');
  clearLayout();
  ['cheng-archive', 'cheng-boot', 'cheng-fallback'].forEach(remove);
  updateComposerMarkers(new Map());
  document.querySelectorAll('[data-cheng-role], [data-fairy-nav], [data-fairy-label]').forEach(node => {
    for (const attribute of ['data-cheng-role', 'data-fairy-name', 'data-fairy-nav', 'data-fairy-label']) {
      node.removeAttribute(attribute);
    }
  });
}

function films(main) {
  const bounds = main.getBoundingClientRect();
  const left = Math.max(0, bounds.left);
  const right = Math.min(innerWidth, bounds.right);
  main.style.setProperty('--fairy-right-edge', Math.max(0, innerWidth - right) + 'px');
  for (const side of ['top', 'bottom']) {
    const id = 'fairy-film-' + side;
    let bar = document.getElementById(id);
    if (!bar) {
      bar = el('div', 'fairy-film');
      bar.id = id;
      bar.setAttribute('aria-hidden', 'true');
      document.body.append(bar);
    }
    bar.style.left = left + 'px';
    bar.style.width = Math.max(0, right - left) + 'px';
  }
}

function updateComposerMarkers(next) {
  for (const [node, markers] of composerElements) {
    for (const marker of markers) {
      if (!next.get(node)?.has(marker)) node.removeAttribute(marker);
    }
  }
  for (const [node, markers] of next) {
    for (const marker of markers) {
      if (!node.hasAttribute(marker)) node.setAttribute(marker, '');
    }
  }
  composerElements = next;
}

function markComposer(main) {
  const markers = new Map();
  const mark = (node, attribute) => {
    if (!markers.has(node)) markers.set(node, new Set());
    markers.get(node).add(attribute);
  };
  const prompt = document.querySelector('#prompt-textarea')
    || main.querySelector('[data-testid="composer-background"] [contenteditable="true"], [contenteditable="true"][role="textbox"]');
  if (prompt) {
    const form = prompt.closest('form');
    const surface = prompt.closest('[data-testid="composer-background"]')
      || form?.querySelector('[data-testid="composer-background"]')
      || prompt.closest('[class*="rounded-"]') || form || prompt.parentElement;
    mark(surface, 'data-fairy-surface');
    for (let node = prompt.parentElement; node && node !== surface && surface.contains(node); node = node.parentElement) {
      mark(node, 'data-fairy-composer');
    }
    if (form && form !== surface && form.contains(surface)) mark(form, 'data-fairy-shell');
    const dock = surface.closest('#thread-bottom-container, #thread-bottom, [data-testid="composer-footer"]');
    if (dock && dock !== surface) mark(dock, 'data-fairy-dock');
  }
  updateComposerMarkers(markers);
}
function mast(main){let n=document.getElementById('cheng-masthead');if(n?.parentElement===main)return;n?.remove();n=el('div');n.id='cheng-masthead';n.setAttribute('aria-hidden','true');const title=el('div','cheng-mast-title');title.append(el('b','','委托通讯'),el('small','','COMMISSION LINK'));const label=el('span','cheng-mast-label','● 已连接');n.append(title,label);main.prepend(n);}
const navNames=new Map([['新聊天','开始新委托'],['新建聊天','开始新委托'],['New chat','开始新委托'],['项目','委托'],['Projects','委托'],['搜索聊天','搜索委托'],['Search chats','搜索委托'],['聊天记录','委托档案'],['Chats','委托档案'],['ChatGPT','H.D.D.']]);
function styleNav(){const areas=document.querySelectorAll('header,nav,#stage-sidebar,#stage-slideover-sidebar,[data-testid="sidebar"]');for(const area of areas){for(const b of area.querySelectorAll('button,a,[role="button"]')){if(b.closest('[data-message-author-role],#cheng-controls')||b.matches('a[href^="/c/"]'))continue;const raw=(b.innerText||'').trim(),label=b.getAttribute('aria-label')||'',key=navNames.has(raw)?raw:label;const mapped=navNames.get(key);if(mapped){b.setAttribute('data-fairy-nav',mapped);for(const n of b.querySelectorAll('span,div'))if(n.childElementCount===0&&n.textContent.trim()===key)n.setAttribute('data-fairy-label',mapped);if(b.childElementCount===0&&raw===key)b.setAttribute('data-fairy-label',mapped);}else if(/^(菜单|Menu|Open sidebar|打开边栏|打开侧边栏)$/i.test(label||raw))b.setAttribute('data-fairy-nav','菜单');}}}
function reconcile() {
  queued = false;
  if (!cfg.enabled) {
    restore();
    return;
  }
  markRoot();
  boot();
  const main = findMain();
  if (main !== lastMain) {
    clearLayout();
    lastMain = main;
    if (main) layoutObserver.observe(main);
  }
  if (!main) {
    updateComposerMarkers(new Map());
    remove('cheng-archive');
    fallback();
    return;
  }
  remove('cheng-fallback');
  if (!main.hasAttribute('data-cheng-main')) main.setAttribute('data-cheng-main', '');
  mast(main);
  films(main);
  styleNav();
  markComposer(main);
  const name = FairyIdentity.display(cfg.fairyName);
  const msgs = main.querySelectorAll('[data-message-author-role], [data-testid^="conversation-turn-"] [data-author-role]');
  const home = !msgs.length && !/^\/c\//.test(location.pathname);
  main.classList.toggle('cheng-conversation', !home);
  main.classList.toggle('cheng-homepage', home);
  const split = !home && cfg.split && innerWidth >= 900 && main.clientWidth >= 700
    && !document.querySelector('[data-testid="canvas-panel"]');
  main.classList.toggle('cheng-split', split);

  const heading = [...main.querySelectorAll('h1')].find(node =>
    !node.closest('[data-message-author-role]') && node.getClientRects().length);
  let hero = document.getElementById('cheng-home');
  if (home && heading) {
    if (hero?.nextElementSibling !== heading) {
      hero?.remove();
      hero = screen('cheng-home');
      heading.before(hero);
    }
  } else {
    remove('cheng-home');
  }
let mon=document.getElementById('cheng-monitor');if(split){if(mon?.parentElement!==main){mon?.remove();mon=screen('cheng-monitor');main.append(mon);}}else remove('cheng-monitor');
for(const n of document.querySelectorAll('.cheng-display-name'))if(n.textContent!==name)n.textContent=name;const status=document.querySelector('.cheng-boot-status');if(status&&status.textContent!=='辅助模块接入中 · '+name)status.textContent='辅助模块接入中 · '+name;
const busy=!!document.querySelector('[data-testid="stop-button"],[data-testid="stop-generating-button"]');for(const s of [hero,mon])if(s?.isConnected&&s.dataset.state!=='speaking'){const st=busy?'active':'idle';if(s.dataset.state!==st){s.dataset.state=st;s.querySelector('.cheng-signal').textContent=busy?'解析中':'待命';}}
for(const m of msgs){const role=(m.getAttribute('data-message-author-role')||m.getAttribute('data-author-role'));if(['assistant','user'].includes(role)&&m.getAttribute('data-cheng-role')!==role)m.setAttribute('data-cheng-role',role);if(role==='assistant'&&m.getAttribute('data-fairy-name')!==name)m.setAttribute('data-fairy-name',name);else if(role!=='assistant'&&m.hasAttribute('data-fairy-name'))m.removeAttribute('data-fairy-name');}
for(const m of msgs){if((m.getAttribute('data-message-author-role')||m.getAttribute('data-author-role'))!=='assistant')continue;const palette=["#ff626d","#ffaa55","#ffe344","#81e879","#51e2e5","#78a9ff","#c99aff"];let i=0;for(const n of m.querySelectorAll('.markdown strong,.markdown mark,.markdown code:not(pre code)')){if(n.parentElement?.closest('strong,mark,code'))continue;const c=palette[i++%palette.length];if(n.style.getPropertyValue('--fairy-emphasis')!==c)n.style.setProperty('--fairy-emphasis',c);}}
const side=document.querySelector('#stage-sidebar,#stage-slideover-sidebar,[data-testid="sidebar"]');const nav=side?.querySelector('nav')||(side?.tagName==='NAV'?side:null);if(nav&&!nav.querySelector('#cheng-archive')){remove('cheng-archive');const a=el('div');a.id='cheng-archive';a.setAttribute('aria-hidden','true');a.append(el('small','','H.D.D. / ARCHIVE'),el('b','','委托档案'),el('span','','▰ ▰ ▰ ▰ ▰ ▰'));nav.prepend(a);}else if(!nav)remove('cheng-archive');}
const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(()=>{try{reconcile();lastError='';}catch(e){lastError=String(e?.message||e).slice(0,180);console.warn('[Fairy H.D.D.] Theme error:',e);}})}};const store=typeof chrome!=='undefined'?chrome.storage?.local:null;const apply=v=>{cfg={...defaults,...v};schedule()};if(store){store.get('chengSettings').then(v=>apply(v.chengSettings)).catch(schedule);chrome.storage.onChanged.addListener((v,a)=>{if(a==='local'&&v.chengSettings)apply(v.chengSettings.newValue)});}else schedule();new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['data-testid','data-message-author-role']});new MutationObserver(()=>{if(cfg.enabled&&!root.classList.contains('cheng-hdd'))schedule();}).observe(root,{attributes:true,attributeFilter:['class']});
if(typeof chrome!=='undefined'&&chrome.runtime?.onMessage)chrome.runtime.onMessage.addListener((msg,sender,reply)=>{if(msg?.type!=='fairy-theme-diagnostics')return;reply({enabled:!!cfg.enabled,active:root.classList.contains('cheng-hdd'),css:!!getComputedStyle(root).getPropertyValue('--ch-yellow').trim(),main:!!findMain(),composer:!!document.querySelector('#prompt-textarea,[data-testid="composer-background"], [contenteditable="true"][role="textbox"]'),error:lastError});});
addEventListener('resize',schedule,{passive:true});addEventListener('popstate',schedule);schedule();})();
