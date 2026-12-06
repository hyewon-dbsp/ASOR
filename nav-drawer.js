/* 모바일(600px 이하) 햄버거 버튼 + 오른쪽 서랍 메뉴. 모든 페이지가 헤더 바로 뒤에서 불러온다. */
(()=>{
const nav=document.querySelector('.nav'),navR=nav&&nav.querySelector('.nav-r');if(!navR)return;

/* 데스크톱: '회사 소개' → ABOUT / CI 드롭다운 */
const aboutLink=nav.querySelector('.nav-links a[href="about.html"]');
if(aboutLink){
  const page=location.pathname.split('/').pop().replace(/\.html$/,'')+'.html';
  const sub=[['about.html','ABOUT'],['ci.html','CI']];
  const cur=sub.some(([h])=>h===page);
  const dd=document.createElement('div');dd.className='nav-dd';
  dd.innerHTML=`<button type="button" class="nav-dd-btn${cur?' on':''}" aria-expanded="false" aria-controls="navDdMenu">회사 소개<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4.5 6 7.5l3-3"/></svg></button>
<div class="nav-dd-menu" id="navDdMenu">${sub.map(([h,t])=>`<a href="${h}"${h===page?' class="on" aria-current="page"':''}>${t}</a>`).join('')}</div>`;
  aboutLink.replaceWith(dd);
  const btn=dd.querySelector('.nav-dd-btn');
  const setDd=o=>{dd.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
  btn.addEventListener('click',e=>{e.stopPropagation();setDd(!dd.classList.contains('open'))});
  document.addEventListener('click',e=>{if(!dd.contains(e.target))setDd(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&dd.classList.contains('open')){setDd(false);btn.focus()}});
}

const css=`
.nav-dd{position:relative}
.nav-dd-btn{display:inline-flex;align-items:center;gap:6px;padding:0;border:0;background:none;font:inherit;font-size:15px;font-weight:600;color:#4b5563;cursor:pointer;transition:color .2s}
.nav-dd-btn.on{color:var(--ink)}
.nav-dd-btn:hover,.nav-dd.open .nav-dd-btn{color:var(--blue)}
.nav-dd-btn svg{width:12px;height:12px;transition:rotate .2s}
.nav-dd.open .nav-dd-btn svg{rotate:180deg}
.nav-dd-menu{position:absolute;top:calc(100% + 22px);left:50%;min-width:150px;padding:8px;background:#fff;border:1px solid #e5e7eb;border-radius:18px;box-shadow:0 18px 40px rgba(17,24,39,.1);translate:-50% 8px;opacity:0;visibility:hidden;transition:opacity .2s,translate .2s,visibility .2s}
.nav-dd.open .nav-dd-menu{opacity:1;visibility:visible;translate:-50% 0}
.nav-links .nav-dd-menu a{display:block;padding:11px 16px;border-radius:12px;font-size:14px;font-weight:700;letter-spacing:.02em;text-align:center}
.nav-links .nav-dd-menu a:hover{background:var(--sky2)}
@media (prefers-reduced-motion:reduce){.nav-dd-menu,.nav-dd-btn svg{transition:none}}
.nav-burger{display:none;width:44px;height:44px;margin-right:-10px;border:0;background:none;cursor:pointer;color:var(--ink);place-items:center}
.nav-burger svg{width:24px;height:24px}
.drw-dim{position:fixed;inset:0;z-index:90;background:rgba(15,26,51,.45);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s}
.drw{position:fixed;top:0;right:0;bottom:0;z-index:91;width:min(320px,86vw);background:#fff;display:flex;flex-direction:column;padding:16px 24px 28px;box-shadow:-20px 0 60px rgba(15,26,51,.18);translate:100% 0;visibility:hidden;transition:translate .35s cubic-bezier(.2,.75,.2,1),visibility .35s}
.drw-open .drw-dim{opacity:1;visibility:visible}
.drw-open .drw{translate:0 0;visibility:visible}
.drw-open{overflow:hidden}
.drw-top{display:flex;justify-content:space-between;align-items:center;height:56px}
.drw-brand{font-size:24px;font-weight:900;letter-spacing:-.04em;color:var(--ink)}
.drw-x{width:44px;height:44px;margin-right:-10px;border:0;background:none;cursor:pointer;color:#6b7280;display:grid;place-items:center}
.drw-x svg{width:22px;height:22px}
.drw-links{list-style:none;margin-top:24px;border-top:1px solid #e5e7eb}
.drw-links a{display:flex;justify-content:space-between;align-items:center;padding:20px 4px;border-bottom:1px solid #e5e7eb;font-size:19px;font-weight:800;letter-spacing:-.03em;color:#111827}
.drw-links a::after{content:"→";font-weight:500;color:#9ca3af}
.drw-links a.on{color:var(--blue)}
.drw-links a.on::after{color:var(--blue)}
.drw .btn{margin-top:auto;justify-content:center;width:100%}
@media (max-width:600px){
  .nav-in{display:flex;justify-content:space-between}
  .nav-cta{display:none}
  .nav-burger{display:grid}
}
@media (prefers-reduced-motion:reduce){.drw,.drw-dim{transition:none}}
`;
document.head.insertAdjacentHTML('beforeend','<style>'+css+'</style>');

/* 메뉴 목록은 기존 헤더 링크에서 가져온다 */
const items=[...nav.querySelectorAll('.nav-links a')].map(a=>`<li><a href="${a.getAttribute('href')}"${a.classList.contains('on')?' class="on" aria-current="page"':''}>${a.textContent}</a></li>`).join('');
const cta=nav.querySelector('.nav-cta');

const burger=document.createElement('button');
burger.className='nav-burger';burger.type='button';
burger.setAttribute('aria-label','메뉴 열기');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-controls','asorDrawer');
burger.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
navR.appendChild(burger);

document.body.insertAdjacentHTML('beforeend',`
<div class="drw-dim" data-close></div>
<aside class="drw" id="asorDrawer" aria-label="전체 메뉴" aria-hidden="true">
  <div class="drw-top">
    <a href="index.html" class="drw-brand">ASOR</a>
    <button type="button" class="drw-x" data-close aria-label="메뉴 닫기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
  </div>
  <ul class="drw-links">${items}</ul>
  <a href="${cta?cta.getAttribute('href'):'subscribe.html'}" class="btn btn-blue btn-lg">구독하기</a>
</aside>`);

const root=document.documentElement,drw=document.getElementById('asorDrawer');
const set=open=>{
  root.classList.toggle('drw-open',open);
  burger.setAttribute('aria-expanded',open);drw.setAttribute('aria-hidden',!open);
  if(open)drw.querySelector('.drw-x').focus();else burger.focus({preventScroll:true});
};
burger.addEventListener('click',()=>set(true));
document.querySelectorAll('[data-close]').forEach(el=>el.addEventListener('click',()=>set(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('drw-open'))set(false)});
matchMedia('(max-width:600px)').addEventListener('change',e=>{if(!e.matches&&root.classList.contains('drw-open'))set(false)});
})();
