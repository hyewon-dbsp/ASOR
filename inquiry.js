/* ASOR 1:1 문의 공용 스크립트 — support.html / inquiry.html / inquiry-write.html
   로그인 없이 이름 + 숫자 4자리 비밀번호로 문의를 남기고 확인하는 데모입니다.
   서버가 없어서 새로 작성한 문의는 이 브라우저의 localStorage에만 저장됩니다. */
(()=>{
/* 자리표시용 예시 문의 (제목, 작성자, 작성일, 답변완료 여부) — 예시 문의의 확인용 비밀번호는 1234 */
const SAMPLE_PW='1234';
const SAMPLES=[
  ['정신과 예약 슬롯이 마감되면 다른 병원으로 연결되나요?','김**','2026.12.04',false],
  ['세무 보조 신청 시 필요한 서류가 궁금해요','이**','2026.12.03',false],
  ['공유 오피스 이용 시간 연장이 가능한가요?','박**','2026.12.02',true],
  ['계약서 검토 결과는 어떤 형식으로 받나요?','최**','2026.12.01',true],
  ['구독 결제일을 변경하고 싶어요','정**','2026.11.29',true],
  ['연재처와 재계약 전 검토도 포함되나요?','강**','2026.11.27',true],
  ['영수증(현금영수증) 발급 문의','조**','2026.11.25',true],
  ['공유 오피스 지점 추가 계획이 있나요?','윤**','2026.11.22',true],
  ['플랜 변경 시 남은 횟수는 어떻게 되나요?','장**','2026.11.20',true],
  ['제휴 병원 목록을 미리 볼 수 있을까요?','임**','2026.11.18',true],
  ['사업자 전환 상담도 받을 수 있나요?','한**','2026.11.15',true],
  ['어시스턴트 계약서도 검토 대상인가요?','서**','2026.11.10',true],
  ['구독 해지 후 환불 기준이 궁금합니다','신**','2026.11.08',true],
  ['공유 오피스에 태블릿 거치대가 있나요?','권**','2026.11.05',true],
  ['상담 가능한 시간대가 언제인가요?','황**','2026.11.03',true],
  ['종합소득세 신고 대행까지 포함되나요?','안**','2026.10.31',true],
  ['가족 계정 공유가 가능한가요?','송**','2026.10.28',true],
  ['예약한 진료를 취소하고 싶어요','류**','2026.10.25',true],
  ['결제 수단을 변경하려면 어떻게 하나요?','전**','2026.10.22',true],
  ['해외 플랫폼 계약서도 검토되나요?','홍**','2026.10.19',true],
  ['공유 오피스 주차가 가능한가요?','고**','2026.10.16',true],
  ['회원 정보 수정은 어디서 하나요?','문**','2026.10.13',true],
  ['단체(스튜디오) 구독 문의드립니다','양**','2026.10.10',true]
].map(d=>({title:d[0],name:d[1],date:d[2],done:d[3],pw:SAMPLE_PW,body:'',sample:true}));

const KEY='asor_inquiries';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mask=n=>{n=String(n).trim();return n.charAt(0)+'**'};
const today=()=>{const d=new Date(),p=v=>String(v).padStart(2,'0');return `${d.getFullYear()}.${p(d.getMonth()+1)}.${p(d.getDate())}`};

const all=()=>load().concat(SAMPLES);
const add=({name,pw,title,body})=>{const l=load();l.unshift({title,name,date:today(),done:false,pw,body});localStorage.setItem(KEY,JSON.stringify(l))};

const lock='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>';
const rows=(start,count)=>{const l=all(),n=l.length;return l.slice(start,start+count).map((d,i)=>{const k=start+i;
  return `<li class="inq-row is-link" tabindex="0" role="button" data-k="${k}" aria-label="${esc(d.title)} — 비공개 문의, 비밀번호 확인"><span class="c-no">${n-k}</span><span class="inq-title">${lock}<span>${esc(d.title)}</span></span><span class="c-au">${esc(mask(d.name))}</span><span class="c-dt">${d.date}</span><span class="c-st"><span class="badge ${d.done?'done':'wait'}">${d.done?'답변완료':'답변대기'}</span></span></li>`}).join('')};

/* ---------- 비밀번호 확인 모달 ---------- */
let dlg,cur=null,lastFocus=null;
const build=()=>{dlg=document.createElement('dialog');dlg.className='pw-modal';dlg.setAttribute('aria-labelledby','pwTitle');document.body.append(dlg);
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  dlg.addEventListener('close',()=>{if(lastFocus)lastFocus.focus()})};
const askView=()=>{dlg.innerHTML=`<form class="pw-box" novalidate>
    <h3 id="pwTitle">비밀번호 확인</h3>
    <p class="pw-desc">비공개 문의예요. 작성할 때 입력한<br>숫자 4자리 비밀번호를 입력해 주세요.</p>
    <input class="pw-input" type="password" inputmode="numeric" autocomplete="off" maxlength="4" aria-label="비밀번호 숫자 4자리" placeholder="••••">
    <p class="pw-err" role="alert"></p>
    <div class="pw-btns"><button type="button" class="btn btn-ghost btn-lg" data-close>취소</button><button type="submit" class="btn btn-blue btn-lg">확인</button></div>
  </form>`;
  const f=dlg.querySelector('form'),inp=f.querySelector('input'),err=f.querySelector('.pw-err');
  inp.addEventListener('input',()=>{inp.value=inp.value.replace(/\D/g,'').slice(0,4);err.textContent=''});
  f.querySelector('[data-close]').addEventListener('click',()=>dlg.close());
  f.addEventListener('submit',e=>{e.preventDefault();
    if(!/^\d{4}$/.test(inp.value)){err.textContent='숫자 4자리를 입력해 주세요.';inp.focus();return}
    if(inp.value!==cur.pw){err.textContent='비밀번호가 일치하지 않아요.';inp.select();return}
    detailView()});
  setTimeout(()=>inp.focus(),30)};
const detailView=()=>{const d=cur;dlg.innerHTML=`<div class="pw-box pw-detail">
    <span class="badge ${d.done?'done':'wait'}">${d.done?'답변완료':'답변대기'}</span>
    <h3 id="pwTitle">${esc(d.title)}</h3>
    <p class="pw-meta">${esc(mask(d.name))} · ${d.date}</p>
    <div class="pw-body">${d.body?esc(d.body).replace(/\n/g,'<br>'):'(예시 문의라 본문이 없어요.)'}</div>
    ${d.done?'<div class="pw-answer"><b>ASOR 답변</b><p>(자리표시) 답변 내용이 여기에 표시돼요.</p></div>':'<p class="pw-wait">담당자가 확인 후 영업일 기준 1~2일 안에 답변드려요.</p>'}
    <div class="pw-btns"><button type="button" class="btn btn-blue btn-lg" data-close>닫기</button></div>
  </div>`;
  dlg.querySelector('[data-close]').addEventListener('click',()=>dlg.close());
  dlg.querySelector('[data-close]').focus()};
const open=k=>{if(!dlg)build();cur=all()[k];if(!cur)return;lastFocus=document.activeElement;askView();dlg.showModal()};
const bind=list=>{list.addEventListener('click',e=>{const r=e.target.closest('.is-link');if(r)open(+r.dataset.k)});
  list.addEventListener('keydown',e=>{const r=e.target.closest('.is-link');if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();open(+r.dataset.k)}})};

window.ASOR_INQ={all,add,rows,bind,count:()=>all().length};
})();
