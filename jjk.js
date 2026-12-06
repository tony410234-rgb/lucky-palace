/* 태율랜드 · 추억의 오락실 「짱깸뽀」 (가위바위보 메달 게임기 재현 · 그림/소리 모두 직접 제작) */
(()=>{
const $=id=>document.getElementById(id);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const A=()=>window.TL_API;
const fmt=n=>Math.round(n).toLocaleString('en-US');
const short=n=>{n=Math.round(n);if(n>=1e8)return(+(n/1e8).toFixed(1))+'억';if(n>=1e4)return(+(n/1e4).toFixed(1))+'만';return n.toLocaleString()};
const tone=(...a)=>{try{A().AUDIO.tone(...a)}catch(e){}};
const sfx=(k,...x)=>{try{A().sfx(k,...x)}catch(e){}};
const say=(t,w='jk')=>{try{A().speak(t,w)}catch(e){}};
const bal=()=>A().S.bal;
function setBal(v){A().S.bal=v;A().save();A().renderBal&&A().renderBal()}

/* ---------- 그림 ---------- */
const SK='#ffd9b3',OL='#6a3a1a';
const HAND={
 r:`<svg viewBox="0 0 100 100"><g stroke="${OL}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path d="M24 48q0-16 15-18h27q15 2 15 18v18q0 20-21 22H42q-18-1-18-22z" fill="${SK}"/><path d="M39 31v20M53 30v21M67 31v20" fill="none"/><path d="M22 58q8-9 24-6q6 6-1 12H26z" fill="#ffc994"/></g><path d="M34 40q4-4 10-3" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/></svg>`,
 s:`<svg viewBox="0 0 100 100"><g stroke="${OL}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path d="M38 54L27 14q-2-8 5-9.5t9 6.5l9 38z" fill="${SK}"/><path d="M52 52L59 11q1.5-8 8.5-6.5T73 12l-7 40z" fill="${SK}"/><path d="M25 58q0-10 11-10h32q11 0 11 11v12q0 18-19 18H43q-18 0-18-18z" fill="${SK}"/><path d="M44 50v16M58 50v16" fill="none"/><path d="M23 64q9-8 24-5q5 6-2 11H27z" fill="#ffc994"/></g></svg>`,
 p:`<svg viewBox="0 0 100 100"><g stroke="${OL}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" fill="${SK}"><path d="M30 50L27 14q0-6 5.5-6t6.5 6l3 34z"/><path d="M43 46L44 8q0-6 6-6t6 6l-1 38z"/><path d="M57 47L62 12q1-6 7-5.5t5 6.5l-5 36z"/><path d="M70 52L80 26q2.5-5.5 7.5-3.5t3 7.5L80 60z"/><path d="M27 54q0-10 10-10h30q12 0 12 13v13q0 20-24 20q-28 0-28-22z"/><path d="M27 62Q14 52 10 44q-2-6 3.5-7.5T22 40l10 12z"/></g></svg>`};
const NAMEH={s:'가위',r:'바위',p:'보'};
const BEATS={s:'p',r:'s',p:'r'};
/* 짱깸이 (기계 캐릭터) */
const FACE=m=>{const eyes={idle:`<circle cx="38" cy="46" r="7" fill="#7affd4"/><circle cx="72" cy="46" r="7" fill="#7affd4"/>`,think:`<path d="M30 46q8-10 16 0M64 46q8-10 16 0" stroke="#7affd4" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  sad:`<path d="M30 42l14 6M80 42l-14 6" stroke="#7ab8ff" stroke-width="5" stroke-linecap="round"/><path d="M36 52v10M74 52v10" stroke="#7ab8ff" stroke-width="3" stroke-dasharray="3 3"/>`,laugh:`<path d="M30 48l8-6 8 6M64 48l8-6 8 6" stroke="#ffe36a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  wow:`<circle cx="38" cy="46" r="9" fill="none" stroke="#ff8ad8" stroke-width="5"/><circle cx="72" cy="46" r="9" fill="none" stroke="#ff8ad8" stroke-width="5"/>`}[m];
 const mouth={idle:`<path d="M42 66q13 10 26 0" stroke="#7affd4" stroke-width="5" fill="none" stroke-linecap="round"/>`,think:`<path d="M44 68h22" stroke="#7affd4" stroke-width="5" stroke-linecap="round"/>`,
  sad:`<path d="M42 72q13-10 26 0" stroke="#7ab8ff" stroke-width="5" fill="none" stroke-linecap="round"/>`,laugh:`<path d="M38 62h34q-2 16-17 16T38 62z" fill="#ffe36a"/><path d="M50 70q5 6 10 0" fill="#ff6a8a"/>`,
  wow:`<ellipse cx="55" cy="70" rx="8" ry="10" fill="#ff8ad8"/>`}[m];
 return `<svg viewBox="0 0 110 110"><line x1="55" y1="14" x2="55" y2="4" stroke="#c0c8d8" stroke-width="4"/><circle cx="55" cy="5" r="5" fill="${m==='laugh'?'#ffe36a':m==='sad'?'#7ab8ff':'#ff4f6a'}"/>
 <rect x="8" y="14" width="94" height="84" rx="22" fill="#d8dde8" stroke="#5a6278" stroke-width="4"/><rect x="16" y="22" width="78" height="66" rx="16" fill="#101826" stroke="#2a3448" stroke-width="3"/>
 <rect x="0" y="44" width="10" height="22" rx="4" fill="#ff4f6a" stroke="#5a6278" stroke-width="3"/><rect x="100" y="44" width="10" height="22" rx="4" fill="#ff4f6a" stroke="#5a6278" stroke-width="3"/>${eyes}${mouth}
 <ellipse cx="24" cy="66" rx="6" ry="3.5" fill="#ff6a9a" opacity=".55"/><ellipse cx="86" cy="66" rx="6" ry="3.5" fill="#ff6a9a" opacity=".55"/><path d="M22 28q6-4 14-3" stroke="#fff" stroke-width="3" opacity=".25" fill="none" stroke-linecap="round"/></svg>`};
const MEDAL=`<svg viewBox="0 0 40 40"><defs><radialGradient id="mg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#ffd34d"/><stop offset="1" stop-color="#c88a00"/></radialGradient></defs><circle cx="20" cy="20" r="18" fill="url(#mg)" stroke="#8a5a00" stroke-width="2.5"/><circle cx="20" cy="20" r="12.5" fill="none" stroke="#fff6c0" stroke-width="2" opacity=".8"/><text x="20" y="25" text-anchor="middle" font-size="13" font-weight="900" font-family="Arial" fill="#9a6400">TL</text><path d="M9 13q4-6 11-7" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".8"/></svg>`;
const URL_=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
let MPNG=null;const mU=()=>MPNG||URL_(MEDAL);
(()=>{try{const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=72;c.getContext('2d').drawImage(im,0,0,72,72);MPNG=c.toDataURL('image/png')}catch(e){}};im.src=URL_(MEDAL)}catch(e){}})();

/* ---------- 배당 램프 (16개 원형) ---------- */
const RING=[1,2,1,4,1,2,7,1,2,1,4,1,20,2,1,7];
const PAYW=[[1,.53],[2,.40],[4,.05],[7,.013],[20,.007]];
const pickPay=()=>{let r=Math.random();for(const [v,w] of PAYW){if((r-=w)<0)return v}return 1};
/* 한 판 결과: 이김 30% · 비김 23% · 짐 47% (비기면 다시 하기라서 실제 승률은 약 39%) */
let FJ=null,RL=1;/* 관리자 예약 · 이번 판 행운 */
const jkL=()=>1;/* 짱깸뽀는 흐름 조절 없음 */
const jkWin=()=>{try{const v=+A().S.jkWin;return v>0?Math.max(.1,Math.min(.95,v)):.51}catch(e){return .51}};
/* 행운이 높을수록 높은 배수 쪽으로 (1배↓ 2배↑ 4·7·20배↑↑) */
const luckW=(W,L)=>{const k=Math.min(5,L),m=W.map(([v,w])=>[v,w*(v===1?Math.pow(k,-.7):v===2?Math.pow(k,.4):Math.pow(k,1.05))]);const t=m.reduce((a,x)=>a+x[1],0);return m.map(([v,w])=>[v,w/t])};
const outcome=(dbl)=>{if(!dbl&&FJ&&FJ!=='fev'){const f=FJ;if(f==='lose'){FJ=null;return 'l'}if(f==='win')FJ=null;return 'w'}
 const r=Math.random();if(dbl)return r<1/3?'w':r<2/3?'d':'l';const pw=.75*jkWin();return r<pw?'w':r<pw+.25?'d':'l'};
/* 피버 중 배당 · 연승 럭키 배당 */
const FEVW=[[2,.55],[4,.32],[7,.10],[20,.03]],LUCKW=[[2,.70],[4,.22],[7,.06],[20,.02]];
const pickW=W=>{let r=Math.random();for(const [v,w] of W){if((r-=w)<0)return v}return W[0][0]};

/* ---------- 화면 ---------- */
let trayAmt=0,collecting=false,ui=null,cred=0,unit=1000,win=0,busy=false,dbl=0,phase='idle',mode='idle',fever=0,streak=0,lucky=false;
const UNITS=[1000,5000,10000,50000];
function css(){const s=document.createElement('style');s.textContent=`
#jk{position:fixed;inset:0;z-index:72;display:none;background:radial-gradient(ellipse at 50% 0%,#5a4a6a,#1a1420 70%);overflow:auto;font-family:'Black Han Sans',Jua,sans-serif;color:#fff;user-select:none}
#jk.on{display:block}
.jkfevb{position:absolute;right:10px;top:8px;z-index:3;display:none;font:900 13px Arial;color:#fff;padding:3px 10px;border-radius:20px;background:linear-gradient(90deg,#ff3a8a,#ffb02a,#3ad0ff,#b06aff);background-size:300% 100%;animation:jkfg 1s linear infinite;border:2px solid #fff;box-shadow:0 0 12px #ff6ad8}
.jkcab.fev .jkfevb{display:block}@keyframes jkfg{to{background-position:300% 0}}
.jkcab.fev .jkpanel{animation:jkfp .5s steps(1) infinite}@keyframes jkfp{0%{box-shadow:0 0 0 3px #ff3a8a,0 0 26px #ff3a8a}25%{box-shadow:0 0 0 3px #ffd34d,0 0 26px #ffd34d}50%{box-shadow:0 0 0 3px #3ad0ff,0 0 26px #3ad0ff}75%{box-shadow:0 0 0 3px #7aff6a,0 0 26px #7aff6a}}
.jkstr{position:absolute;left:10px;top:8px;z-index:3;display:none;font:900 13px Arial;color:#fff;padding:3px 10px;border-radius:20px;background:linear-gradient(#ff8a2a,#e0302a);border:2px solid #fff6c0}.jkstr.on{display:block;animation:jkpop2 .4s cubic-bezier(.2,1.8,.4,1)}@keyframes jkpop2{from{transform:scale(0)}}
.jkldr{display:none;width:100%;gap:4px}.jkldr.on{display:flex}.jkldr i{flex:1;font-style:normal;text-align:center;font:900 clamp(12px,4cqw,17px) Arial;color:#7a6a3a;background:#1a1408;border:2px solid #3a2a10;border-radius:8px;padding:4px 0}
.jkldr i.done{color:#3a1a00;background:linear-gradient(#fff6c0,#ffb000);border-color:#fff;box-shadow:0 0 10px #ffcc33}.jkldr i.nx{color:#fff;border-color:#ff6ab8;animation:jkblink .5s steps(1) infinite}body.jkon{overflow:hidden}
.jkcab{position:relative;width:min(470px,100vw);margin:0 auto;padding:8px 8px 16px;container-type:inline-size}
.jktop{display:flex;align-items:center;gap:6px;margin-bottom:8px}.jktop button{background:#0008;border:2px solid #ffd76a;color:#fff;font:400 14px 'Black Han Sans',sans-serif;padding:5px 12px;border-radius:12px}
.jkbal{margin-left:auto;background:#000a;border:2px solid #ffd76a;border-radius:14px;padding:4px 12px;font:900 15px Arial;color:#ffe36a}
/* 캐비닛 */
.jkhood{background:linear-gradient(#55555e,#3a3a42);border-radius:14px 14px 0 0;padding:10px 10px 0;box-shadow:0 10px 30px #000a;position:relative}
.jkhood::before{content:'';position:absolute;left:-6px;right:-6px;top:-6px;height:16px;border-radius:8px;background:linear-gradient(#6a6a74,#45454e);box-shadow:0 3px 6px #0006}
.jkhood,.jklow{background-image:radial-gradient(#ffffff10 1px,transparent 1.2px),linear-gradient(#55555e,#3a3a42);background-size:5px 5px,100% 100%}
.jkpanel{position:relative;background:linear-gradient(160deg,#2a5af0,#1636c0 60%,#0f2a9a);border-radius:6px;padding:8px 8px 8px;border:3px solid #0a1a60;display:flex;flex-direction:column;gap:6px;align-items:center;box-shadow:inset 0 0 0 2px #5a8aff55}
.jkpanel .sc{position:absolute;width:9px;height:9px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff,#9a9aa8 60%,#55555e);box-shadow:0 1px 2px #000a}
.jkwheel{flex:none;width:96%;position:relative}
.jkwheel svg{width:100%;display:block;overflow:visible}.jkwv{position:relative}.jkwv .jkov,#jkled{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}.jkwv .jkov{overflow:visible;will-change:transform}#jkled{will-change:transform}
.jkttl{display:block;text-align:center;margin:-2px 0 4px;font:400 clamp(22px,8.4cqw,38px) 'Black Han Sans',sans-serif;color:#ff2a3a;-webkit-text-stroke:1.5px #fff;text-shadow:0 3px 0 #800010;letter-spacing:.02em;}.jkttl small{font:400 11px Jua,sans-serif;color:#fff;-webkit-text-stroke:0;text-shadow:none;margin-left:6px;vertical-align:middle}
.ws{transition:fill .05s}.ws.on{fill:#fff36a!important;stroke:#fff8b0;stroke-width:2.2px}.ws.fin{animation:jkfin .25s steps(1) infinite}@keyframes jkfin{50%{fill:#ff9a2a}}
.wl{transition:fill .1s}.wl.on{animation:jkres .3s steps(1) infinite}@keyframes jkres{50%{filter:brightness(1.7) drop-shadow(0 0 4px #fff)}}
.whi circle{transition:filter .1s}.whi.on circle{filter:brightness(1.4) drop-shadow(0 0 5px #fff)}
.dt{fill:#2a5a34}.dt.on{fill:#ff3a3a;stroke:#ff2a2a66;stroke-width:1.6px}
/* 동전기 */
.jkside{width:100%;display:flex;gap:5px;align-items:stretch}
.jkmech{position:relative;background:linear-gradient(90deg,#9a9aa4,#e8e8ee 30%,#c8c8d0 60%,#8a8a94);border-radius:6px;border:2px solid #55555e;padding:4px 3px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;flex:0 0 17%;cursor:pointer;box-shadow:inset 0 0 0 2px #fff6,0 3px 6px #0008}
.jkmech:active{filter:brightness(.92)}
.jkmech .cslot{width:56%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 40% 35%,#f4f4f8,#a8a8b2);border:2px solid #6a6a74;position:relative}
.jkmech .cslot::after{content:'';position:absolute;left:44%;top:12%;width:12%;height:76%;background:#111;border-radius:3px;box-shadow:inset 0 0 3px #000}
.jkmech .lbl{background:#bcbcc6;border:1px solid #6a6a74;border-radius:3px;font:900 9px Arial;color:#55555e;padding:1px 4px;letter-spacing:.1em}
.jkmech .knob{width:30%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff,#9a9aa4);border:2px solid #6a6a74}
.jkmech .ret{width:14%;height:34px;background:#222;border-radius:3px;box-shadow:inset 0 0 4px #000}
.jkmech b{font:400 10px 'Black Han Sans',sans-serif;color:#3a3a44;text-align:center;line-height:1.1}
.jkmech .coin{position:absolute;left:50%;top:6%;width:30%;aspect-ratio:1;margin-left:-15%;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff6c0,#e0a020);border:2px solid #8a5a00;opacity:0}
.jkmech .coin.in{animation:jkcoin .35s ease-in}@keyframes jkcoin{0%{opacity:1;transform:translateY(-30px) rotateY(0)}80%{opacity:1;transform:translateY(8px) rotateY(80deg)}100%{opacity:0;transform:translateY(10px) rotateY(90deg)}}
.jkstk{align-self:center;flex:0 0 15%;aspect-ratio:1;border-radius:50%;background:#fff;border:2px solid #1a3fd0;display:grid;place-items:center;text-align:center;color:#1a3fd0;font:900 clamp(9px,2.8cqw,13px) Arial;line-height:1;box-shadow:0 2px 4px #0006;cursor:pointer}
.jkstk small{display:block;font:400 8px Jua,sans-serif;color:#1a3fd0;margin-top:2px}
.jkx5{flex:0 0 12%;font-size:12px!important;line-height:1.1;border:0;border-radius:8px;background:linear-gradient(#ffe36a,#e0a010);color:#5a2a00;font:400 13px 'Black Han Sans',sans-serif;padding:6px 0;box-shadow:0 3px 0 #8a5a00}
.jkled{flex:1;background:#000;border:2px solid #0a1a60;border-radius:6px;padding:2px 6px;text-align:right;position:relative}
.jkled small{position:absolute;left:5px;top:2px;font:400 9px Jua,sans-serif;color:#ff8a8a}
.jkled b{display:block;font:900 clamp(18px,6cqw,26px) 'Courier New',monospace;color:#ff2a2a;text-shadow:0 0 8px #f00;margin-top:6px}
.jkled em{display:block;font-style:normal;font:400 9px Jua,sans-serif;color:#ffb0b0}
.jkmsg{margin-top:6px;background:#000;border:2px solid #0a1a60;border-radius:5px;padding:3px 0;overflow:hidden;white-space:nowrap}
.jkmsg span{display:inline-block;font:900 clamp(12px,4cqw,18px) 'Courier New',monospace;color:#ff3a3a;text-shadow:0 0 8px #ff2a2a;padding-left:100%;animation:jkscroll 7s linear infinite;will-change:transform}
.jkmsg.st span{padding-left:0;animation:jkblink .5s steps(1) infinite;display:block;text-align:center}@keyframes jkscroll{to{transform:translateX(-100%)}}@keyframes jkblink{50%{opacity:.3}}
/* 버튼 단 */
.jkdeck{background:linear-gradient(#2a5af0,#1636c0);margin:0 -10px;padding:10px 14px 30px;border-top:3px solid #0a1a60;border-bottom:6px solid #0a1a60;display:flex;justify-content:space-around;gap:10px;box-shadow:0 6px 10px #0008}
.jkbt{position:relative;flex:0 0 26%;aspect-ratio:1.25;border-radius:50% 50% 46% 46%/60% 60% 40% 40%;border:3px solid #c8c8d8;background:radial-gradient(ellipse at 50% 30%,#ffffffee,#e8eef8aa 40%,#b8c4dcbb 75%,#8a96b0);box-shadow:0 6px 0 #6a7088,0 9px 8px #0008,inset 0 -6px 10px #fff8;display:grid;place-items:center;transition:transform .05s}
.jkbt img{width:52%;filter:drop-shadow(0 2px 2px #0004)}
.jkbt b{position:absolute;bottom:-24px;left:0;right:0;text-align:center;font:400 15px 'Black Han Sans',sans-serif;color:#fff;text-shadow:0 2px 0 #0a1a60}
.jkbt:active,.jkbt.pr{transform:translateY(5px);box-shadow:0 1px 0 #6a7088,0 3px 4px #0008,inset 0 -6px 10px #fff8}
.jkbt:disabled{filter:brightness(.6) saturate(.5)}
.jkbt.blink{animation:jkbt .7s ease-in-out infinite}@keyframes jkbt{50%{box-shadow:0 6px 0 #6a7088,0 0 20px 6px #fff,inset 0 -6px 10px #fff8;background:radial-gradient(ellipse at 50% 30%,#fff,#fff8c0 45%,#ffd34d99 75%,#d0a020)}}
.jklow{padding:12px 12px 14px;border-radius:0 0 12px 12px;box-shadow:0 14px 30px #000a}
.jkopt{display:flex;gap:8px}.jkopt button{flex:1;border:0;border-radius:12px;padding:11px 4px;font:400 16px 'Black Han Sans',sans-serif;color:#fff;box-shadow:0 4px 0 #000}
.jkopt .dbl{background:linear-gradient(#ff6ab8,#c0357e)}.jkopt .take{background:linear-gradient(#3ad06a,#1a8a3a)}.jkopt .out{background:linear-gradient(#6a6a8a,#3a3a5a)}
.jkopt button:disabled{filter:grayscale(1) brightness(.55)}
.jkbot{display:flex;align-items:flex-end;gap:10px;margin-top:14px}
.jkgrill{display:flex;flex-direction:column;gap:6px;width:22%;padding-bottom:6px}.jkgrill i{height:5px;border-radius:3px;background:#111;box-shadow:inset 0 1px 2px #000}
.jkgrill i:nth-child(odd){margin-left:6%}
.jkunit{flex:1;display:flex;gap:4px;flex-wrap:wrap;justify-content:center;align-self:center}.jkunit button{border:2px solid #555;background:#222;color:#aaa;border-radius:8px;font:900 11px Arial;padding:4px 7px}.jkunit button.on{background:#ffd34d;color:#3a1a00;border-color:#fff}
.jktray{width:42%;height:76px;border-radius:6px;background:linear-gradient(#050505,#1a1a1a);border:3px solid #222;box-shadow:inset 0 8px 12px #000;position:relative;overflow:hidden}
.jktray::before{content:'메달';position:absolute;right:6px;top:3px;font:400 10px Jua,sans-serif;color:#555}
.jkmd{position:absolute;width:24px;height:24px}
.jktray.ready{cursor:pointer;border-color:#ffd34d;animation:jktr .8s ease-in-out infinite}@keyframes jktr{50%{box-shadow:inset 0 8px 12px #000,0 0 0 3px #ffd34d,0 0 24px 6px #ffcc33}}
.jktrl{position:absolute;left:0;right:0;bottom:4px;z-index:2;text-align:center;font:400 13px 'Black Han Sans',sans-serif;color:#3a1a00;pointer-events:none;display:none}.jktrl b{background:linear-gradient(#fff6c0,#ffc62a);border:2px solid #fff;border-radius:12px;padding:2px 8px;box-shadow:0 2px 6px #000a;display:inline-block;animation:jkbob2 .6s ease-in-out infinite alternate}@keyframes jkbob2{to{transform:translateY(-3px)}}
.jktray.ready .jktrl{display:block}
.jkfly{position:fixed;width:26px;height:26px;z-index:90;pointer-events:none}
.jkbal.hit{animation:jkbh .25s}@keyframes jkbh{50%{transform:scale(1.15);box-shadow:0 0 18px #ffd34d}}
.jkinfo{margin-top:10px;font:400 12px Jua,sans-serif;color:#d8c0e8;text-align:center;line-height:1.5}
.c-jk{background:radial-gradient(circle at 50% 30%,#6a9aff,#1636c0 55%,#0a1450)}
.jkhero{width:62%!important}.jkhero svg{width:100%;display:block}`;document.head.appendChild(s)}

/* ---------- 원판 SVG ---------- */
const CX=100,CY=100,N=RING.length;
const pt=(r,deg)=>{const a=(deg-90)*Math.PI/180;return [CX+r*Math.cos(a),CY+r*Math.sin(a)]};
const sector=(r1,r2,a1,a2)=>{const [x1,y1]=pt(r2,a1),[x2,y2]=pt(r2,a2),[x3,y3]=pt(r1,a2),[x4,y4]=pt(r1,a1),l=(a2-a1)>180?1:0;
 return `M${x1.toFixed(2)} ${y1.toFixed(2)}A${r2} ${r2} 0 ${l} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}L${x3.toFixed(2)} ${y3.toFixed(2)}A${r1} ${r1} 0 ${l} 0 ${x4.toFixed(2)} ${y4.toFixed(2)}Z`};
const arcP=(r,a1,a2,rev)=>{const [x1,y1]=pt(r,rev?a2:a1),[x2,y2]=pt(r,rev?a1:a2);return `M${x1.toFixed(2)} ${y1.toFixed(2)}A${r} ${r} 0 0 ${rev?0:1} ${x2.toFixed(2)} ${y2.toFixed(2)}`};
const DOTG=[];/* 점 좌표 */
const LG=23,LS=5.25,IDX={};for(let j=0;j<LG;j++)for(let i=0;i<LG;i++){const x=(i-11)*LS,y=(j-11)*LS;if(x*x+y*y<=59*59){IDX[i+','+j]=DOTG.length;DOTG.push([x,y])}}
function wheelSVG(){
 const RES=[['w',292,346,'이겼다','#e8203a','#fff'],['w',14,68,'이겼다','#e8203a','#fff'],['d',112,166,'비겼다','#ffe23a','#e8203a'],['l',194,248,'졌다','#ffe23a','#e8203a']];
 const HI=[['s',0,'#e8203a'],['p',90,'#2a6ae0'],['r',270,'#ffd23a']];
 let s=`<svg viewBox="-4 -4 208 208"><defs><filter id="jkglow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="jkdot" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation=".9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
 <circle cx="100" cy="100" r="100" fill="#8ee07a" stroke="#0a1a60" stroke-width="2"/>`;let ov='';
 /* 번개 무늬 */
 for(let k=0;k<12;k++){const a=k*30+15;const [x1,y1]=pt(98.5,a-2),[x2,y2]=pt(93,a+2),[x3,y3]=pt(89.5,a-1.5),[x4,y4]=pt(84.5,a+2);s+=`<path d="M${x1} ${y1}L${x2} ${y2}L${x3} ${y3}L${x4} ${y4}" stroke="#fff" stroke-width="2" fill="none" opacity=".75"/>`}
 RES.forEach(([k,a1,a2,t,bg,fg],n)=>{const bot=a1>90&&a2<270;s+=`<g class="wl" data-r="${k}"><path d="${sector(84,99,a1,a2)}" fill="${bg}" stroke="#fff" stroke-width="1.5"/><path id="jka${n}" d="${arcP(bot?98.6:86.5,a1,a2,bot)}" fill="none"/>
  <text font-family="'Black Han Sans',sans-serif" font-size="14" fill="${fg}" stroke="${k==='w'?'#800010':'#a00010'}" stroke-width="${k==='w'?.25:.6}" letter-spacing="1"><textPath href="#jka${n}" startOffset="50%" text-anchor="middle">${t}</textPath></text></g>`});
 HI.forEach(([k,a,c])=>{const [x,y]=pt(91.5,a);s+=`<g class="whi" data-h="${k}"><circle cx="${x}" cy="${y}" r="8.5" fill="${c}" stroke="#fff" stroke-width="2.5"/><image href="${URL_(HAND[k])}" x="${x-7}" y="${y-7}" width="14" height="14"/></g>`});
 /* 숫자 링 */
 s+=`<circle cx="100" cy="100" r="83" fill="#fff" stroke="#0a1a60" stroke-width="1.5"/>`;
 for(let i=0;i<N;i++){const a1=i*360/N-360/N/2,a2=a1+360/N,v=RING[i];
  s+=`<path d="${sector(65.5,82.5,a1+.6,a2-.6)}" fill="${i%2?'#f6f6ee':'#2fb04a'}"/>`;
  ov+=`<path class="ws" data-i="${i}" d="${sector(65.5,82.5,a1+.6,a2-.6)}" fill="#0000"/>
  <text transform="rotate(${i*360/N} 100 100)" x="100" y="${100-69.5}" text-anchor="middle" font-family="Arial Black,Arial" font-weight="900" font-style="italic" font-size="${v>=20?10:12}" fill="#e8203a" stroke="#fff" stroke-width=".8" pointer-events="none">${v}</text>`}
 /* 가운데 LED */
 s+=`<circle cx="100" cy="100" r="65" fill="#c8ccd8" stroke="#0a1a60" stroke-width="1.5"/><circle cx="100" cy="100" r="62.5" fill="#0c3218"/>`;
 
 s+=`</svg>`;
 return `<div class="jkwv">${s}<canvas id="jkled"></canvas><svg class="jkov" viewBox="-4 -4 208 208">${ov}<ellipse cx="80" cy="70" rx="24" ry="8" fill="#fff" opacity=".07" transform="rotate(-30 86 76)"/></svg></div>`}
/* 손 모양을 점 그림으로 변환 */
const DOTS={};
function rasterHands(){for(const k of ['s','r','p']){const im=new Image();im.onload=()=>{try{const c=document.createElement('canvas');c.width=c.height=200;const g=c.getContext('2d');g.drawImage(im,0,0,200,200);const d=g.getImageData(0,0,200,200).data;
  const dark=(x,y)=>{if(x<0||y<0||x>199||y>199)return false;const o=(y*200+x)*4;return d[o+3]>120&&d[o]+d[o+1]+d[o+2]<330};
  const set=new Set();DOTG.forEach(([x,y],n)=>{if(Math.abs(x)>48||Math.abs(y)>48)return;const px=Math.round((x+48)/96*200),py=Math.round((y+48)/96*200);let hit=false;for(let dy=-2;dy<=2&&!hit;dy+=2)for(let dx=-2;dx<=2;dx+=2)if(dark(px+dx,py+dy)){hit=true;break}if(hit)set.add(n)});DOTS[k]=set}catch(e){}};
  im.src=URL_(HAND[k].replace(/stroke-width="3.5"/g,'stroke-width="5"'))}}

function build(){css();rasterHands();const el=document.createElement('div');el.id='jk';
 const scr=[[1,1],[1,0],[0,1],[0,0]].map(([r,b])=>`<i class="sc" style="${r?'right':'left'}:4px;${b?'bottom':'top'}:4px"></i>`).join('');
 el.innerHTML=`<div class="jkcab">
 <div class="jktop"><button id="jkback">‹ 나가기</button><button id="jksnd">소리</button><div class="jkbal">G <span id="jkbal">0</span></div></div>
 <div class="jkhood"><div class="jkpanel">${scr}<b class="jkfevb">FEVER <span id="jkfevn">5</span></b><b class="jkstr" id="jkstr">0연승</b>
  <div class="jkwheel"><div class="jkttl">짱깸뽀<small>메달 게임</small></div>${wheelSVG()}</div>
  <div class="jkside">
   <div class="jkmech" id="jkins"><span class="coin" id="jkcoin"></span><div class="cslot"></div><b>동전<br>넣기</b></div>
   <div class="jkstk" id="jkstk"><div><span id="jkunv">1,000</span><small>원 전용</small></div></div>
   <button class="jkx5" id="jkins5">동전<br>×5</button>
   <div class="jkled"><small>CREDIT</small><b id="jkcr">00</b><em id="jkcrv">0 G</em></div>
   <div class="jkled"><small>WIN</small><b id="jkwn">00</b><em id="jkwnv">0 G</em></div>
  </div><div class="jkldr" id="jkldr">${[2,4,8,16,32].map(x=>`<i>×${x}</i>`).join('')}</div></div>
  <div class="jkmsg" id="jkmsg"><span>동전을 넣어주세요 ★ INSERT COIN ★ 짱깸뽀로 메달을 따보세요!</span></div>
  <div class="jkdeck">${['s','r','p'].map(k=>`<button class="jkbt" data-h="${k}"><img alt="" src="${URL_(HAND[k])}"><b>${NAMEH[k]}</b></button>`).join('')}</div>
 </div>
 <div class="jklow"><div class="jkopt"><button class="dbl" id="jkdbl" disabled>도전 ×2</button><button class="take" id="jktake" disabled>받기</button><button class="out" id="jkout">메달 받기</button></div>
  <div class="jkbot"><div class="jkgrill">${'<i></i>'.repeat(6)}</div><div class="jkunit" id="jkunit">${UNITS.map(u=>`<button data-u="${u}">${short(u)}</button>`).join('')}</div><div class="jktray" id="jktray"><div class="jktrl"><b>눌러서 가져가기 <span id="jktrv">0</span>G</b></div></div></div></div>
 <div class="jkinfo">동전기를 눌러 동전을 넣고 아래 가위·바위·보 버튼을 눌러요<br>가운데 전광판에 기계 손이 나와요 · 이기면 숫자 룰렛 <b>1·2·4·7·20배</b> · 비기면 한 번 더 · <b>도전</b>은 2배 아니면 0!</div></div>`;
 document.body.appendChild(el);ui=el;
 $('jkback').onclick=close;el.querySelector('.jkttl').onclick=()=>{try{A().secret()}catch(e){}};
 $('jksnd').onclick=()=>{const Au=A().AUDIO;Au.set&&Au.set('sfx',!Au.st.sfx);$('jksnd').textContent=Au.st.sfx?'소리':'무음'};
 $('jkins').onclick=()=>insert(1);$('jkins5').onclick=()=>insert(5);
 const setU=u=>{if(cred>0||win>0){toast('크레딧을 다 쓰거나 받은 뒤에 바꿀 수 있어요');return}unit=u;paint()};
 $('jkunit').onclick=e=>{const b=e.target.closest('button');if(b)setU(+b.dataset.u)};
 $('jkstk').onclick=()=>setU(UNITS[(UNITS.indexOf(unit)+1)%UNITS.length]);
 el.querySelectorAll('.jkbt').forEach(b=>b.onclick=()=>play(b.dataset.h));
 $('jkdbl').onclick=()=>{if(phase!=='won'||busy)return;phase='dbl';dbl++;msg(`도전 ${dbl}단계! 이기면 ${fmt(win*2*unit)}G`,true);say('도전! 짱깸뽀!');face('think');opt();blinkBtns(true);paint()};
 $('jktake').onclick=()=>takeWin();
 $('jkout').onclick=()=>cashOut();$('jktray').onclick=()=>collect()}
const toast=(t,ms)=>{try{A().toast(t,ms)}catch(e){}};
function paint(){$('jkcr').textContent=String(cred).padStart(2,'0');$('jkcrv').textContent=fmt(cred*unit)+' G';$('jkwn').textContent=String(win).padStart(2,'0');$('jkwnv').textContent=fmt(win*unit)+' G';
 $('jkbal').textContent=fmt(bal());$('jkunv').textContent=fmt(unit);ui.querySelectorAll('#jkunit button').forEach(b=>b.classList.toggle('on',+b.dataset.u===unit));
 ui.querySelectorAll('.jkbt').forEach(b=>b.disabled=busy||!(cred>0||phase==='dbl'||phase==='draw'));deco()}
function deco(){const L=$('jkldr');L.classList.toggle('on',phase==='won'||phase==='dbl');const lv=dbl-(phase==='dbl'?1:0);[...L.children].forEach((c,j)=>{c.classList.toggle('done',j<lv);c.classList.toggle('nx',j===lv&&(phase==='won'||phase==='dbl'))});
 const st=$('jkstr');if(streak>=2){st.textContent=streak+'연승'+(lucky?' · 럭키!':'');st.classList.add('on')}else st.classList.remove('on');
 ui.querySelector('.jkcab').classList.toggle('fev',fever>0);$('jkfevn').textContent=fever}
function msg(t,st){const m=$('jkmsg');m.className='jkmsg'+(st?' st':'');m.innerHTML=`<span>${t}</span>`}
/* 결과 램프: 이겼다/비겼다/졌다 */
function face(m){const r={sad:'w',wow:'d',laugh:'l'}[m]||null;ui.querySelectorAll('.wl').forEach(g=>g.classList.toggle('on',g.dataset.r===r))}
function pick(k){ui.querySelectorAll('.whi').forEach(g=>g.classList.toggle('on',g.dataset.h===k))}
let DT=null;
let LEDON=null,LEDC=null;addEventListener('resize',()=>{if(ui&&ui.classList.contains('on'))setTimeout(()=>ledDraw(LEDON),120)});
function ledDraw(set){LEDON=set;let c=LEDC;if(!c||!c.isConnected){c=LEDC=ui&&ui.querySelector('#jkled');if(!c)return}
 const w=c.clientWidth;if(!w)return;const dpr=Math.min(2,devicePixelRatio||1),W=Math.round(w*dpr);if(c.width!==W){c.width=c.height=W}
 const g=c.getContext('2d'),k=W/208;g.clearRect(0,0,W,W);const r=2.15*k;
 g.fillStyle='#2a5a34';g.beginPath();DOTG.forEach(([x,y],n)=>{if(set===true||(set&&set.has(n)))return;const px=(104+x)*k,py=(104+y)*k;g.moveTo(px+r,py);g.arc(px,py,r,0,6.2832)});g.fill();
 if(set){g.fillStyle='#ff3a3a';g.shadowColor='#ff2a2a';g.shadowBlur=3*k;g.beginPath();DOTG.forEach(([x,y],n)=>{if(!(set===true||set.has(n)))return;const px=(104+x)*k,py=(104+y)*k;g.moveTo(px+r*1.1,py);g.arc(px,py,r*1.1,0,6.2832)});g.fill();g.shadowBlur=0}}
function hands(k){const st=k&&DOTS[k];ledDraw(st||null)}
let WS=null;
function lamps(i,fin){if(!WS||!WS[0]||!WS[0].isConnected)WS=[...ui.querySelectorAll('.ws')];WS.forEach((l,j)=>{const on=j===i||(Array.isArray(i)&&i.includes(j)),fi=!!fin&&j===i;if(l._on!==on){l._on=on;l.classList.toggle('on',on)}if(l._fi!==fi){l._fi=fi;l.classList.toggle('fin',fi)}})}
function opt(){$('jkdbl').disabled=!(phase==='won'&&dbl<5);$('jktake').disabled=phase!=='won';$('jkout').disabled=busy||phase==='dbl'||(cred<=0&&win<=0)}
function blinkBtns(on){ui.querySelectorAll('.jkbt').forEach(b=>b.classList.toggle('blink',on))}

/* ---------- 동작 ---------- */
function insert(n){if(busy)return;const need=unit*n;if(bal()<need){toast('코인이 부족해요');return}setBal(bal()-need);try{STATS.bet('jk',need)}catch(e){}cred+=n;
 for(let i=0;i<n;i++)setTimeout(()=>{tone(988,.06,0,'square',.05);tone(1319,.12,.06,'square',.05)},i*110);
 if(Math.random()<.02*n){setTimeout(()=>{cred++;paint();[1568,2093,2637,3136].forEach((f,j)=>tone(f,.15,j*.06,'triangle',.07));sfx('clink',4,.2,.06);msg('★ 황금 동전! 크레딧 +1 보너스 ★',true);say('황금 동전!');$('jkins').animate([{boxShadow:'0 0 0 0 #ffd34d'},{boxShadow:'0 0 30px 14px #ffd34d'},{boxShadow:'0 0 0 0 #ffd34d'}],{duration:800})},n*110+200)}
 const cn=$('jkcoin');cn.classList.remove('in');void cn.offsetWidth;cn.classList.add('in');
 if(phase==='idle'){msg('가위·바위·보 중 하나를 눌러요!',true);blinkBtns(true);face('idle')}paint();opt()}
async function play(k){if(busy)return;
 let newRound=false;if(phase!=='dbl'&&phase!=='draw'){if(cred<=0){toast('동전을 먼저 넣어주세요');return}cred--;phase='play';newRound=true}
 if(newRound)RL=jkL();
 if(newRound&&!fever&&(FJ==='fev'||Math.random()<.012*Math.min(4,Math.pow(RL,1.2)))){if(FJ==='fev')FJ=null;busy=true;paint();await feverFx();busy=false}
 busy=true;blinkBtns(false);paint();opt();const btn=ui.querySelector(`.jkbt[data-h="${k}"]`);btn.classList.add('pr');setTimeout(()=>btn.classList.remove('pr'),180);
 face('think');pick(k);msg('짱 ~ 깸 ~ 뽀 !',true);say('짱깸뽀!');[[784,0],[880,.13],[1175,.26]].forEach(([f,d])=>{tone(f,.09,d,'square',.07);tone(f/2,.09,d,'square',.05)});
 const res=outcome(phase==='dbl');const mh=res==='w'?BEATS[k]:res==='l'?Object.keys(BEATS).find(x=>BEATS[x]===k):k;
 const ks=['s','r','p'];let i=0;const t0=Date.now();
 while(Date.now()-t0<1300){hands(ks[i%3]);tone(523*[1,1.26,1.5][i%3],.05,0,'square',.045);i++;await sleep(70+Math.min(60,(Date.now()-t0)/20))}
 hands(mh,true);tone(1046,.12,0,'square',.06);tone(1568,.18,.08,'square',.05);await sleep(500);
 if(res==='d'){face('wow');msg('비겼다! 한 번 더~',true);say('비겼다! 한 번 더!');[784,784].forEach((f,j)=>tone(f,.08,j*.12,'square',.05));
  phase=phase==='dbl'?'dbl':'draw';busy=false;blinkBtns(true);paint();opt();return}
 if(res==='l'){face('laugh',true);const lost=phase==='dbl'?win:0;msg(phase==='dbl'?`도전 실패… ${fmt(lost*unit)}G 날아갔다!`:'졌다~ 메롱!',true);
  say(phase==='dbl'?'아이고, 다 날아갔다!':['졌다~ 메롱!','아쉽다~','내가 이겼지롱!'][Math.floor(Math.random()*3)]);
  [523,494,466,440].forEach((f,j)=>tone(f,.18,j*.16,'square',.05,f*.96));
  const wasD=phase==='dbl';streak=0;lucky=false;if(!wasD)feverTick();if(wasD)win=0;dbl=0;await sleep(1100);phase=win>0?'won':cred>0?'idle2':'idle';busy=false;face('idle');lamps(-1);hands(null);pick(null);
  msg(win>0?`WIN ${fmt(win*unit)}G 그대로! 계속하거나 받기`:cred>0?'다시 가위·바위·보!':'동전을 넣어주세요 ★ INSERT COIN ★',cred>0||win>0);blinkBtns(cred>0);paint();opt();return}
 /* 이김 */
 face('sad');sfx('jjr');say(phase==='dbl'?'성공! 두 배!':'이겼다!');
 if(phase==='dbl'){win*=2;msg(`성공! WIN ${fmt(win*unit)}G`,true);await bigWin(win,win*unit,`DOUBLE ×${2**dbl}`);await countLed();phase='won';busy=false;paint();opt();return}
 msg('이겼다! 룰렛 GO~',true);await sleep(400);
 streak++;const useLucky=lucky;lucky=false;if(streak>=3&&streak%3===0)lucky=true;
 const fj=FJ==='j7'?7:FJ==='j20'?20:0;if(fj)FJ=null;
 const pay=fj?fj:pickW(luckW(fever?FEVW:useLucky?LUCKW:PAYW,RL));const cands=RING.map((v,j)=>v===pay?j:-1).filter(j=>j>=0);const target=cands[Math.floor(Math.random()*cands.length)];
 const J20=RING.indexOf(20),near=!fj&&(target===(J20+N-1)%N||target===(J20+1)%N)&&Math.random()<.65,stopAt=near?J20:target;
 if(fever)msg(`FEVER 룰렛! 남은 ${fever}판`,true);else if(useLucky)msg('럭키 룰렛! 1배 없음!',true);
 let pos=Math.floor(Math.random()*N);const total=N*3+((stopAt-pos+N)%N);
 for(let s=0;s<=total;s++){const cp=pos%N;lamps(cp);const left=total-s;rollTick(s,left);if(left===7)sfx('tension');
  if(left>0&&left<=8&&RING[cp]===20)uh();await sleep(left>14?42:left>7?60+(14-left)*10:150+(7-left)*55);pos++}
 const v=RING[target];
 if(near){lamps(J20,true);uh(true);msg('어?! 20배?!',true);ledSet(ledNum(20));await sleep(1000);
  const back=target===(J20+N-1)%N;lamps(target);if(back){[700,520,390].forEach((f,j)=>tone(f,.12,j*.09,'square',.06))}else{rollTick(0,1)}
  msg('아깝다~!! '+v+'배',true);say('아깝다!');await sleep(650)}
 lamps(target,true);stopDing(v);
 await sleep(450);const had=win;win+=v;await bigWin(v,v*unit);feverTick();msg(had?`${v}배 추가! WIN 누적 ${fmt(win*unit)}G`:`${v}배 당첨! WIN ${fmt(win*unit)}G · 계속·도전·받기`,true);await countLed();face('sad');
 phase='won';dbl=0;busy=false;paint();opt()}
/* ---------- 룰렛 소리 (또로로롱) ---------- */
const XY=[1568,1760,2093,2349,2637,3136,2637,2349,2093,1760];
function rollTick(s,left){const f=XY[s%XY.length]*(left<=7?.5:1),v=left<=7?.07:.05;tone(f,left<=7?.22:.09,0,'triangle',v);tone(f*2,.05,0,'sine',v*.35);if(left<=7)tone(f*1.5,.12,.04,'sine',.02)}
function uh(big){tone(520,.22,0,'square',.05,1300);tone(780,.18,.05,'triangle',.05,1900);if(big){tone(1046,.3,.25,'square',.05,1568);sfx('tension')}}
function stopDing(v){if(v<4){[2093,2637,3136].forEach((f,j)=>tone(f,.35,j*.05,'triangle',.06))}else{for(let j=0;j<8;j++)tone(j%2?1760:2349,.08,j*.07,'square',.05)}}
function feverTick(){if(!fever)return;fever--;if(!fever){msg('FEVER 끝! 다음 피버를 노려봐요',true);try{A().AUDIO.play('jk')}catch(e){}}paint()}
async function feverFx(){fxCss();fever=5;try{A().AUDIO.play('jkF')}catch(e){}
 const fx=document.createElement('div');fx.id='jkfx';fx.style.setProperty('--c1','#ff3a8a');fx.style.setProperty('--c2','#7affd4');
 fx.innerHTML=`<div class="bg"></div><div class="ray"></div><div class="fl"></div><div class="box"><b class="tt" style="font-size:clamp(40px,12.5vw,80px)">FEVER TIME</b><span class="xv">5판 동안 이기면 2배 이상!</span></div>`;ui.appendChild(fx);
 ui.querySelector('.jkcab').classList.add('shk');[0,4,7,12,16,19,24].forEach((st,j)=>tone(523*2**(st/12),.12,j*.06,'square',.06));setTimeout(()=>sfx('jp'),300);say('피버 타임!');
 let f=0;const lv=setInterval(()=>{f++;ledSet(ledStar(f));lamps(Array.from({length:N},(_,j)=>j).filter(j=>(j+f)%3===0))},120);
 await sleep(2300);clearInterval(lv);lamps(-1);ledSet(null);fx.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).onfinish=()=>fx.remove();
 ui.querySelector('.jkcab').classList.remove('shk');paint();await sleep(250)}
/* ---------- 잭팟 연출 ---------- */
const FONT={'0':['.##.','#..#','#..#','#..#','#..#','#..#','.##.'],'1':['..#.','.##.','..#.','..#.','..#.','..#.','.###'],'2':['.##.','#..#','...#','..#.','.#..','#...','####'],
 '4':['..#.','.##.','#.#.','#.#.','####','..#.','..#.'],'7':['####','...#','..#.','..#.','.#..','.#..','.#..'],'8':['.##.','#..#','#..#','.##.','#..#','#..#','.##.'],'6':['.##.','#...','#...','###.','#..#','#..#','.##.'],
 '3':['###.','...#','...#','.##.','...#','...#','###.'],'5':['####','#...','#...','###.','...#','#..#','.##.'],'9':['.##.','#..#','#..#','.###','...#','...#','.##.']};
function ledNum(v){const t=String(v),sc=t.length>2?1:2,w=t.length*4*sc+(t.length-1)*sc,h=7*sc,ox=Math.round(11-w/2+.01),oy=Math.round(11-h/2);const set=new Set();
 [...t].forEach((ch,c)=>{const g=FONT[ch]||FONT['0'];g.forEach((row,y)=>[...row].forEach((b,x)=>{if(b!=='#')return;for(let a=0;a<sc;a++)for(let d=0;d<sc;d++){const n=IDX[(ox+c*(4*sc+sc)+x*sc+a)+','+(oy+y*sc+d)];if(n!=null)set.add(n)}}))});return set}
function ledStar(k){const set=new Set();DOTG.forEach(([x,y],n)=>{const r=Math.hypot(x,y),a=Math.atan2(y,x);const rr=35+19*Math.cos(5*(a+k));if(Math.abs(r-rr)<3.8||(k%2&&r<4))set.add(n)});return set}
function ledSet(set){ledDraw(set||null)}
const TIER=v=>v>=20?{t:'JACKPOT',c:['#ff3a8a','#ffd34d','#7affd4','#ff6ad8'],ms:4600,n:90,say:'잭팟! 대박이다!'}:v>=7?{t:'SUPER WIN',c:['#ff6a2a','#ffe36a','#ff3a5a'],ms:3600,n:60,say:'슈퍼 윈! 칠 배!'}:v>=4?{t:'BIG WIN',c:['#ffb02a','#fff36a','#ff8a2a'],ms:2800,n:40,say:'빅 윈!'}:{t:'WIN!',c:['#ffd34d','#fff6c0'],ms:1900,n:18,say:''};
function fxCss(){if(fxCss.d)return;fxCss.d=1;const s=document.createElement('style');s.textContent=`
#jkfx{position:fixed;inset:0;z-index:80;display:grid;place-items:center;pointer-events:auto;overflow:hidden}
#jkfx .bg{position:absolute;inset:0;background:radial-gradient(circle,#0000 20%,#000c 75%);animation:jkfin1 .3s ease-out}
#jkfx .ray{position:absolute;left:50%;top:42%;width:240vmax;height:240vmax;margin:-120vmax 0 0 -120vmax;background:repeating-conic-gradient(var(--c1) 0 9deg,#0000 9deg 18deg);opacity:.35;animation:jkrot 6s linear infinite,jkfin1 .4s ease-out;will-change:transform}
@keyframes jkrot{to{transform:rotate(360deg)}}@keyframes jkfin1{from{opacity:0}}
#jkfx .fl{position:absolute;inset:0;background:#fff;animation:jkfl .5s ease-out forwards}@keyframes jkfl{from{opacity:.95}to{opacity:0}}
#jkfx .box{position:relative;text-align:center;margin-top:-14vh}
#jkfx .tt{display:block;font:400 clamp(46px,16vw,96px) 'Black Han Sans',Impact,sans-serif;letter-spacing:.02em;line-height:1;background:linear-gradient(#fffbe0,var(--c2) 45%,var(--c1) 55%,#fff6c0);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:2px #5a1a00;filter:drop-shadow(0 6px 0 #5a1a00) drop-shadow(0 0 18px var(--c1));animation:jkpop .7s cubic-bezier(.2,1.8,.4,1) both,jkwob 1.2s ease-in-out .7s infinite}
@keyframes jkpop{0%{transform:scale(0) rotate(-12deg)}100%{transform:scale(1)}}@keyframes jkwob{50%{transform:scale(1.08) rotate(-2deg)}}
#jkfx .xv{display:inline-block;margin-top:10px;padding:2px 18px;border-radius:30px;background:linear-gradient(#ff4a6a,#c0102a);border:3px solid #fff;font:900 clamp(26px,8vw,40px) Arial;color:#fff;text-shadow:0 2px 0 #600;animation:jkpop .5s .35s cubic-bezier(.2,1.8,.4,1) both}
#jkfx .amt{display:block;margin-top:12px;font:900 clamp(30px,10vw,56px) 'Courier New',monospace;color:#ff2a2a;background:#000d;border:3px solid #ffd34d;border-radius:12px;padding:4px 16px;text-shadow:0 0 12px #f00,0 0 2px #fff;animation:jkpop .5s .5s both}
#jkfx .sk{position:absolute;bottom:8vh;left:0;right:0;text-align:center;font:400 13px Jua,sans-serif;color:#fff9}
#jkfx .md{position:absolute;width:34px;height:34px;left:50%;top:100%;pointer-events:none;will-change:transform}
#jkfx .sp{position:absolute;width:10px;height:10px;pointer-events:none;background:radial-gradient(#fff,var(--c2) 40%,#0000 70%);border-radius:50%}
.jkcab.shk{animation:jkshk .45s linear}@keyframes jkshk{20%{transform:translate(-6px,3px)}40%{transform:translate(6px,-4px)}60%{transform:translate(-4px,-2px)}80%{transform:translate(4px,3px)}}
.ws.allon{fill:#fff36a!important;stroke:#fff8b0;stroke-width:2.2px}`;document.head.appendChild(s)}
function fanfare(v){const big=v>=7,base=big?523:659;const seq=big?[0,4,7,12,7,12,16,19,24]:[0,4,7,12];seq.forEach((s,i)=>tone(base*2**(s/12),.14,i*.09,'square',.06));
 if(big)[0,4,7,12].forEach((s,i)=>tone(base*2**(s/12),.6,seq.length*.09+.05,'square',.04));
 if(v>=20)setTimeout(()=>[12,16,19,24,28,31,36].forEach((s,i)=>tone(base*2**(s/12),.12,i*.07,'square',.05)),1400)}
async function bigWin(v,amt,label){fxCss();const T=label?{...TIER(v>=8?7:v>=4?4:1),t:label}:TIER(v);let done=false,skip;const sk=new Promise(r=>skip=r);
 const fx=document.createElement('div');fx.id='jkfx';fx.style.setProperty('--c1',T.c[0]);fx.style.setProperty('--c2',T.c[1]);
 fx.innerHTML=`<div class="bg"></div><div class="ray"></div><div class="fl"></div><div class="box"><b class="tt">${T.t}</b><span class="xv">×${v}</span><b class="amt" id="jkfxa">0 G</b></div><div class="sk">화면을 누르면 넘어가요</div>`;
 ui.appendChild(fx);fx.onclick=()=>skip();
 ui.querySelector('.jkcab').classList.remove('shk');void ui.offsetWidth;if(v>=4)ui.querySelector('.jkcab').classList.add('shk');
 fanfare(v);sfx('jjr',v>=4?1:0);if(v>=7)setTimeout(()=>sfx('jp'),250);if(v>=4)setTimeout(()=>sfx('pile'),500);if(T.say)say(T.say);
 /* 메달 분수 */
 const W=innerWidth,H=innerHeight,MU=mU();let alive=true;
 const shoot=()=>{if(!alive)return;const m=document.createElement('img');m.className='md';m.src=MU;fx.appendChild(m);const dx=(Math.random()-.5)*W*.9,up=H*(.55+Math.random()*.4),rot=(Math.random()-.5)*1080,sz=.6+Math.random()*.7;
  m.animate([{transform:`translate(-50%,0) scale(${sz}) rotate(0)`},{transform:`translate(calc(-50% + ${dx*.6}px),${-up}px) scale(${sz}) rotate(${rot/2}deg)`,offset:.45},{transform:`translate(calc(-50% + ${dx}px),40px) scale(${sz}) rotate(${rot}deg)`}],{duration:1400+Math.random()*700,easing:'cubic-bezier(.2,.6,.6,1)',fill:'forwards'}).onfinish=()=>m.remove()};
 const spark=()=>{if(!alive)return;const p=document.createElement('i');p.className='sp';p.style.left=Math.random()*100+'%';p.style.top=Math.random()*70+'%';fx.appendChild(p);p.animate([{transform:'scale(0)',opacity:1},{transform:'scale(2.4)',opacity:0}],{duration:600}).onfinish=()=>p.remove()};
 let k=0;const iv=setInterval(()=>{for(let i=0;i<(v>=7?3:v>=4?2:1);i++)if(k<T.n)shoot(),k++;spark();if(k%4===0)sfx('clink',2,.1,.04)},55);
 /* 전광판 · 램프 */
 let f=0;const lv=setInterval(()=>{f++;ledSet(f%4<2?ledNum(v):ledStar(f));ui.querySelectorAll('.ws').forEach((l,j)=>l.classList.toggle('allon',(j+f)%2===0));ui.querySelectorAll('.wl[data-r=w]').forEach(g=>g.classList.add('on'))},180);
 /* 금액 카운트 */
 const a=$('jkfxa'),t0=performance.now(),dur=T.ms*.6;const cnt=()=>{if(!alive)return;const p=Math.min(1,(performance.now()-t0)/dur),e=1-Math.pow(1-p,3);a.textContent=fmt(amt*e)+' G';if(p<1){if(Math.random()<.35)tone(1800+Math.random()*600,.02,0,'square',.025);requestAnimationFrame(cnt)}};requestAnimationFrame(cnt);
 await Promise.race([sleep(T.ms),sk]);alive=false;a.textContent=fmt(amt)+' G';clearInterval(iv);clearInterval(lv);
 ui.querySelectorAll('.ws').forEach(l=>l.classList.remove('allon'));ledSet(ledNum(v));
 fx.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'}).onfinish=()=>fx.remove();await sleep(250)}
async function countLed(){const b=$('jkwn');b.animate([{transform:'scale(1.3)',color:'#fff'},{transform:'scale(1)'}],{duration:400});paint();await sleep(500)}
async function takeWin(){if(phase!=='won'||busy)return;busy=true;opt();const n=win;zzz(Math.min(70,10+n*3));
 const gap=Math.max(16,Math.min(70,900/n));for(let i=0;i<n;i++){cred++;win--;paint();tone(1568+(i%5)*120,.03,0,'square',.035);await sleep(gap)}
 msg('메달 획득! 계속 하려면 가위·바위·보!',true);lamps(-1);hands(null);pick(null);face('idle');phase='idle2';dbl=0;busy=false;blinkBtns(cred>0);paint();opt()}
/* 짜르르륵 메달 쏟아짐 */
async function zzz(cnt){sfx('pile');for(let i=0;i<cnt;i++){medal(i);if(i%2===0)sfx('clink',2,.03,.045);if(i%6===0)noiseRattle();await sleep(i<8?28:18)}}
function noiseRattle(){for(let j=0;j<5;j++)tone(2600+Math.random()*1800,.025,j*.012,'square',.018)}
function medal(){const t=$('jktray');const m=document.createElement('img');m.className='jkmd';m.src=mU();const x=10+Math.random()*80;m.style.left=x+'%';m.style.top='-26px';t.appendChild(m);
 m.animate([{transform:'translate(0,0) rotate(0)'},{transform:`translate(${(Math.random()-.5)*30}px,${40+Math.random()*20}px) rotate(${Math.random()*540}deg)`}],{duration:300+Math.random()*160,easing:'cubic-bezier(.45,0,.85,1.5)',fill:'forwards'});
 const ms=t.querySelectorAll('.jkmd');if(ms.length>90)ms[0].remove()}
async function cashOut(){if(busy||phase==='dbl'||(cred<=0&&win<=0))return;if(win>0){cred+=win;win=0;dbl=0;phase='idle'}busy=true;opt();const amt=cred*unit;
 cred=0;paint();await zzz(Math.min(80,14+amt/unit*3));
 trayAmt+=amt;phase='idle';busy=false;$('jkcrv');$('jktrv').textContent=fmt(trayAmt);$('jktray').classList.add('ready');msg('메달이 나왔어요! 아래 메달을 눌러서 가져가세요',true);say('메달 가져가!');blinkBtns(false);paint();opt()}
/* 메달을 눌러 내 지갑으로 짤랑짤랑 */
async function collect(){if(!trayAmt||collecting)return;collecting=true;const amt=trayAmt;trayAmt=0;const t=$('jktray');t.classList.remove('ready');
 const b0=bal();setBal(b0+amt);try{STATS.win('jk',amt)}catch(e){}const bl=$('jkbal'),dst=bl.getBoundingClientRect(),tx=dst.left+dst.width*.25,ty=dst.top+dst.height/2;
 const ms=[...t.querySelectorAll('.jkmd')];const n=Math.max(ms.length,12),MU=mU();const tr=t.getBoundingClientRect();let got=0;
 for(let i=0;i<n;i++){const src=ms[i];let r;if(src){r=src.getBoundingClientRect();src.remove()}else r={left:tr.left+Math.random()*tr.width,top:tr.top+tr.height/2,width:24};
  const f=document.createElement('img');f.className='jkfly';f.src=MU;f.style.left=r.left+'px';f.style.top=r.top+'px';document.body.appendChild(f);
  const mx=(r.left+tx)/2+(Math.random()-.5)*120,my=Math.min(r.top,ty)-60-Math.random()*80;
  f.animate([{transform:'translate(0,0) scale(1) rotate(0)'},{transform:`translate(${mx-r.left}px,${my-r.top}px) scale(1.25) rotate(200deg)`,offset:.45},{transform:`translate(${tx-r.left}px,${ty-r.top}px) scale(.55) rotate(420deg)`,opacity:.9}],{duration:520+Math.random()*120,easing:'cubic-bezier(.3,.1,.5,1)',fill:'forwards'}).onfinish=()=>{f.remove();got++;
   $('jkbal').textContent=fmt(b0+amt*Math.min(1,got/n));bl.classList.remove('hit');void bl.offsetWidth;bl.classList.add('hit');sfx('clink',1,0,.06);if(got%3===0)tone(2093+(got%4)*200,.05,0,'triangle',.04)};
  if(i%2===0)sfx('clink',1,0,.035);await sleep(n>40?22:34)}
 await sleep(700);$('jkbal').textContent=fmt(bal());sfx('chaching');msg(`${fmt(amt)}G 가져갔어요! ★ INSERT COIN ★`,false);A().renderBal&&A().renderBal();collecting=false}

function open(){if(!A())return;if(!ui)build();ui.classList.add('on');requestAnimationFrame(()=>ledDraw(LEDON));setTimeout(()=>ledDraw(LEDON),400);document.body.classList.add('jkon');try{A().AUDIO.play('jk')}catch(e){}try{window.TLApp&&TLApp.orient('portrait')}catch(e){}
 $('jksnd').textContent=A().AUDIO.st.sfx?'소리':'무음';phase=cred>0?'idle2':'idle';paint();opt();lamps(-1);hands(null);face('idle');
 if(!open.once){open.once=1;setTimeout(()=>say('어서 와! 짱깸뽀 한 판 할래?'),400)}
 /* 대기 중 램프 반짝 */
 clearInterval(open.it);let k=0;open.it=setInterval(()=>{if(busy||phase==='won'||phase==='dbl'||phase==='draw')return;lamps([k%16,(k+8)%16]);if(k%3===0)hands(['s','r','p'][(k/3)%3]);k++},260)}
function close(){if(!ui)return;if(busy){toast('진행 중이에요');return}
 if(phase==='won'||phase==='dbl'||phase==='draw'){/* 남은 당첨은 크레딧으로 */cred+=win;win=0}
 if(trayAmt>0){setBal(bal()+trayAmt);try{STATS.win('jk',trayAmt)}catch(e){}trayAmt=0;$('jktray').classList.remove('ready')}
 if(cred>0){const amt=cred*unit;setBal(bal()+amt);try{STATS.win('jk',amt)}catch(e){}toast(`남은 크레딧 ${fmt(amt)}G를 돌려받았어요`,1600);cred=0}
 phase='idle';dbl=0;fever=0;streak=0;lucky=false;clearInterval(open.it);ui.classList.remove('on');document.body.classList.remove('jkon');try{A().AUDIO.play('lobby')}catch(e){}try{window.TLApp&&TLApp.orient('landscape')}catch(e){}A().renderBal&&A().renderBal()}
const ART=`<svg viewBox="0 0 120 120"><rect x="14" y="10" width="92" height="104" rx="8" fill="#4a4a52" stroke="#222" stroke-width="3"/><rect x="20" y="16" width="80" height="56" rx="4" fill="#1e46d8" stroke="#0a1a60" stroke-width="2"/>
<circle cx="50" cy="44" r="24" fill="#8ee07a"/><path d="M50 20a24 24 0 0 1 21 12L50 44z" fill="#e8203a"/><path d="M50 20a24 24 0 0 0-21 12L50 44z" fill="#e8203a"/><path d="M29 56a24 24 0 0 0 21 12V44z" fill="#ffe23a"/><path d="M71 56a24 24 0 0 1-21 12V44z" fill="#ffe23a"/>
<circle cx="50" cy="44" r="16" fill="#fff"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M50 44L${50+16*Math.cos(i*Math.PI/4)} ${44+16*Math.sin(i*Math.PI/4)}A16 16 0 0 1 ${50+16*Math.cos((i+1)*Math.PI/4)} ${44+16*Math.sin((i+1)*Math.PI/4)}z" fill="${i%2?'#2fb04a':'#f6f6ee'}"/>`).join('')}<circle cx="50" cy="44" r="10" fill="#0c3218" stroke="#c8ccd8" stroke-width="1.5"/>
${[[-4,-4],[0,-5],[4,-4],[-5,0],[5,0],[-4,4],[0,5],[4,4],[-2,-1],[2,-1],[0,2]].map(([x,y])=>`<circle cx="${50+x}" cy="${44+y}" r="1.1" fill="#ff3030"/>`).join('')}
<rect x="80" y="24" width="14" height="34" rx="2" fill="#d8d8e0" stroke="#6a6a74"/><rect x="86" y="28" width="2" height="9" fill="#111"/><circle cx="87" cy="46" r="3" fill="#aaa"/>
<rect x="18" y="76" width="84" height="12" fill="#1e46d8"/>${[34,60,86].map(x=>`<ellipse cx="${x}" cy="80" rx="8" ry="5" fill="#e8eef8" stroke="#9aa"/>`).join('')}<rect x="62" y="96" width="34" height="12" rx="2" fill="#111"/></svg>`;
window.JK={open,close,art:ART,_fx:v=>bigWin(v,v*unit),_fev:()=>feverFx(),force:k=>{FJ=k},get card(){return `<button class="gcard c-jk" data-ext="jk"><span class="rays"></span><span class="bdg">추억</span><span class="hero jkhero">${ART}</span><b class="en" style="font-family:'Black Han Sans',sans-serif">짱깸뽀</b><span class="kn">추억의 오락실</span><small>가위바위보 이기면 메달 · 1~20배 룰렛 · 더블업</small></button>`}};
})();
