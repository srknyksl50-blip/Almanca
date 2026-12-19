(function(){
const {rnd,shuf,cap}=window.U;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const APP_VER="2026.12.19-33";
const $s=s=>document.querySelector(s)||document.createElement("div");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const norm=s=>String(s).toLowerCase().replace(/[.,!?;:„“"”'’()]/g,"").replace(/\s+/g," ").trim();
const gl=(k,d)=>{try{const v=JSON.parse(localStorage.getItem("dk_"+k));return v??d}catch(e){return d}};
const gs=(k,v)=>{try{localStorage.setItem("dk_"+k,JSON.stringify(v))}catch(e){}};
let SET=gl("settings",{ui:"tr",lang:"de",goal:30});SET.lang="de";
const ld=(k,d)=>gl(SET.lang+"_"+k,d),sv=(k,v)=>gs(SET.lang+"_"+k,v);
const t=k=>(I18N[SET.ui]&&I18N[SET.ui][k])??I18N.en[k]??I18N.tr[k]??k;
const tx=o=>{if(!(o&&typeof o==="object"&&!Array.isArray(o)))return o;const v=o[SET.ui];if(v&&v!=="—")return v;if(SET.ui==="tr")return o.tr;
  if(o.en&&window.EXPL_I18N){const r=EXPL_I18N(o.en,SET.ui);if(r)return r}return o.en&&o.en!=="—"?o.en:o.tr};
let P=PACKS[SET.lang]||PACKS.de;
const toast=m=>{const d=document.createElement("div");d.className="toast";d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2200)};

/* eski sürümden veri taşıma */
(function migrate(){try{if(gl("migrated",0))return;const old=k=>{try{return JSON.parse(localStorage.getItem("b1b2_"+k))}catch(e){return null}};
  const map={log:"log",srs:"srs",lvl:"lvl",done:"olddone"};let any=0;Object.entries(map).forEach(([o,n])=>{const v=old(o);if(v!=null){gs("de_"+n,v);any=1}});
  const st=old("stats");if(st&&st.known)gs("de_known",st.known);for(let i=0;i<8;i++){const d=old("draft"+i);if(d)gs("de_draft"+i,d)}
  if(any){const L=gl("de_log",[]);L.forEach(x=>{if(x.t==="wort")x.t="word";if(typeof x.l==="string")x.l={tr:x.l,en:x.l};if(typeof x.x==="string")x.x={tr:x.x,en:x.x}});gs("de_log",L)}gs("migrated",1)}catch(e){}})();

/* ===== ses ===== */
let voices=[];const loadV=()=>{try{voices=speechSynthesis.getVoices()}catch(e){}};if("speechSynthesis" in window){loadV();speechSynthesis.onvoiceschanged=loadV}
let keepU=[],warned=0;
const nl=l=>String(l||"").replace("_","-").toLowerCase();
function findVoice(){if(!voices.length)loadV();const lang=nl(P.tts);return voices.find(x=>nl(x.lang)===lang)||voices.find(x=>nl(x.lang).startsWith(lang.slice(0,2)))}
const ahash=s=>{let h=5381;for(const c of s)h=((h*33)^c.codePointAt(0))>>>0;return h.toString(36)};
let AEL=null,AQ=[];
function playFiles(list,rate){if(!AEL){AEL=new Audio();AEL.preload="auto";AEL.addEventListener("ended",()=>{if(AQ.length)nextFile()})}
  AQ=list.slice();nextFile();function nextFile(){const f=AQ.shift();if(!f)return;AEL.src=f;AEL.playbackRate=rate;try{AEL.preservesPitch=true}catch(e){}const p=AEL.play();if(p&&p.catch)p.catch(()=>{})}}
function speak(lines,rate=.95){
  const arr=Array.isArray(lines)?lines:[lines],set=window.AUDIO&&window.AUDIO[SET.lang];
  if(set){const files=arr.map(l=>set.has(ahash(l))?`audio/${SET.lang}/${ahash(l)}.mp3`:null);if(files.every(Boolean)){try{speechSynthesis.cancel()}catch(e){}playFiles(files,rate>=.9?1:rate+.1);return true}}
  if(AEL){AEL.pause();AQ=[]}
  if(!("speechSynthesis" in window)){toast(t("voiceNo"));return true}
  const ss=window.speechSynthesis;if(ss.speaking||ss.pending)ss.cancel();if(ss.paused)ss.resume();
  const v=findVoice();if(!v&&voices.length&&!warned){warned=1;toast(t("voiceMissing"))}
  let started=false;const batch=(Array.isArray(lines)?lines:[lines]).map(l=>{const u=new SpeechSynthesisUtterance(l);u.lang=P.tts;if(v)u.voice=v;u.rate=rate;u.volume=1;
    u.onstart=()=>{started=true};u.onend=()=>{started=true};
    u.onerror=e=>{if(e&&e.error&&!["canceled","interrupted"].includes(e.error))toast(t("voiceMissing"))};return u});
  keepU=batch;batch.forEach(u=>ss.speak(u));
  /* bazı Chrome sürümlerinde ilk konuşma düşebiliyor: hiç başlamadıysa bir kez yeniden dene */
  setTimeout(()=>{if(keepU===batch&&!started&&!ss.speaking&&!ss.pending){batch.forEach(u=>ss.speak(u))}},700);
  return true}
const stopSpeak=()=>{try{speechSynthesis.cancel()}catch(e){}if(AEL){AEL.pause();AQ=[]}try{vStop()}catch(e){}};

/* ===== kayıt, seviye, analiz ===== */
let LOG=ld("log",[]),LVL=ld("lvl",{}),SRS=ld("srs",{}),RECENT=ld("recent",[]);
function reloadLang(){P=PACKS[SET.lang];LOG=ld("log",[]);LVL=ld("lvl",{});SRS=ld("srs",{});RECENT=ld("recent",[]);document.body.className="lang-"+SET.lang;document.documentElement.lang=SET.ui;document.documentElement.dir=(window.RTL||[]).includes(SET.ui)?"rtl":"ltr"}
const lv=tp=>LVL[tp]||1;
const EXTRA={coach:"m_coach",aichat:"m_aichat",aiex:"m_aiex",match:"m_match",cloze:"m_cloze",story:"m_story",read:"m_read",listen:"m_listen",dict:"m_dict",pron:"m_pron",sent:"m_sent",write:"m_write"};
const hasStories=()=>SET.lang==="de"&&Array.isArray(window.STORIES_DE);
const storyIdx=dk=>{const n=Math.round((new Date(dk)-new Date("2026-12-01"))/864e5);const L=window.STORIES_DE.length;return((n%L)+L)%L};
const topicName=k=>P.topics[k]?tx(P.topics[k]):EXTRA[k]?t(EXTRA[k]):k;
let CUR_TASK=null;
const GEN_SET=()=>Object.keys(gens());
function taskMatches(task,tp){if(!task)return false;switch(task.type){case"train":return tp===task.topic;case"mix":return GEN_SET().includes(tp);case"vocab":return tp==="word"||tp==="art";case"exam":return true;default:return tp===task.type}}
function logAns(tp,r,l,ok,g,e,x){
  const k=CUR_TASK&&CUR_TASK.date===today()&&taskMatches(CUR_TASK,tp)?CUR_TASK.id:undefined;
  LOG.push({t:tp,r,l,ok:ok?1:0,d:today(),g,e,x,k});if(LOG.length>5000)LOG=LOG.slice(-5000);sv("log",LOG);if(k)setTimeout(taskTick,0);
  const s=SRS[r]||{b:1,n:0,w:0};s.n++;if(ok)s.b=Math.min(5,s.b+1);else{s.b=1;s.w++}s.due=Date.now()+(ok?[0,1,2,4,8,16][s.b]*864e5:0);SRS[r]=s;sv("srs",SRS);
  const rec=LOG.filter(x=>x.t===tp).slice(-20),acc=rec.filter(x=>x.ok).length/rec.length,L=lv(tp);
  if(rec.length>=15&&acc>=.85&&L<3){LVL[tp]=L+1;sv("lvl",LVL);return "up"}
  if(rec.length>=15&&acc<.5&&L>1){LVL[tp]=L-1;sv("lvl",LVL);return "down"}return "";
}
const topicAcc=tp=>{const r=LOG.filter(x=>x.t===tp).slice(-30);return r.length?r.filter(x=>x.ok).length/r.length:null};

/* çekirdek üreticiler */
function genGram(){const pool=P.G.filter(x=>lv("gram")>=2||x.lv==="B1");const due=pool.filter(x=>{const s=SRS["gram|"+x.id];return !s||s.due<=Date.now()});const x=rnd(due.length?due:pool);
  return{r:"gram|"+x.id,l:{tr:x.q,en:x.q},q:x.q,right:x.o[0],wrong:x.o.slice(1),e:x.e}}
function genArtDe(){const src=Math.random()<.5&&P.nouns.length?P.nouns:P.V.filter(x=>["der","die","das"].includes(x.a));const x=rnd(src);
  return{r:"art|"+x.w,l:{tr:"Artikel: "+x.a+" "+x.w,en:"Article: "+x.a+" "+x.w},q:"___ "+x.w,right:x.a,wrong:["der","die","das"].filter(a=>a!==x.a),e:{tr:`${x.a} ${x.w}. İpucu: -ung, -heit, -keit, -schaft, -ion → die; -chen, -lein, -um, -ment → das; -er (kişi), -ling, -ismus → der.`,en:`${x.a} ${x.w}. Tip: -ung, -heit, -keit, -schaft, -ion → die; -chen, -lein, -um, -ment → das; -er (person), -ling, -ismus → der.`}}}
function genWord(){const pool=P.V.filter(x=>lv("word")>=2||x.lv==="B1"),x=rnd(pool);return{r:"word|"+x.w,l:{tr:x.w,en:x.w},q:(x.a&&x.a!=="–"?x.a+" ":"")+x.w,right:tx(x.m),wrong:shuf(P.V.filter(y=>y!==x)).slice(0,8).map(y=>tx(y.m)),e:{tr:x.w+" = "+x.m.tr,en:x.w+" = "+x.m.en}}}
function gens(){const g={...P.gens,gram:genGram,word:genWord};if(P.hasArticles&&!P.gens.art)g.art=genArtDe;return g}
function build(tp){const q=gens()[tp](lv(tp));const w=[...new Set(q.wrong.filter(x=>x!==q.right))];const opts=shuf([q.right,...shuf(w).slice(0,3)]);return{...q,t:tp,opts,ans:opts.indexOf(q.right)}}
function pickTopic(only){if(only)return only;const ts=Object.keys(gens());const w=ts.map(k=>{const a=topicAcc(k);return a===null?1.6:.4+(1-a)*2.2});let s=w.reduce((a,b)=>a+b,0)*Math.random();for(let i=0;i<ts.length;i++){s-=w[i];if(s<=0)return ts[i]}return ts[0]}
function nextQ(only){for(let k=0;k<30;k++){const tp=pickTopic(only);let q=build(tp);
  if(Math.random()<.35){for(let j=0;j<12;j++){const c=build(tp);if(SRS[c.r]&&SRS[c.r].b<=2&&SRS[c.r].w>0){q=c;break}}}
  if(!RECENT.includes(q.q)){RECENT.push(q.q);if(RECENT.length>200)RECENT=RECENT.slice(-200);sv("recent",RECENT);return q}}return build(pickTopic(only))}

/* ===== ikonlar ===== */
const ICO={msg:'<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/><path d="M12 9.2c-.8-1.3-3-1-3 .8 0 1.4 3 3.2 3 3.2s3-1.8 3-3.2c0-1.8-2.2-2.1-3-.8z"/>',coach:'<path d="M9 3h6l1 2h3v16H5V5h3z"/><path d="M8 11h8M8 15h5"/><path d="M17.5 15.5l1 1 2-2"/>',ai:'<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6"/>',level:'<path d="M12 20V10M18 20V4M6 20v-4"/>',match:'<rect x="3" y="4" width="7" height="7" rx="1.5"/><rect x="14" y="13" width="7" height="7" rx="1.5"/><path d="M10 7.5h3a2 2 0 0 1 2 2V13"/>',cloze:'<path d="M4 6h16M4 12h4M14 12h6M4 18h10"/><rect x="9" y="10" width="4" height="4" rx="1"/>',story:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M8 7h8M8 11h6"/>',today:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',train:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',exam:'<path d="M9 3h6l1 2h3v16H5V5h3z"/><path d="M9 12l2 2 4-4"/>',analysis:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',more:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',vocab:'<path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/><path d="M8 9h8M8 13h5"/>',sent:'<path d="M4 6h16M4 12h10M4 18h13"/>',read:'<path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/>',listen:'<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M3 14h4v6H3zM17 14h4v6h-4z"/>',dict:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',pron:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4"/>',write:'<path d="M4 4h16v12H5.2L4 17.2z"/><path d="M8 8h8M8 12h5"/>',speak:'<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/>',guide:'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16v.5"/>',plan:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
const MODS_ALL=["level","story","match","cloze","plan","vocab","sent","read","listen","dict","pron","write","speak","guide","settings"];
const MODS_F=()=>["msg","coach","ai"].concat(MODS_ALL).filter(m=>(m!=="story"||hasStories())&&(!["ai","msg","coach"].includes(m)||hasAI()));
/* ===== Gemini (sadece anahtarı giren cihazda) ===== */
const LANGNAME={tr:"Türkisch",en:"Englisch",de:"Deutsch (einfach)",ar:"Arabisch",uk:"Ukrainisch",ru:"Russisch",fa:"Persisch",es:"Spanisch"};
/* anahtarın erişebildiği modelleri Google'dan sor, en uygun "flash" modellerini sırala */
async function gemModels(key,force){const c=gl("gemlist",null);if(!force&&c&&Date.now()-c.t<3*864e5&&c.m.length)return c.m;
  let all=[],tok="";for(let k=0;k<5;k++){let r,d;try{r=await tfetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200"+(tok?"&pageToken="+encodeURIComponent(tok):""),{headers:{"x-goog-api-key":key}})}catch(e){break}if(r.status===401||r.status===403)throw{code:"key"};if(!r.ok)break;try{d=await r.json()}catch(e){break}all=all.concat(d.models||[]);tok=d.nextPageToken;if(!tok)break}
  const sc=n=>{const v=parseFloat((n.match(/gemini-(\d+(?:\.\d+)?)/)||[])[1]||0);return v*10+(/flash/.test(n)?5:0)-(/lite/.test(n)?3:0)-(/pro/.test(n)?4:0)-(/preview|exp/.test(n)?1:0)+(/latest/.test(n)?2:0)};
  const m=all.filter(x=>(x.supportedGenerationMethods||[]).includes("generateContent")).map(x=>String(x.name||"").replace(/^models\//,"")).filter(n=>/^gemini/.test(n)&&!/embed|image|tts|audio|live|vision|aqa|imagen|veo|learnlm|robotics|computer|thinking-exp|native/.test(n)).sort((a,b)=>sc(b)-sc(a));
  gs("gemlist",{t:Date.now(),m});return m}
async function gemGoogle(prompt,opt={},retry){const key=gl("gemkey","");if(!key)throw{code:"nokey"};
  let found=[];try{found=(await gemModels(key,retry)).slice(0,5)}catch(e){if(e&&e.code==="key")throw e}
  const models=[...new Set([gl("gemmodel",""),...found,"gemini-flash-latest","gemini-2.5-flash","gemini-2.5-flash-lite"].filter(Boolean))].slice(0,7);let last=null,n404=0;
  for(const m of models){if(opt.deadline&&Date.now()>opt.deadline){last=last||{code:"timeout",detail:"süre doldu"};break}let r;const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),opt.timeout||25000);if(opt.signal)opt.signal.addEventListener("abort",()=>ac.abort());
    try{r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent`,{method:"POST",signal:ac.signal,headers:{"Content-Type":"application/json","x-goog-api-key":key},
      body:JSON.stringify({contents:opt.contents||(opt.chat?opt.chat.map(x=>({role:x.role==="assistant"?"model":"user",parts:[{text:x.content}]})):[{role:"user",parts:[{text:prompt}]}]),...(opt.system?{systemInstruction:{parts:[{text:opt.system}]}}:{}),...(opt.chat?{safetySettings:["HARASSMENT","HATE_SPEECH","SEXUALLY_EXPLICIT","DANGEROUS_CONTENT"].map(k=>({category:"HARM_CATEGORY_"+k,threshold:"BLOCK_ONLY_HIGH"}))}:{}),generationConfig:Object.assign({temperature:opt.temp??.8},opt.json?{responseMimeType:"application/json"}:{},/2\.5-flash/.test(m)?{thinkingConfig:{thinkingBudget:0}}:{})})})}
    catch(e){clearTimeout(tm);if(opt.signal&&opt.signal.aborted)throw{code:"cancelled"};if(!navigator.onLine)throw{code:"offline"};last={code:ac.signal.aborted?"timeout":"net",detail:m+": "+(ac.signal.aborted?"cevap gelmedi":((e&&e.message)||e))};if(last.code==="timeout")break;continue}
    let d={};try{d=await r.json()}catch(e){}clearTimeout(tm);const msg=(d.error&&d.error.message)||"";
    if(r.status===404){n404++;last={code:"model",detail:m+": 404"};if(m===gl("gemmodel",""))localStorage.removeItem("dk_gemmodel");continue}
    if(r.status===429){last={code:"quota",detail:m+": "+msg.slice(0,140)};continue}
    if(r.status===401||r.status===403||(r.status===400&&/API key|API_KEY|PERMISSION|permission/i.test(msg)))throw{code:"key",detail:msg.slice(0,160)};
    if(!r.ok){last={code:r.status===400?"bad":"server",detail:m+": "+r.status+" "+msg.slice(0,140)};continue}
    const txt=(((d.candidates||[])[0]||{}).content||{}).parts?.map(p=>p.thought?"":(p.text||"")).join("")||"";
    if(!txt){last={code:/SAFETY|PROHIBITED|BLOCK/.test(JSON.stringify(d.promptFeedback||((d.candidates||[])[0]||{}).finishReason||""))?"safety":"empty",detail:m};if(last.code==="safety")throw last;continue}
    if(m!==gl("gemmodel",""))gs("gemmodel",m);
    if(opt.json){const s=txt.replace(/^```(?:json)?\s*/i,"").replace(/```\s*$/,"").trim();try{return JSON.parse(s)}catch(e){const a=s.indexOf("{"),b=s.lastIndexOf("}");try{if(a>=0&&b>a)return JSON.parse(s.slice(a,b+1))}catch(e2){}last={code:"bad",detail:m+": JSON"};continue}}
    return txt}
  if(!retry&&last&&last.code==="model"){localStorage.removeItem("dk_gemlist");return gemGoogle(prompt,opt,true)}
  throw last||{code:"server"}}
/* ===== çoklu yapay zekâ: Gemini → Groq → OpenRouter → OpenAI; biri olmazsa sıradakine geçer ===== */
const PROV=[
 {id:"gemini",n:"Google Gemini",key:"gemkey",free:true,link:"https://aistudio.google.com/apikey",ph:"AIza…"},
 {id:"groq",n:"Groq (Llama, çok hızlı)",key:"key_groq",free:true,link:"https://console.groq.com/keys",ph:"gsk_…",base:"https://api.groq.com/openai/v1",json:true,
  pref:[/^llama-3\.3-70b/,/gpt-oss-120b/,/llama-4-maverick/,/llama-4/,/qwen3?-.*32b/,/kimi/,/gpt-oss/,/70b/],def:["llama-3.3-70b-versatile","openai/gpt-oss-120b"]},
 {id:"openrouter",n:"OpenRouter (ücretsiz modeller)",key:"key_openrouter",free:true,link:"https://openrouter.ai/keys",ph:"sk-or-…",base:"https://openrouter.ai/api/v1",json:false,freeOnly:true,
  pref:[/llama-3\.3-70b/,/deepseek-chat/,/gemini.*flash/,/deepseek/,/qwen3?-.*(235|72|32)b/,/mistral-small/,/gpt-oss/,/gemma/,/./],def:["meta-llama/llama-3.3-70b-instruct:free","deepseek/deepseek-chat-v3-0324:free","mistralai/mistral-small-3.2-24b-instruct:free"]},
 {id:"openai",n:"OpenAI (ChatGPT)",key:"key_openai",free:false,link:"https://platform.openai.com/api-keys",ph:"sk-…",base:"https://api.openai.com/v1",json:true,
  pref:[/^gpt-5(\.\d+)?-mini$/,/^gpt-4\.1-mini$/,/^gpt-4o-mini$/,/^gpt-5(\.\d+)?$/,/^gpt-4o$/],def:["gpt-4o-mini","gpt-4.1-mini"]}];
const provKeys=()=>PROV.filter(p=>gl(p.key,""));
const hasAI=()=>provKeys().length>0;
const aiNow=()=>{const p=PROV.find(x=>x.id===gl("lastprov","")&&gl(x.key,""))||provKeys()[0];return p?p.n+" · "+((p.id==="gemini"?gl("gemmodel",""):gl("m_"+p.id,""))||"otomatik"):""};
function parseJ(txt){const s=String(txt).replace(/^```(?:json)?\s*/i,"").replace(/```\s*$/,"").trim();try{return JSON.parse(s)}catch(e){const a=s.indexOf("{"),b=s.lastIndexOf("}");try{if(a>=0&&b>a)return JSON.parse(s.slice(a,b+1))}catch(e2){}}return null}
async function oaModels(p,key,force){const c=gl("ml_"+p.id,null);if(!force&&c&&Date.now()-c.t<3*864e5&&c.m.length)return c.m;
  let r;try{r=await tfetch(p.base+"/models",{headers:{Authorization:"Bearer "+key}})}catch(e){return p.def}
  if(r.status===401)throw{code:"key",detail:p.id+": 401"};if(!r.ok)return p.def;
  const d=await r.json().catch(()=>({}));let ids=(d.data||[]).map(x=>x.id).filter(Boolean);if(p.freeOnly)ids=ids.filter(i=>/:free$/.test(i));
  ids=ids.filter(i=>!/whisper|tts|embed|image|dall|audio|realtime|moderation|transcribe|search|guard|vision|computer|codex|distil|nano/.test(i));
  const rank=i=>{const k=p.pref.findIndex(re=>re.test(i));return k<0?99:k};const m=ids.filter(i=>rank(i)<99).sort((a,b)=>rank(a)-rank(b)).slice(0,6);
  const out=m.length?m:p.def;gs("ml_"+p.id,{t:Date.now(),m:out});return out}
async function oaCall(p,prompt,opt={}){const key=gl(p.key,"");if(!key)throw{code:"nokey"};
  let found=p.def;try{found=await oaModels(p,key)}catch(e){if(e&&e.code==="key")throw e}
  const models=[...new Set([gl("m_"+p.id,""),...found,...p.def].filter(Boolean))].slice(0,4);let last=null;
  for(const m of models){if(opt.deadline&&Date.now()>opt.deadline){last=last||{code:"timeout",detail:"süre doldu"};break}const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),opt.timeout||25000);if(opt.signal)opt.signal.addEventListener("abort",()=>ac.abort());
    const body={model:m,messages:opt.chat?[{role:"system",content:opt.system||""},...opt.chat]:[{role:"user",content:prompt}]};if(!(p.id==="openai"&&/^(gpt-5|o\d)/.test(m)))body.temperature=Math.min(1,opt.temp??.8);if(opt.json&&p.json)body.response_format={type:"json_object"};if(opt.pen&&p.id!=="groq"&&!(p.id==="openai"&&/^(gpt-5|o\d)/.test(m))){body.frequency_penalty=.7;body.presence_penalty=.6}
    const h={"Content-Type":"application/json",Authorization:"Bearer "+key};if(p.id==="openrouter"){h["HTTP-Referer"]=location.origin;h["X-Title"]="Dil Kocu"}
    let r;try{r=await fetch(p.base+"/chat/completions",{method:"POST",signal:ac.signal,headers:h,body:JSON.stringify(body)})}
    catch(e){clearTimeout(tm);if(opt.signal&&opt.signal.aborted)throw{code:"cancelled"};if(!navigator.onLine)throw{code:"offline"};last={code:ac.signal.aborted?"timeout":"net",detail:m+(ac.signal.aborted?": cevap gelmedi":"")};if(last.code==="timeout")break;continue}
    let d={};try{d=await r.json()}catch(e){}clearTimeout(tm);const msg=String((d.error&&(d.error.message||d.error))||"");
    if(r.status===401||(r.status===403&&/key|auth|permission|credential/i.test(msg)))throw{code:"key",detail:p.id+": "+msg.slice(0,140)};
    if(r.status===429||r.status===402){last={code:"quota",detail:m+": "+msg.slice(0,120)};continue}
    if(!r.ok){last={code:r.status===404?"model":r.status===400?"bad":"server",detail:m+": "+r.status+" "+msg.slice(0,120)};if(m===gl("m_"+p.id,""))localStorage.removeItem("dk_m_"+p.id);continue}
    const txt=String((((d.choices||[])[0]||{}).message||{}).content||"").replace(/<think>[\s\S]*?<\/think>/g,"").trim();
    if(!txt){last={code:"empty",detail:m};continue}
    gs("m_"+p.id,m);
    if(opt.json){const j=parseJ(txt);if(j)return j;last={code:"bad",detail:m+": JSON"};continue}
    return txt}
  throw last||{code:"server"}}
const tfetch=(u,o={},ms=8000)=>{const ac=new AbortController(),t=setTimeout(()=>ac.abort(),ms);return fetch(u,Object.assign({},o,{signal:ac.signal})).finally(()=>clearTimeout(t))};
const withTimeout=(pr,ms)=>Promise.race([pr,new Promise((_,j)=>setTimeout(()=>j({code:"timeout",detail:"cevap gelmedi"}),ms))]);
const SPEED=["groq","gemini","openrouter","openai"];
async function gem(prompt,opt={}){const ps=provKeys();if(!ps.length)throw{code:"nokey"};const pref=gl("lastprov","");const ord=opt.order||SPEED,bad=p=>Date.now()-gl("pfail_"+p.id,0)<6e5?1:0;ps.sort((a,b)=>(bad(a)-bad(b))||(opt.order?0:((b.id===pref)-(a.id===pref)))||(ord.indexOf(a.id)-ord.indexOf(b.id)));let last=null;const errs=[];
  for(const p of ps){if(opt.onTry)try{opt.onTry(p)}catch(e){}const sub=Object.assign({},opt,{deadline:Date.now()+(opt.timeout?opt.timeout*1.5:40000)});try{const r=await withTimeout(p.id==="gemini"?gemGoogle(prompt,sub):oaCall(p,prompt,sub),(sub.deadline-Date.now())+8000);if(pref!==p.id)gs("lastprov",p.id);localStorage.removeItem("dk_pfail_"+p.id);return r}
    catch(e){if(e&&(e.code==="cancelled"||e.code==="offline"))throw e;if(e&&e.code!=="safety")gs("pfail_"+p.id,Date.now());errs.push(p.n.split(" (")[0]+": "+gemErr(e)+(e&&e.detail?" ("+e.detail+")":""));last=e}}
  throw Object.assign({},last||{code:"server"},{detail:errs.length>1?errs.join(" | "):(last&&last.detail)})}
const gemErrD=e=>gemErr(e)+(e&&e.detail?" ("+e.detail+")":"");
const gemErr=e=>({timeout:"Yapay zekâ çok geç cevap verdi (zaman aşımı). Tekrar dene.",net:"Yapay zekâ sunucusuna ulaşılamadı. İnternetini kontrol edip tekrar dene.",nokey:"Önce Ayarlar'dan bir yapay zekâ anahtarı gir.",key:"Anahtar geçersiz ya da yetkisiz. Ayarlar'dan kontrol et.",quota:"Ücretsiz kullanım sınırı doldu. Biraz bekle (genelde 1 dakika, günlük sınırda ertesi gün).",offline:"İnternet bağlantısı yok. Yapay zekâ bölümü internet ister.",cancelled:"Durduruldu.",model:"Model bulunamadı.",empty:"Yapay zekâ boş cevap verdi, tekrar dene.",safety:"Yapay zekâ bu mesajı fazla buldu ve cevap vermedi 🙈 Biraz daha hafif yaz."}[e&&e.code]||"Yapay zekâ şu an yanıt veremedi, tekrar dene.");

/* ===== kabuk ===== */
function shell(){
  $("#side").innerHTML=`<div class="brand"><i>${P.flag}</i>${t("appName")}</div>`+["home","today","train","exam","analysis"].map(k=>`<a href="#${k}" data-v="${k}">${ic(k)}${t("nav_"+k)}</a>`).join("")+`<div class="sep"></div>`+MODS_F().map(k=>`<a href="#${k}" data-v="${k}">${ic(k)}${t("m_"+k)}</a>`).join("");
  $("#bottom").innerHTML=["home","today","train","exam","more"].map(k=>`<a href="#${k}" data-v="${k}">${ic(k)}<span>${t("nav_"+k)}</span></a>`).join("");
}
const TITLES={home:()=>t("appName"),today:()=>t("todayPlan"),train:()=>t("nav_train"),exam:()=>t("nav_exam"),analysis:()=>t("nav_analysis"),more:()=>t("nav_more")};
function setTop(v){const title=TITLES[v]?TITLES[v]():t("m_"+v);$("#top").innerHTML=`<button class="back" onclick="history.length>1?history.back():location.hash='home'" aria-label="back" ${["home","train","exam","analysis","more"].includes(v)?'style="visibility:hidden"':""}>‹</button><div class="ttl">${esc(title)}</div><button class="chip-lang" id="langBtn">🇩🇪 → ${uiFlag()}</button>`;
  $("#langBtn").onclick=()=>{location.hash="settings"}}
let curView="";const timers=[];const clearTimers=()=>{timers.forEach(clearInterval);timers.length=0;stopSpeak()};
function route(){
  clearTimers();if(!gl("chosen",0)){welcome();return}const h=(location.hash||"#home").slice(1).split("/")[0];const v=VIEWS[h]?h:"home";
  if(EX&&EX.running&&v!=="exam"){EX=null;toast(t("examAbort"))}
  if(CUR_TASK&&taskView(CUR_TASK)!==v)CUR_TASK=null;
  curView=v;
  $$("#side a,#bottom a").forEach(a=>a.classList.toggle("on",a.dataset.v===v||(v!=="home"&&a.dataset.v==="more"&&MODS_F().includes(v))));
  if(v!=="msg")MSG_CUR=null;document.body.classList.remove("chatmode");setTop(v);const el=$("#view");el.innerHTML="";VIEWS[v](el);taskBar();fab();window.scrollTo(0,0);
}
/* ===== akıllı koç: günlük program ===== */
const taskView=tk=>tk.type==="mix"||tk.type==="train"?"train":tk.type==="aichat"?"msg":tk.type;
const fill=(s,o)=>s.replace(/\{(\w+)\}/g,(m,k)=>o[k]??m);
function daysSince(tp){const l=[...LOG].reverse().find(x=>x.t===tp);if(!l)return null;return Math.round((new Date(today())-new Date(l.d))/864e5)}
function makeDay(){const key="day_"+today();let D=ld(key,null);
  if(D&&D.v===2&&hasStories()&&!D.tasks.some(x=>x.type==="story")){const tk={type:"story",n:4,id:today()+"|"+D.tasks.length,date:today()};D.tasks.splice(1,0,tk);sv(key,D)}
  if(D&&D.v===2&&hasAI()&&!D.tasks.some(x=>x.type==="coach")&&lastAudit()&&lastAudit().d===today()&&coachLeft()>=6){D.tasks.splice(Math.min(2,D.tasks.length),0,{type:"coach",n:Math.min(8,coachLeft()),id:today()+"|c"+lastAudit().id,date:today()});sv(key,D)}
  if(D&&D.v===2)return D;
  const ts=GEN_SET().filter(k=>k!=="word"),wk=curWeek(),focus=(P.plan.topicsByWeek[wk-1]||[]).concat(hasAI()?auditFocus():[]),reasons=[];
  const sc=ts.map(k=>{const a=topicAcc(k),ds=daysSince(k),due=Object.entries(SRS).filter(([r,s])=>r.startsWith(k+"|")&&s.w>0&&s.b<=2).length;
    let s=(a===null?1.2:(1-a)*2.5)+Math.min(ds??3,7)*.15+(focus.includes(k)?.9:0)+Math.min(due,10)*.08+Math.random()*.25;return{k,s,a,ds,due}}).sort((a,b)=>b.s-a.s);
  const A=sc[0],B=sc.find(x=>x.k!==A.k);
  const why=x=>x.a===null?fill(t("r_new"),{t:topicName(x.k)}):x.a<.75?fill(t("r_weak"),{t:topicName(x.k),a:Math.round(x.a*100)}):focus.includes(x.k)?fill(t("r_focus"),{t:topicName(x.k)}):x.ds!=null&&x.ds>=3?fill(t("r_stale"),{t:topicName(x.k),d:x.ds}):fill(t("r_focus"),{t:topicName(x.k)});
  reasons.push(why(A));if(B)reasons.push(why(B));
  const y=new Date(Date.now()-864e5),yk=y.getFullYear()+"-"+String(y.getMonth()+1).padStart(2,"0")+"-"+String(y.getDate()).padStart(2,"0"),yl=LOG.filter(x=>x.d===yk),ya=yl.length?yl.filter(x=>x.ok).length/yl.length:null;
  let n1=12;if(ya!==null&&yl.length>=10){if(ya>=.8){n1=16;reasons.push(fill(t("r_high"),{a:Math.round(ya*100)}))}else if(ya<.5){n1=8;reasons.push(t("r_low"))}}
  const dow=new Date().getDay(),ed=SET.examDate?Math.ceil((new Date(SET.examDate)-new Date(today()))/864e5):null;
  const examDay=dow===6||(ed!==null&&ed>=0&&ed<=21&&dow%3===0);if(examDay&&ed!==null&&ed>=0&&ed<=21)reasons.push(fill(t("r_exam"),{d:ed}));
  const rl=(window.SpeechRecognition||window.webkitSpeechRecognition)?["write","cloze","dict","match","pron"]:["write","cloze","dict","match"],rot=rl[Math.floor(Date.now()/864e5)%rl.length];
  const tasks=[{type:Math.floor(Date.now()/864e5)%3===1?"match":"vocab",n:Math.floor(Date.now()/864e5)%3===1?6:10}];if(hasStories())tasks.push({type:"story",n:4});tasks.push({type:"train",topic:A.k,n:n1});if(B)tasks.push({type:"train",topic:B.k,n:10});
  tasks.push({type:dow%2?"read":"listen",n:3});if(!(rot==="match"&&tasks[0].type==="match"))tasks.push({type:rot,n:rot==="write"?1:rot==="cloze"||rot==="match"?6:3});tasks.push(examDay?{type:"exam",n:12}:{type:"mix",n:15});if(hasAI()){tasks.splice(tasks.length-1,0,{type:"aichat",n:5});if(coachLeft()>=6&&lastAudit()&&(new Date(today())-new Date(lastAudit().d))/864e5<=3)tasks.splice(2,0,{type:"coach",n:Math.min(8,coachLeft())})}
  tasks.forEach((x,i)=>{x.id=today()+"|"+i;x.date=today()});D={v:2,date:today(),tasks,reasons};sv(key,D);return D}
const taskLabel=tk=>tk.type==="train"?`${t("taskTrain")}: ${topicName(tk.topic)}`:t({coach:"taskCoach",aichat:"taskAichat",match:"taskMatch",cloze:"taskCloze",story:"taskStory",vocab:"taskVocab",mix:"taskMix",read:"taskRead",listen:"taskListen",dict:"taskDict",write:"taskWrite",pron:"taskPron",exam:"taskExam"}[tk.type]);
const taskProg=tk=>Math.min(tk.n,LOG.filter(x=>x.k===tk.id).length);
const taskDone=tk=>taskProg(tk)>=tk.n;
function dayState(){const D=makeDay();const done=D.tasks.filter(taskDone).length,next=D.tasks.find(x=>!taskDone(x));return{D,done,next}}
function startTask(tk){CUR_TASK=tk;if(tk.type==="vocab")sv("vMode","mean");if(tk.type==="train"){location.hash="train/"+tk.topic}else location.hash=taskView(tk);if(location.hash.slice(1)===taskView(tk))route()}
function taskBar(){const host=$("#tb");host.innerHTML="";if(!CUR_TASK)return;const tk=CUR_TASK,p=taskProg(tk),d=p>=tk.n;
  const bar=document.createElement("div");bar.className="card";bar.style.cssText="border-color:var(--acc);padding:12px 14px";
  const st=dayState();bar.innerHTML=`<div class="row between"><b>${d?"✅":"🎯"} ${esc(taskLabel(tk))}</b><span class="pill">${p}/${tk.n}</span></div><div class="prog" style="margin:8px 0 0"><i style="width:${p/tk.n*100}%"></i></div>${d?`<div class="row" style="margin-top:10px"><b style="color:var(--ok)">${t("taskDone")}</b>${st.next?`<button class="b pri sm" id="tbNext">${t("nextTask")}: ${esc(taskLabel(st.next))} →</button>`:`<a class="b sm" href="#today">${t("allDone")}</a>`}</div>`:""}`;
  host.appendChild(bar);const nb=$("#tbNext");if(nb)nb.onclick=()=>startTask(st.next)}
let lastDoneToast="";function taskTick(){if(!CUR_TASK)return;if(taskDone(CUR_TASK)&&lastDoneToast!==CUR_TASK.id){lastDoneToast=CUR_TASK.id;toast("✅ "+t("taskDone"))}taskBar()}
addEventListener("hashchange",route);
const seg=(el,val,fn)=>{el.querySelectorAll("button").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.v===String(val)));b.onclick=()=>fn(b.dataset.v)})};

/* ===== paylaş / yükle ===== */
const APP_URL="https://srknyksl50-blip.github.io/Almanca/";
let INSTALL_EVT=null;addEventListener("beforeinstallprompt",e=>{e.preventDefault();INSTALL_EVT=e;const b=$("#instBtn");if(b)b.hidden=false});
function shareApp(){const data={title:"Dil Koçu – B1/B2",text:t("shareText"),url:APP_URL};
  if(navigator.share){navigator.share(data).catch(()=>{})}else{try{navigator.clipboard.writeText(t("shareText")+" "+APP_URL).then(()=>toast(t("linkCopied")))}catch(e){toast(APP_URL)}}}
function installApp(){if(!INSTALL_EVT){toast(t("installHint"));return}INSTALL_EVT.prompt();INSTALL_EVT.userChoice.finally(()=>{INSTALL_EVT=null;const b=$("#instBtn");if(b)b.hidden=true})}
const shareRow=()=>`<div class="row"><button class="b" id="shBtn">📤 ${t("shareApp")}</button><button class="b" id="qrBtn">🔳 ${t("showQR")}</button><button class="b pri" id="instBtn" ${INSTALL_EVT?"":"hidden"}>📲 ${t("installApp")}</button></div>`;
function showQR(){const o=document.createElement("div");o.style.cssText="position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.75);display:grid;place-items:center;padding:20px";
  o.innerHTML=`<div style="background:#fff;border-radius:18px;padding:16px;max-width:360px;width:100%;text-align:center;color:#14161a"><img src="qr.png" alt="QR" style="width:100%;height:auto;display:block"><p style="margin:10px 0 12px;font-weight:600">${t("qrHint")}</p><button class="b dark" style="width:100%">✕</button></div>`;
  o.onclick=()=>o.remove();document.body.appendChild(o)}
const bindShare=()=>{const s=$("#shBtn");if(s)s.onclick=shareApp;const q=$("#qrBtn");if(q)q.onclick=showQR;const i=$("#instBtn");if(i)i.onclick=installApp};
/* ===== görünümler ===== */
const VIEWS={};
function welcome(){const nav=navigator.language||"tr",guess=(UI_LANGS.find(l=>nav.toLowerCase().startsWith(l[0]))||UI_LANGS[0])[0];if(!gl("settings",null)){SET.ui=guess;reloadLang()}
  $("#top").innerHTML=`<div class="ttl">🌍 ${t("chooseLang")}</div>`;$("#bottom").innerHTML="";$("#side").innerHTML="";
  $("#view").innerHTML=`<div class="card" style="max-width:560px;margin:0 auto"><div class="grid" style="grid-template-columns:repeat(2,minmax(0,1fr))">${UI_LANGS.map(([c,f,n])=>`<button class="b" data-u="${c}" style="justify-content:flex-start;${c===SET.ui?"border-color:var(--acc);border-width:2px":""}">${f} ${n}</button>`).join("")}</div>
   <button class="b pri" id="wGo" style="width:100%;margin-top:18px">${t("cont")} →</button></div>`;
  $$("#view [data-u]").forEach(b=>b.onclick=()=>{SET.ui=b.dataset.u;gs("settings",SET);reloadLang();welcome()});
  $$("#view [data-l]").forEach(b=>b.onclick=()=>{SET.lang=b.dataset.l;gs("settings",SET);reloadLang();welcome()});
  $("#wGo").onclick=()=>{gs("settings",SET);gs("chosen",1);shell();if(!ld("placement",null)&&!LOG.length)location.hash="level";route()}}
VIEWS.home=el=>{
  const tod=LOG.filter(x=>x.d===today()),days=[...new Set(LOG.map(x=>x.d))].sort();let streak=0;{let d=new Date();for(;;){const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");if(days.includes(k)){streak++;d.setDate(d.getDate()-1)}else{if(streak===0&&k===today()){d.setDate(d.getDate()-1);continue}break}}}
  const acc=LOG.length?Math.round(LOG.filter(x=>x.ok).length/LOG.length*100):0,pct=Math.min(100,Math.round(tod.length/SET.goal*100));
  const tk=Object.keys(gens());const weak=tk.map(k=>[k,topicAcc(k)]).filter(x=>x[1]!==null).sort((a,b)=>a[1]-b[1])[0];
  const wk=curWeek(),fw=(P.plan.topicsByWeek[wk-1]||[]);
  el.innerHTML=`<div class="card hero"><div class="row between" style="align-items:flex-start"><div><div class="mut small">${P.flag} ${P.name} · ${t("tagline")}</div><h1 style="margin-top:4px">${t("hello")}!</h1></div><div class="ring" style="--p:${pct}"><b>${tod.length}/${SET.goal}</b></div></div>
   <div class="kpis"><div class="kpi"><b>${streak}</b><span>${t("streak")} (${t("days")})</span></div><div class="kpi"><b>%${acc}</b><span>${t("accuracy")}</span></div><div class="kpi"><b>${LOG.length}</b><span>${t("total")}</span></div></div>
   <div class="row"><a class="b" href="#train">${ic("train")} ${t("continueTrain")}</a>${weak?`<button class="b ghost" id="hWeak">${t("weakest")}: ${esc(topicName(weak[0]))}</button>`:""}<a class="b ghost" href="#exam">${t("startExam")}</a></div></div>
   ${(()=>{const s=dayState();return `<div class="card"><div class="row between"><h3 style="margin:0">📋 ${t("todayPlan")}: ${s.done}/${s.D.tasks.length} ${t("dayDone")}</h3>${s.next?`<button class="b pri sm" id="hNext">${t("nextTask")}: ${esc(taskLabel(s.next))} →</button>`:`<span>🎉</span>`}</div><div class="prog" style="margin:10px 0 0"><i style="width:${s.done/s.D.tasks.length*100}%"></i></div></div>`})()}
   <div class="card"><h3 style="margin-top:0">${t("levels")}</h3><div class="lvchips">${tk.map(k=>{const a=topicAcc(k);const c=a===null?"var(--line)":a>=.8?"var(--ok)":a>=.6?"var(--gold)":"var(--bad)";return `<a class="lvchip" href="#train/${k}" style="text-decoration:none;color:inherit"><i style="background:${c}"></i>${esc(topicName(k))} <span class="mut">${t("lv")}${lv(k)}</span></a>`}).join("")}</div></div>
   <div class="grid g3" style="margin-top:14px">${MODS_F().filter(m=>m!=="settings").map(m=>`<a class="card mod" href="#${m}"><span class="ic">${ic(m)}</span><span><b>${t("m_"+m)}</b><span>${t("d_"+m)}</span></span></a>`).join("")}</div>`;
  el.insertAdjacentHTML("beforeend",`<div class="card" style="margin-top:14px">${shareRow()}</div>`);bindShare();
  if(!ld("placement",null))el.firstElementChild.insertAdjacentHTML("afterend",`<a class="card mod" href="#level" style="border-color:var(--acc)"><span class="ic">${ic("level")}</span><span><b>${t("levelCta")}</b><span>${t("d_level")}</span></span></a>`);
  if(weak)$("#hWeak").onclick=()=>location.hash="train/"+weak[0];const hn=$("#hNext");if(hn)hn.onclick=()=>startTask(dayState().next);
};
/* --- seviye testi --- */
let LT=null;
VIEWS.level=el=>{const prev=ld("placement",null);
  if(!LT||!LT.running){el.innerHTML=`<div class="card" style="max-width:760px"><h2>${t("m_level")}</h2><p>${t("levelIntro")}</p>${prev?`<p class="mut">${t("estLevel")}: <b>${prev.est}</b> (%${prev.score}, ${prev.d})</p>`:""}<button class="b pri" id="lGo">${prev?t("retake"):t("start")} →</button></div>`;
    $("#lGo").onclick=()=>{const ts=GEN_SET().filter(k=>k!=="word"&&k!=="gram");const qs=[];const used=new Set();
      [1,3].forEach(lvSet=>shuf(ts).forEach(k=>{if(qs.length>=24)return;for(let i=0;i<10;i++){const s0=LVL[k];LVL[k]=lvSet;const q=build(k);LVL[k]=s0;if(!used.has(q.q)){used.add(q.q);qs.push({...q,lvSet});break}}}));
      LT={running:1,qs:qs.slice(0,24),i:0,res:[]};route()};return}
  const q=LT.qs[LT.i];
  el.innerHTML=`<div class="card" style="max-width:760px"><div class="meta"><span>${t("m_level")} · ${LT.i+1}/${LT.qs.length}</span><span>${esc(topicName(q.t))}</span></div><div class="prog"><i style="width:${LT.i/LT.qs.length*100}%"></i></div><p class="q">${esc(q.q).replace("___",'<span class="gap"></span>').replace("___",'<span class="gap"></span>')}</p><div class="opts ${q.long||q.opts.some(o=>o.length>34)?"long":""}">${q.opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join("")}</div><button class="b" id="lDk" style="margin-top:10px;width:100%">${t("dontKnow")}</button></div>`;
  const ans=i=>{const ok=i===q.ans;LT.res.push({t:q.t,lv:q.lvSet,ok});logAns(q.t,q.r,q.l,ok,i>=0?q.opts[i]:"–",q.right,q.e);LT.i++;if(LT.i>=LT.qs.length)levelDone();else route()};
  el.querySelectorAll(".opt").forEach(b=>b.onclick=()=>ans(+b.dataset.i));$("#lDk").onclick=()=>ans(-1)};
function levelDone(){const R=LT.res;LT=null;const sc=Math.round(R.filter(x=>x.ok).length/R.length*100);const est=sc<40?"A2":sc<70?"B1":"B2";
  const per={};R.forEach(r=>{(per[r.t]=per[r.t]||{e:0,h:0,ne:0,nh:0});if(r.lv===1){per[r.t].ne++;if(r.ok)per[r.t].e++}else{per[r.t].nh++;if(r.ok)per[r.t].h++}});
  Object.entries(per).forEach(([k,p])=>{LVL[k]=p.nh&&p.h===p.nh&&p.e===p.ne?3:p.ne&&p.e===p.ne?2:1});sv("lvl",LVL);
  sv("placement",{d:today(),score:sc,est});const D=ld("day_"+today(),null);if(D&&!LOG.some(x=>x.k&&x.k.startsWith(today()+"|")))sv("day_"+today(),null);
  const el=$("#view");el.innerHTML=`<div class="card" style="max-width:760px"><h2>${t("levelResult")}</h2><p>${t("estLevel")}: <b style="font-size:28px;color:var(--acc)">${est}</b> <span class="mut">(%${sc})</span></p><div class="lvchips">${Object.keys(per).map(k=>`<span class="lvchip">${esc(topicName(k))} · ${t("lv")}${LVL[k]}</span>`).join("")}</div><a class="b pri" href="#today" style="margin-top:16px">${t("startProgram")} →</a></div>`}
/* --- kelime eşleştirme --- */
VIEWS.match=el=>{const est=(ld("placement",{est:"B1"}).est||"B1"),pool=P.V.filter(v=>est==="B2"?true:v.lv==="B1");const pairs=shuf(pool).slice(0,6);let sel=null,miss=0,left=6;const t0=Date.now();const tried=new Set();
  const wtxt=v=>(v.a&&v.a!=="–"?v.a+" ":"")+v.w.replace(/\s*\(.*?\)/g,"");
  el.innerHTML=`<div class="card" style="max-width:760px"><p class="mut" style="margin-top:0">${t("matchHint")}</p><div class="grid" style="grid-template-columns:1fr 1fr;gap:10px"><div id="mL" style="display:grid;gap:8px">${shuf(pairs).map(v=>`<button class="opt" data-w="${esc(v.w)}" dir="ltr">${esc(wtxt(v))}</button>`).join("")}</div><div id="mR" style="display:grid;gap:8px">${shuf(pairs).map(v=>`<button class="opt" data-w="${esc(v.w)}">${esc(tx(v.m))}</button>`).join("")}</div></div><div id="mFb" style="margin-top:12px"></div></div>`;
  const pick=(b,side)=>{if(b.disabled)return;if(!sel||sel.side===side){el.querySelectorAll(".opt").forEach(x=>x.style.outline="");sel={b,side};b.style.outline="3px solid var(--acc)";return}
    const a=sel.b,ok=a.dataset.w===b.dataset.w,w=b.dataset.w;sel=null;a.style.outline="";
    const v=pairs.find(p=>p.w===(side==="L"?b.dataset.w:a.dataset.w));
    if(ok){[a,b].forEach(x=>{x.classList.add("ok");x.disabled=true});left--;speak(wtxt(v));if(!tried.has(w))logAns("match","word|"+w,{tr:w,en:w},true,w,w,{tr:w+" = "+v.m.tr,en:w+" = "+v.m.en});tried.add(w)}
    else{miss++;[a,b].forEach(x=>{x.classList.add("no");setTimeout(()=>x.classList.remove("no"),500)});const lw=side==="L"?b.dataset.w:a.dataset.w;if(!tried.has(lw)){tried.add(lw);const lv=pairs.find(p=>p.w===lw);logAns("match","word|"+lw,{tr:lw,en:lw},false,"",lw,{tr:lw+" = "+lv.m.tr,en:lw+" = "+lv.m.en})}}
    if(!left){$("#mFb").innerHTML=`<div class="fb ok"><b>✓ ${t("perfect")}</b> · ${t("mistakes")}: ${miss} · ${t("time")}: ${Math.round((Date.now()-t0)/1000)} s <div style="margin-top:8px"><button class="b dark" id="mA">${t("next")} →</button></div></div>`;$("#mA").onclick=route}};
  $$("#mL .opt").forEach(b=>b.onclick=()=>pick(b,"L"));$$("#mR .opt").forEach(b=>b.onclick=()=>pick(b,"R"))};
/* --- hikâyede boşluk doldurma --- */
VIEWS.cloze=el=>{const S=STORIES_DE[(storyIdx(today())+1+Math.floor(Math.random()*STORIES_DE.length))%STORIES_DE.length];
  const toks=S.x.split(/(\s+)/);const cand=[];toks.forEach((w,i)=>{const clean=w.replace(/[.,!?;:„“"–()]/g,"");const prev=toks.slice(0,i).join("").trim();if(clean.length>=5&&/^[A-Za-zÄÖÜäöüß]+$/.test(clean)&&prev&&!/[.!?“]$/.test(prev))cand.push(i)});
  const step=Math.max(1,Math.floor(cand.length/6));let picks=[];for(let k=0;k<cand.length&&picks.length<6;k+=step)picks.push(cand[k+Math.floor(Math.random()*Math.min(step,cand.length-k))]);picks=[...new Set(picks)].slice(0,6);
  const ans={},word=i=>toks[i].replace(/[.,!?;:„“"–()]/g,"");let cur=null;
  const draw=(done)=>{el.innerHTML=`<div class="card" style="max-width:820px"><p class="mut" style="margin-top:0">${t("clozeHint")}</p><h3 dir="ltr" style="margin-top:0">${esc(S.t)} <span class="pill">${S.lv}</span></h3><div class="text" dir="ltr" style="line-height:2.1">${toks.map((w,i)=>{if(!picks.includes(i))return esc(w);const punct=w.slice(word(i).length+w.indexOf(word(i)));const pre=w.slice(0,w.indexOf(word(i)));const v=ans[i];const cls=done?(v===word(i)?"ok":"no"):"";return `${esc(pre)}<button class="tok ${cls}" data-g="${i}" style="min-height:34px;padding:2px 10px;${cur===i?"outline:3px solid var(--acc);":""}${cls==="ok"?"background:var(--okbg)":cls==="no"?"background:var(--badbg)":""}">${v?esc(v):"_____"}</button>${done&&v!==word(i)?` <b style="color:var(--ok)">${esc(word(i))}</b>`:""}${esc(punct)}`}).join("")}</div>
    <div class="pool" id="cbank" style="margin-top:12px" dir="ltr">${shuf(picks.map(word)).filter(w=>!Object.values(ans).includes(w)||done).map(w=>`<button class="tok" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div>
    <div class="row" style="margin-top:12px">${done?`<button class="b dark" id="cN">${t("next")} →</button>`:`<button class="b pri" id="cC" ${Object.keys(ans).length<picks.length?"disabled":""}>${t("check")}</button><button class="b" id="cX">${t("clear")}</button>`}</div><div id="cFb"></div></div>`;
    el.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{if(done)return;const g=+b.dataset.g;if(ans[g]){delete ans[g];cur=g}else cur=g;draw()});
    el.querySelectorAll("#cbank [data-w]").forEach(b=>b.onclick=()=>{if(done)return;const g=cur!=null&&!ans[cur]?cur:picks.find(p=>!ans[p]);if(g==null)return;ans[g]=b.dataset.w;cur=picks.find(p=>!ans[p])??null;draw()});
    if(done){$("#cN").onclick=route;const k=picks.filter(i=>ans[i]===word(i)).length;$("#cFb").innerHTML=`<div class="fb ${k===picks.length?"ok":"no"}"><b>${k}/${picks.length}</b></div>`}
    else{$("#cX").onclick=()=>{Object.keys(ans).forEach(k=>delete ans[k]);cur=null;draw()};$("#cC").onclick=()=>{picks.forEach(i=>logAns("cloze","cloze|"+word(i),{tr:S.t,en:S.t},ans[i]===word(i),ans[i]||"–",word(i),{tr:"",en:""}));draw(true)}}};
  cur=picks[0];draw()};
/* --- AI partner (Gemini) --- */
const AISC=[
 {id:"freund",n:"Arkadaş (Max)",d:"Max, 28, dein guter Freund aus dem Deutschkurs. Ihr duzt euch. Locker, humorvoll, fragt nach Alltag, Plänen und Hobbys.",f:"Hey! Na, wie war dein Tag? Hast du am Wochenende schon was vor?"},
 {id:"freundin",n:"Kız arkadaş (Lena)",d:"Lena, deine Freundin; ihr seid seit einem halben Jahr zusammen und duzt euch. Liebevoll, warmherzig, manchmal neckisch. Alltag, Gefühle, Pläne für Dates. Immer respektvoll und jugendfrei.",f:"Hallo Schatz! Ich hab gerade an dich gedacht. Wie geht's dir heute?"},
 {id:"kollege",n:"İş arkadaşı",d:"Julia, deine Kollegin im Büro. Ihr duzt euch. Projekte, Meetings, Mittagspause, Urlaub.",f:"Guten Morgen! Hast du kurz Zeit? Es geht um das Meeting am Donnerstag."},
 {id:"arzt",n:"Doktor",d:"Dr. Becker, Hausarzt. Höflich, siezt, fragt nach Beschwerden, gibt Ratschläge, Rezept oder Krankschreibung.",f:"Guten Tag, nehmen Sie bitte Platz. Was führt Sie heute zu mir?"},
 {id:"vermieter",n:"Ev sahibi",d:"Herr Krause, Vermieter. Etwas mürrisch aber fair, siezt. Reparaturen, Nebenkosten, Kaution, Hausordnung.",f:"Krause hier. Sie hatten wegen eines Problems in der Wohnung angerufen?"},
 {id:"amt",n:"Resmî daire",d:"Frau Schmidt, Sachbearbeiterin im Bürgeramt. Sachlich, siezt, fragt nach Dokumenten, erklärt Abläufe.",f:"Guten Tag. Worum geht es heute?"},
 {id:"bewerbung",n:"İş görüşmesi",d:"Frau Weber, Personalchefin. Vorstellungsgespräch, siezt: Erfahrung, Stärken, Schwächen, Motivation, Gehalt.",f:"Herzlich willkommen! Erzählen Sie doch bitte zuerst etwas über sich."},
 {id:"pruefung",n:"Sınav (Sprechen)",d:"Prüferin der Goethe/telc-Prüfung. Simuliere die mündliche Prüfung: erst gemeinsam etwas planen (du bist der Partner), dann eine kurze Präsentation mit Fragen. Nach etwa 10 Wechseln gibst du eine Bewertung mit Punkten, Stärken und Verbesserungen in der Erklärungssprache.",f:"Guten Tag! Im ersten Teil planen wir zusammen: Ihr Deutschkurs möchte eine Abschiedsfeier für die Lehrerin organisieren. Was schlagen Sie vor?"},
 {id:"kellner",n:"Restoran",d:"Kellner in einem Restaurant in München. Freundlich, siezt, Bestellung, Empfehlungen, Rechnung.",f:"Guten Abend! Haben Sie reserviert?"},
 {id:"custom",n:"Kendi senaryom",d:"",f:""}];
const AIEX={mc:"Multiple Choice mit genau 3 Optionen ('options'), 'answer' ist der Text der richtigen Option",gap:"Lückentext: deutscher Satz mit ___ für EIN fehlendes Wort; 'answer' ist die Ergänzung, keine 'options'",trans:"Übersetzung: 'q' ist ein Satz in der Erklärungssprache, 'answer' die beste deutsche Übersetzung, keine 'options'",transform:"Satzumformung: 'q' enthält einen deutschen Satz und eine Anweisung (z. B. ins Passiv, mit obwohl verbinden), 'answer' der umgeformte Satz, keine 'options'",vocab:"Wortschatz-Multiple-Choice mit 3 Optionen ('options') zu Bedeutung oder Artikel, 'answer' ist der Text der richtigen Option"};
VIEWS.ai=el=>{if(!hasAI()){location.hash="settings";return}
  const tab=ld("aiTab","chat"),lvl=ld("aiLvl",(ld("placement",{est:"B1"}).est||"B1").replace("A2","B1")),EXL=LANGNAME[SET.ui]||"Türkisch";
  el.innerHTML=`<div class="row between"><div class="seg" id="aiT"><button data-v="chat">Sohbet</button><button data-v="ex">Alıştırma üret</button><button data-v="write">Yazı düzelt</button><button data-v="story">Hikâye üret</button></div><div class="seg" id="aiL"><button data-v="B1">B1</button><button data-v="B2">B2</button></div></div><div id="aiBox"></div>`;
  seg($("#aiT"),tab,v=>{sv("aiTab",v);route()});seg($("#aiL"),lvl,v=>{sv("aiLvl",v);route()});
  const box=$("#aiBox");
  if(tab==="chat"){let sc=ld("aiScen","freund");const chats=ld("aiChats",{});let busy=false;
    const cur=()=>AISC.find(s=>s.id===sc)||AISC[0];
    const hist=()=>{if(!chats[sc]){const s=cur();chats[sc]=s.f?[{r:"ai",t:s.f}]:[]}return chats[sc]};
    const save=()=>{Object.keys(chats).forEach(k=>{if(chats[k].length>80)chats[k]=chats[k].slice(-80)});sv("aiChats",chats)};
    box.innerHTML=`<div class="seg" id="aiS">${AISC.map(s=>`<button data-v="${s.id}">${esc(s.n)}</button>`).join("")}</div><p class="small mut" id="aiSd" style="margin:0 0 8px"></p><textarea id="aiCu" rows="2" hidden placeholder="Kendi senaryon (Almanca ya da Türkçe): ör. Fitness salonunda antrenöre program soruyorum."></textarea>
     <div class="card"><div id="aiChat"></div><div class="row" style="margin-top:10px;flex-wrap:nowrap;align-items:flex-end"><textarea id="aiIn" rows="1" style="min-height:46px" placeholder="Almanca yaz… (Enter = gönder)"></textarea><button class="b pri" id="aiSend">Gönder</button></div>
     <div class="row between small" style="margin-top:8px"><label class="row" style="gap:6px"><input type="checkbox" id="aiCorr" ${ld("aiCorr",true)?"checked":""} style="width:20px;height:20px"> Mesajlarımı düzelt</label><button class="b sm" id="aiReset">Sohbeti sıfırla</button></div></div>`;
    const drawS=()=>{seg($("#aiS"),sc,v=>{sc=v;sv("aiScen",v);drawS();draw()});const s=cur();$("#aiCu").hidden=s.id!=="custom";$("#aiSd").textContent=s.id==="custom"?"Senaryoyu yaz, sonra ilk mesajını gönder.":s.d};
    $("#aiCu").value=ld("aiCuTxt","");$("#aiCu").oninput=()=>sv("aiCuTxt",$("#aiCu").value);$("#aiCorr").onchange=e=>sv("aiCorr",e.target.checked);
    const draw=()=>{const c=$("#aiChat"),h=hist();if(!h.length){c.innerHTML=`<p class="mut" style="text-align:center">Almanca yazarak başla.</p>`;return}
      c.innerHTML=h.map((m,i)=>m.r==="me"?`<div class="bub me">${esc(m.t)}</div>${m.c?`<div class="corr ${m.ok?"":"err"}"><b>${m.ok?"✓":"✎"}</b>${esc(m.c)}</div>`:""}`:`<div class="bub ai">${esc(m.t)}${m.tr?`<div class="btr">${esc(m.tr)}</div>`:""}<div class="btools"><button data-a="tr" data-i="${i}">${m.tr?"Çeviriyi gizle":"Çevir"}</button><button data-a="say" data-i="${i}">🔊</button></div></div>`).join("")+(busy?`<div class="bub ai mut">yazıyor…</div>`:"");
      c.scrollTop=c.scrollHeight;
      c.querySelectorAll("button[data-a]").forEach(b=>b.onclick=async()=>{const m=hist()[+b.dataset.i];if(b.dataset.a==="say"){speak(m.t,.95);return}
        if(m.tr){delete m.tr;save();draw();return}try{m.tr=(await gem(`Übersetze ins ${EXL}. Antworte nur mit der Übersetzung:\n\n${m.t}`,{temp:.2})).trim();save();draw()}catch(e){toast(gemErr(e))}})};
    const send=async()=>{const t0=$("#aiIn").value.trim();if(!t0||busy)return;const h=hist();h.push({r:"me",t:t0});$("#aiIn").value="";busy=true;draw();
      const s=cur(),desc=s.id==="custom"?($("#aiCu").value.trim()||"Ein freundlicher Gesprächspartner im Alltag."):s.d;
      const tr=h.slice(-24).map(m=>(m.r==="me"?"Lernende/r: ":"Du: ")+m.t).join("\n");
      const p=`Du spielst eine Rolle in einem Deutsch-Übungsgespräch. Die lernende Person spricht ${EXL} als Erklärungssprache und bereitet sich auf die Prüfung Niveau ${lvl} vor.
Rolle/Situation: ${desc}
Regeln: Bleib in der Rolle. Antworte natürlich auf Deutsch, passend zu ${lvl}, 1–4 kurze Sätze, oft mit einer Rückfrage. Keine sexuellen, gewalttätigen oder beleidigenden Inhalte.
${$("#aiCorr").checked?`Prüfe die LETZTE Nachricht der lernenden Person auf Fehler (Grammatik, Wortstellung, Wortwahl, Rechtschreibung, Großschreibung). Erkläre sie kurz auf ${EXL} und gib die korrigierte deutsche Version. Ist sie fehlerfrei: "ok": true und ein kurzes Lob auf ${EXL}.`:`Korrigiere nichts: "correction": "", "ok": true.`}
Gespräch:
${tr}
Antworte NUR mit JSON: {"reply":"...","ok":true,"correction":"..."}`;
      try{const r=await gem(p,{json:true});const me=h[h.length-1];me.c=String(r.correction||"").trim();me.ok=!!r.ok;h.push({r:"ai",t:String(r.reply||"…").trim()});logAns("aichat","aichat|"+sc,{tr:s.n,en:s.n},!!r.ok,t0,"",{tr:me.c,en:me.c})}
      catch(e){h.pop();$("#aiIn").value=t0;toast(gemErr(e))}busy=false;save();draw()};
    $("#aiSend").onclick=send;$("#aiIn").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send()}});
    let armed=0;$("#aiReset").onclick=()=>{if(!armed){armed=1;$("#aiReset").textContent=t("sure");return}delete chats[sc];save();route()};
    drawS();draw();return}
  if(tab==="ex"){let EX=ld("aiEx",null);
    box.innerHTML=`<div class="card"><div class="grid g2"><div><label class="small mut" for="aiTop">Konu</label><select id="aiTop">${["Karışık (sınav tarzı)"].concat(Object.keys(gens()).map(topicName)).concat(["Wortschatz: Arbeit","Wortschatz: Wohnen und Behörden","Wortschatz: Gesundheit","Redemittel für E-Mails"]).map(x=>`<option>${esc(x)}</option>`).join("")}</select></div>
      <div><label class="small mut" for="aiTy">Tür</label><select id="aiTy"><option value="mc">Çoktan seçmeli</option><option value="gap">Boşluk doldurma (yazarak)</option><option value="trans">Çeviri → Almanca</option><option value="transform">Cümle dönüştürme</option><option value="vocab">Kelime</option></select></div></div>
      <input id="aiFree" placeholder="Ya da kendi konunu yaz: ör. Präpositionen mit Dativ" style="margin-top:10px"><div class="row" style="margin-top:10px"><button class="b pri" id="aiGo">8 soruluk set üret</button><span class="small mut" id="aiSt"></span></div></div><div class="card" id="aiExB" hidden></div>`;
    const drawEx=()=>{const b=$("#aiExB");if(!EX){b.hidden=true;return}b.hidden=false;const ok=EX.items.filter((x,i)=>EX.ans[i]&&EX.ans[i].ok).length;
      b.innerHTML=`<div class="row between"><b>${esc(EX.title)}</b><span class="small mut">${ok}/${EX.items.length}</span></div>`+EX.items.map((it,i)=>{const a=EX.ans[i],op=Array.isArray(it.options)&&it.options.length?it.options:null;
        return `<div class="qa"><p class="q" style="font-size:17px">${i+1}. ${esc(it.q)}</p>${op?`<div class="opts long">${op.map((o,j)=>`<button class="opt ${a?(o===it.answer?"ok":a.g===o?"no":""):""}" data-i="${i}" data-j="${j}" ${a?"disabled":""}>${esc(o)}</button>`).join("")}</div>`:`<div class="row"><input type="text" id="aiA${i}" ${a?"disabled":""} value="${a?esc(a.g):""}" style="flex:1 1 200px" autocapitalize="off"><button class="b" data-c="${i}" ${a?"disabled":""}>${t("check")}</button></div>`}
        ${a?`<div class="fb ${a.ok?"ok":"no"}"><b>${a.ok?"✓":t("rightAns")+": "+esc(it.answer)}</b><small>${esc(it.explain||"")}</small></div>`:""}</div>`}).join("")+`<button class="b pri" id="aiNew" style="margin-top:10px">Yeni set üret</button>`;
      b.querySelectorAll(".opt").forEach(x=>x.onclick=()=>{const i=+x.dataset.i,it=EX.items[i],g=it.options[+x.dataset.j];EX.ans[i]={g,ok:g===it.answer};logAns("aiex","aiex|"+it.q,{tr:EX.title,en:EX.title},g===it.answer,g,it.answer,{tr:it.explain||"",en:it.explain||""});sv("aiEx",EX);drawEx()});
      b.querySelectorAll("button[data-c]").forEach(x=>x.onclick=()=>{const i=+x.dataset.c,it=EX.items[i],g=$("#aiA"+i).value;if(!g.trim())return;const ok=String(it.answer).split(/\s*\/\s*/).some(a=>norm(a)===norm(g));EX.ans[i]={g,ok};logAns("aiex","aiex|"+it.q,{tr:EX.title,en:EX.title},ok,g,it.answer,{tr:it.explain||"",en:it.explain||""});sv("aiEx",EX);drawEx()});
      $("#aiNew").onclick=go};
    const go=async()=>{const topic=$("#aiFree").value.trim()||$("#aiTop").value,ty=$("#aiTy").value;$s("#aiGo").disabled=true;$s("#aiSt").textContent="Hazırlanıyor…";
      try{const r=await gem(`Erstelle 8 abwechslungsreiche Deutsch-Übungsaufgaben (Niveau ${lvl}, Goethe/telc-Vorbereitung). Thema: ${topic}. Typ: ${AIEX[ty]}. Jede Aufgabe hat "explain": kurze Regel-Erklärung auf ${EXL}. Prüfe, dass jede Antwort eindeutig richtig ist.
Antworte NUR mit JSON: {"title":"...","items":[{"q":"...","options":["..","..",".."],"answer":"...","explain":"..."}]}`,{json:true,temp:.9});
        if(!r||!Array.isArray(r.items)||!r.items.length)throw{code:"empty"};EX={title:r.title||topic,items:r.items.slice(0,10),ans:{}};sv("aiEx",EX);drawEx();$s("#aiSt").textContent=""}
      catch(e){$s("#aiSt").textContent=gemErr(e)}$s("#aiGo").disabled=false};
    $s("#aiGo").onclick=go;drawEx();return}
  if(tab==="write"){box.innerHTML=`<div class="card"><div class="grid g2"><div><label class="small mut" for="aiWt">Metin türü</label><select id="aiWt">${P.W.map(w=>`<option>${esc(w.t)}</option>`).join("")}<option>Freier Text</option></select></div><div><label class="small mut" for="aiWk">Görev (isteğe bağlı)</label><input id="aiWk" placeholder="ör. Party absagen"></div></div>
      <textarea id="aiWx" rows="9" style="margin-top:10px" placeholder="Almanca metnini yaz…">${esc(ld("aiWtxt",""))}</textarea><div class="row" style="margin-top:10px"><button class="b pri" id="aiWg">Düzelt ve puanla</button><span class="small mut" id="aiWs"></span></div></div><div class="card" id="aiWo" hidden><div class="text" id="aiWr" style="background:none;padding:0"></div></div>`;
    $("#aiWx").oninput=()=>sv("aiWtxt",$("#aiWx").value);
    $s("#aiWg").onclick=async()=>{const x=$("#aiWx").value.trim();if((x.match(/\S+/g)||[]).length<8){$s("#aiWs").textContent=t("writeMore");return}
      const task=P.W.find(w=>w.t===$("#aiWt").value);$s("#aiWo").hidden=false;$s("#aiWr").textContent="Yapay zekâ metnini okuyor…";$s("#aiWg").disabled=true;
      try{const r=await gem(`Du bist erfahrene/r Goethe/telc-Prüfer/in. Bewerte und korrigiere diesen Text (Zielniveau ${lvl}). Erklärungssprache: ${EXL}.
Texttyp: ${$("#aiWt").value}${task?`\nAufgabe: ${task.task}\nInhaltspunkte: ${task.pts.join(" | ")}`:""}${$("#aiWk").value.trim()?`\nZusatz: ${$("#aiWk").value.trim()}`:""}
TEXT:
${x}
Schreibe auf ${EXL} (Korrekturen auf Deutsch), einfacher Text ohne Markdown-Zeichen, in diesen Abschnitten:
PUNKTE: x/100 (Bestehen ab 60) + ein Satz Gesamturteil
1) INHALT UND AUFGABE
2) KOMMUNIKATION UND STIL (Anrede, Gruß, du/Sie, Aufbau, Konnektoren)
3) FEHLER: die wichtigsten 6–12, je Zeile: falsch → richtig (kurze Regel)
4) KORRIGIERTER TEXT
5) TIPPS: 3 konkrete Tipps und 3 nützliche Redemittel`,{temp:.3});$s("#aiWr").textContent=r;const sc=+(r.match(/(\d{1,3})\s*\/\s*100/)||[])[1];logAns("write","aiwrite|"+Date.now(),{tr:$("#aiWt").value,en:$("#aiWt").value},sc>=60,(sc||"?")+"%","",{tr:"",en:""})}
      catch(e){$s("#aiWr").textContent=gemErr(e)}$s("#aiWg").disabled=false};return}
  /* hikâye */
  let LIB=ld("aiLib",[]),cur=LIB.find(s=>s.id===ld("aiStoryCur",0))||LIB[0]||null;sv("aiStoryCur",0);
  box.innerHTML=`<div class="card"><div class="grid g2"><div><label class="small mut" for="aiSt2">Konu (isteğe bağlı)</label><input id="aiSt2" placeholder="ör. Arbeit, Liebe, Reise, Behörde"></div><div><label class="small mut" for="aiLen">Uzunluk</label><select id="aiLen"><option value="120">Kısa</option><option value="200" selected>Orta</option><option value="300">Uzun</option></select></div></div>
    <div class="row" style="margin-top:10px"><button class="b pri" id="aiSg">Yeni hikâye yaz</button><span class="small mut" id="aiSs"></span></div></div><div class="card" id="aiSb" hidden></div><div class="card"><h3 style="margin-top:0">Hikâye kitaplığım</h3><div id="aiLibB" class="lvchips"></div></div>`;
  const drawSt=()=>{const b=$("#aiSb");if(!cur){b.hidden=true;return}b.hidden=false;const st=cur;
    b.innerHTML=`<div class="row between"><h2 style="margin:0" dir="ltr">${esc(st.title)}</h2><span class="pill">${esc(st.lv)}</span></div><div class="text" dir="ltr" style="margin-top:10px;font-size:17px">${esc(st.text)}</div>
     ${st.words.length?`<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:700">📖 ${t("keyWords")}</summary>${st.words.map(w=>`<div class="qa"><b dir="ltr">${esc(w[0])}</b> <span class="mut">— ${esc(w[1])}</span></div>`).join("")}</details>`:""}
     ${st.questions.map((q,i)=>{const a=st.ans[i];return `<div class="qa"><p class="q" style="font-size:17px" dir="ltr">${i+1}. ${esc(q.q)}</p><div class="opts long" dir="ltr">${(q.options||[]).map((o,j)=>`<button class="opt ${a!=null?(j===q.answer?"ok":a===j?"no":""):""}" data-i="${i}" data-j="${j}" ${a!=null?"disabled":""}>${esc(o)}</button>`).join("")}</div></div>`}).join("")}`;
    b.querySelectorAll(".opt").forEach(x=>x.onclick=()=>{const i=+x.dataset.i,j=+x.dataset.j;st.ans[i]=j;logAns("story","aistory|"+st.id+"|"+i,{tr:st.title,en:st.title},j===st.questions[i].answer,st.questions[i].options[j],st.questions[i].options[st.questions[i].answer],{tr:"",en:""});sv("aiLib",LIB);drawSt();drawL()})};
  const drawL=()=>{const L=$("#aiLibB");L.innerHTML=LIB.length?LIB.map(s=>`<button class="lvchip" data-id="${s.id}" style="cursor:pointer;${cur&&cur.id===s.id?"border-color:var(--acc)":""}">${Object.keys(s.ans).length===s.questions.length&&s.questions.length?"✓ ":""}${esc(s.title)} · ${esc(s.lv)}</button>`).join(""):`<span class="small mut">Ürettiğin hikâyeler burada birikir.</span>`;
    L.querySelectorAll("button").forEach(x=>x.onclick=()=>{cur=LIB.find(s=>s.id===+x.dataset.id);drawSt();drawL();window.scrollTo(0,0)})};
  $s("#aiSg").onclick=async()=>{$s("#aiSg").disabled=true;$s("#aiSs").textContent="Yazılıyor…";const topic=$("#aiSt2").value.trim(),seen=LIB.slice(0,15).map(s=>s.title).concat((window.STORIES_DE||[]).map(s=>s.t)).slice(0,45).join("; ");
    try{const r=await gem(`Schreibe eine neue, interessante kurze Geschichte auf Deutsch (Niveau ${lvl}, Prüfungsvorbereitung), etwa ${$("#aiLen").value} Wörter, Alltag in Deutschland, mit natürlichen Dialogen.${topic?` Thema: ${topic}.`:" Wähle ein abwechslungsreiches Thema."} Nicht wiederholen: ${seen}.
Dazu 8 wichtige Wörter (Nomen mit Artikel) mit Bedeutung auf ${EXL}, und 5 Verständnisfragen auf Deutsch mit je 3 Optionen ("answer" = Index der richtigen Option).
Antworte NUR mit JSON: {"title":"...","text":"...","words":[["der Termin","..."]],"questions":[{"q":"...","options":["..","..",".."],"answer":0}]}`,{json:true,temp:1});
      if(!r||!r.text)throw{code:"empty"};cur={id:Date.now(),lv:lvl,title:r.title||"Geschichte",text:r.text,words:Array.isArray(r.words)?r.words:[],questions:Array.isArray(r.questions)?r.questions.filter(q=>Array.isArray(q.options)&&q.options.length>=2):[],ans:{}};
      LIB.unshift(cur);LIB=LIB.slice(0,60);sv("aiLib",LIB);drawSt();drawL();$s("#aiSs").textContent=""}catch(e){$s("#aiSs").textContent=gemErr(e)}$s("#aiSg").disabled=false};
  drawSt();drawL()};
VIEWS.story=el=>{if(!hasStories()){location.hash="home";return}const tdk=today(),ti=storyIdx(tdk);let sel=+(location.hash.split("/")[1]??ti);if(!(sel>=0&&sel<STORIES_DE.length))sel=ti;
  const S=STORIES_DE[sel],readSet=ld("storiesRead",[]);
  const past=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-i*864e5);return storyIdx(dkOf(d))});
  el.innerHTML=`<div class="card" style="max-width:820px"><div class="row between"><span class="pill">${sel===ti?"📅 "+t("storyOf"):""}${S.lv}</span>${readSet.includes(sel)?`<span class="pill" style="color:var(--ok)">✓ ${t("storyRead")}</span>`:""}</div>
   <h2 style="margin:10px 0 12px" dir="ltr">${esc(S.t)}</h2><div class="text" dir="ltr" style="font-size:17.5px">${esc(S.x)}</div>
   <details style="margin-top:12px"><summary style="cursor:pointer;font-weight:700">📖 ${t("keyWords")}</summary><div style="margin-top:6px">${S.w.map(w=>`<div class="qa"><b dir="ltr">${esc(w[0])}</b> <span class="mut">— ${esc(SET.ui==="tr"?w[1]:w[2])}</span></div>`).join("")}</div></details>
   <h3>${t("chooseAns")}</h3><div id="sQ" dir="ltr">${qaBlock(S.q,"mc")}</div><div class="row" style="margin-top:12px"><button class="b pri" id="sC">${t("check")}</button></div><div id="sFb"></div></div>
   <div class="card" style="max-width:820px"><h3 style="margin-top:0">${t("prevStories")}</h3><div class="lvchips">${[...new Set(past)].map((i,k)=>`<a class="lvchip" href="#story/${i}" style="text-decoration:none;color:inherit;${i===sel?"border-color:var(--acc)":""}">${readSet.includes(i)?"✓ ":""}${esc(STORIES_DE[i].t)}</a>`).join("")}</div></div>`;
  const ans=qaBind($("#sQ"));let checked=false;
  $("#sC").onclick=()=>{const k=qaCheck($("#sQ"),S.q,"mc",ans);if(!checked){checked=true;S.q.forEach((q,j)=>logAns("story","story|"+sel+"|"+j,{tr:S.t,en:S.t},ans[j]===q[2],ans[j]!=null?q[1][ans[j]]:"–",q[1][q[2]],{tr:"",en:""}));if(!readSet.includes(sel)){readSet.push(sel);sv("storiesRead",readSet)}}
    $("#sFb").innerHTML=`<div class="fb ${k===S.q.length?"ok":"no"}"><b>${k}/${S.q.length}</b></div>`}};
VIEWS.today=el=>{const {D,done,next}=dayState();
  el.innerHTML=`<div class="card hero"><div class="row between"><div><div class="mut small">${new Date().toLocaleDateString(SET.ui,{weekday:"long",day:"numeric",month:"long"})}</div><h2 style="margin:4px 0 0;color:#fff">${t("todayPlan")}</h2></div><div class="ring" style="--p:${Math.round(done/D.tasks.length*100)}"><b>${done}/${D.tasks.length}</b></div></div>
   ${next?`<button class="b" id="tdGo" style="margin-top:14px">▶ ${t("nextTask")}: ${esc(taskLabel(next))}</button>`:`<p style="margin:14px 0 0;font-weight:700">${t("allDone")}</p>`}</div>
   <div class="card"><div>${D.tasks.map((tk,i)=>{const d=taskDone(tk),cur=next===tk,lock=!d&&!cur,p=taskProg(tk);return `<div class="task ${d?"done":cur?"cur":"lock"}"><span class="n">${d?"✓":i+1}</span><div class="bd"><b>${esc(taskLabel(tk))}</b><div class="small mut">${p}/${tk.n}${lock?" · 🔒 "+t("locked"):""}</div></div>${cur?`<button class="b pri sm" data-i="${i}">${p?t("continueTask"):t("startTask")}</button>`:""}</div>`}).join("")}</div><p class="small mut" style="margin-bottom:0">${t("autoMark")}</p></div>
   <div class="card"><h3 style="margin-top:0">🧠 ${t("coach")} · ${t("why")}</h3><ul style="margin:0;padding-inline-start:1.2em">${D.reasons.map(r=>`<li>${esc(r)}</li>`).join("")}</ul></div>`;
  if(next)$("#tdGo").onclick=()=>startTask(next);el.querySelectorAll("button[data-i]").forEach(b=>b.onclick=()=>startTask(D.tasks[+b.dataset.i]))};
VIEWS.more=el=>{el.innerHTML=`<div class="card" style="margin-bottom:14px">${shareRow()}</div><div class="grid g3">${["train","exam","analysis"].concat(MODS_F()).map(m=>`<a class="card mod" href="#${m}"><span class="ic">${ic(m)}</span><span><b>${["train","exam","analysis"].includes(m)?t("nav_"+m):t("m_"+m)}</b><span>${t("d_"+m)}</span></span></a>`).join("")}</div>`;bindShare()};

/* --- antrenman --- */
let TR={};
VIEWS.train=el=>{
  const only=(location.hash.split("/")[1])||null;const ks=Object.keys(gens());
  el.innerHTML=`<div class="seg" id="tTop"><button data-v="">${t("mixed")}</button>${ks.map(k=>`<button data-v="${k}">${esc(topicName(k))}<small>${t("lv")}${lv(k)}</small></button>`).join("")}</div><div class="card" id="tBox"></div>`;
  seg($("#tTop"),only||"",v=>{location.hash=v?"train/"+v:"train"});
  if(CUR_TASK&&(CUR_TASK.type==="train"||CUR_TASK.type==="mix")){const left=Math.max(1,CUR_TASK.n-taskProg(CUR_TASK));tStart(CUR_TASK.type==="train"?CUR_TASK.topic:null,left);return}
  if(only||TR.auto){TR.auto=0;tStart(only)}else tHome();
};
function tHome(){const box=$("#tBox");const weak=Object.keys(gens()).map(k=>[k,topicAcc(k)]).filter(x=>x[1]!==null).sort((a,b)=>a[1]-b[1]).slice(0,3);
  box.innerHTML=`<p class="q" style="font-size:18px;font-weight:600">${t("trainIntro")}</p>${weak.length?`<p class="mut">${t("weakest")}: ${weak.map(([k,a])=>`<b>${esc(topicName(k))}</b> (%${Math.round(a*100)})`).join(", ")}</p>`:""}<div class="row"><button class="b pri" id="tGo">${t("start")}: ${t("mixed")} (15)</button></div>`;
  $("#tGo").onclick=()=>tStart(null)}
function tStart(only,max){TR={only,n:0,ok:0,max:max||(only?12:15),wrong:[]};tNext()}
function tNext(){const box=$("#tBox");if(!box)return;
  if(TR.n>=TR.max){box.innerHTML=`<p class="q">${t("sessionDone")}: ${TR.ok}/${TR.max} (%${Math.round(TR.ok/TR.max*100)})</p>${TR.wrong.length?`<h3>${t("mistakesRules")}</h3>${TR.wrong.map(w=>`<div class="qa"><b>${esc(tx(w.l))}</b><br><span class="small">${t("yourAns")}: <span style="color:var(--bad)">${esc(w.g)}</span> · ${t("rightAns")}: <span style="color:var(--ok)">${esc(w.right)}</span></span><br><span class="small mut">${esc(tx(w.e))}</span></div>`).join("")}`:`<p>${t("noMistakes")}</p>`}<div class="row" style="margin-top:12px"><button class="b pri" id="tAg">${t("newSession")}</button><a class="b" href="#analysis">${t("toAnalysis")}</a></div>`;$("#tAg").onclick=()=>tStart(TR.only);return}
  const q=nextQ(TR.only);const long=q.long||q.opts.some(o=>o.length>34);
  box.innerHTML=`<div class="meta"><span>${TR.n+1}/${TR.max} · ${esc(topicName(q.t))} · ${t("level")} ${lv(q.t)}</span><span>✓ ${TR.ok}</span></div><div class="prog"><i style="width:${TR.n/TR.max*100}%"></i></div><p class="q">${esc(q.q).replace("___",'<span class="gap"></span>').replace("___",'<span class="gap"></span>')}</p><div class="opts ${long?"long":""}">${q.opts.map((o,i)=>`<button class="opt" data-i="${i}">${esc(o)}</button>`).join("")}</div><div id="tFb"></div>`;
  box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i,ok=i===q.ans;TR.n++;if(ok)TR.ok++;else TR.wrong.push({...q,g:q.opts[i]});
    const ch=logAns(q.t,q.r,q.l,ok,q.opts[i],q.right,q.e);
    box.querySelectorAll(".opt").forEach(o=>{o.disabled=true;if(+o.dataset.i===q.ans)o.classList.add("ok")});if(!ok)b.classList.add("no");
    $("#tFb").innerHTML=`<div class="fb ${ok?"ok":"no"}"><b>${ok?"✓ "+t("correct"):"✗ "+t("rightAns")+": "+esc(q.right)}</b><small>${esc(tx(q.e))}</small>${ch?`<small><b>${ch==="up"?"🎉 ":""}${esc(topicName(q.t))}: ${t(ch==="up"?"lvUp":"lvDown")}</b></small>`:""}<div style="margin-top:10px"><button class="b dark" id="tN">${t("next")} →</button></div></div>`;
    $("#tN").onclick=tNext;$("#tN").focus()});
}

/* --- analiz --- */
VIEWS.analysis=el=>{
  if(!LOG.length){el.innerHTML=`<div class="card"><p>${t("noData")}</p><a class="b pri" href="#train">${t("start")}</a></div>`;return}
  const tot=LOG.length,ok=LOG.filter(x=>x.ok).length,days=new Set(LOG.map(x=>x.d)).size;
  const last7=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5),k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");const r=LOG.filter(x=>x.d===k);return{n:r.length,day:t("dayNames")[d.getDay()]}}),mx=Math.max(1,...last7.map(x=>x.n));
  const tks=Object.keys(gens()).concat(Object.keys(EXTRA));const byT=tks.map(k=>({k,n:LOG.filter(x=>x.t===k).length,a:topicAcc(k)})).filter(x=>x.n).sort((a,b)=>a.a-b.a);
  const rules={};LOG.forEach(x=>{const lab=tx(x.l),k=x.t+"::"+lab;(rules[k]=rules[k]||{lab,t:x.t,n:0,w:0}).n++;if(!x.ok){rules[k].w++;rules[k].last=x}});
  const top=Object.values(rules).filter(r=>r.w).sort((a,b)=>(b.w*b.w/b.n)-(a.w*a.w/a.n)).slice(0,12),weak=byT.filter(x=>x.a<.85&&P.topics[x.k]).slice(0,3);
  const ex=ld("exams",[]);
  el.innerHTML=`<div class="grid g4"><div class="card"><div class="mut small">${t("total")}</div><div class="timer">${tot}</div></div><div class="card"><div class="mut small">${t("overall")}</div><div class="timer">%${Math.round(ok/tot*100)}</div></div><div class="card"><div class="mut small">${t("studyDays")}</div><div class="timer">${days}</div></div><div class="card"><div class="mut small">${t("todayDone")}</div><div class="timer">${LOG.filter(x=>x.d===today()).length}</div></div></div>
  ${weak.length?`<div class="card" style="margin-top:14px"><h3 style="margin-top:0">${t("advice")}</h3><p style="margin:0">${t("adviceTxt").replace("{x}",weak.map(w=>`<b>${esc(topicName(w.k))}</b> (%${Math.round(w.a*100)})`).join(", "))}</p></div>`:""}
  <div class="grid g2" style="margin-top:14px"><div class="card"><h3 style="margin-top:0">${t("byTopic")}</h3>${byT.map(x=>`<div style="margin:10px 0"><div class="row between small"><span><b>${esc(topicName(x.k))}</b> <span class="mut">${P.topics[x.k]?t("lv")+lv(x.k)+" · ":""}${x.n} ${t("questions")}</span></span><b>%${Math.round(x.a*100)}</b></div><div class="bar"><i style="width:${Math.round(x.a*100)}%;background:${x.a>=.8?"var(--ok)":x.a>=.6?"var(--gold)":"var(--bad)"}"></i></div></div>`).join("")}
   <h3>${t("last7")}</h3><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;align-items:end;height:120px">${last7.map(x=>`<div style="display:flex;flex-direction:column;justify-content:flex-end;height:100%;text-align:center"><small>${x.n||""}</small><div style="height:${Math.round(x.n/mx*80)}%;min-height:${x.n?4:0}px;background:var(--acc);border-radius:4px 4px 0 0"></div><small class="mut">${x.day}</small></div>`).join("")}</div></div>
   <div class="card"><h3 style="margin-top:0">${t("topMistakes")}</h3>${top.map(r=>`<div class="qa"><div class="row between"><b class="small">${esc(r.lab)}</b><span class="pill" style="color:var(--bad)">${r.w}/${r.n}</span></div>${r.last?`<div class="small">${t("lastErr")}: <span style="color:var(--bad)">${esc(r.last.g)}</span> → <span style="color:var(--ok)">${esc(r.last.e)}</span></div><div class="small mut">${esc(tx(r.last.x))}</div>`:""}${P.topics[r.t]?`<button class="b sm" data-t="${r.t}" style="margin-top:6px">${esc(topicName(r.t))} ${t("practice")}</button>`:""}</div>`).join("")||"<p>–</p>"}</div></div>
  ${ex.length?`<div class="card" style="margin-top:14px"><h3 style="margin-top:0">${t("examHist")}</h3><div class="scroll"><table><tr><th></th><th>${t("sec_read")}</th><th>${t("sec_listen")}</th><th>${t("sec_lang")}</th><th>${t("sec_write")}</th><th></th></tr>${ex.slice(-10).reverse().map(e=>`<tr><td>${e.d} · ${e.lv}</td><td>%${e.s.read}</td><td>%${e.s.listen}</td><td>%${e.s.lang}</td><td>%${e.s.write}</td><td><b style="color:${e.pass?"var(--ok)":"var(--bad)"}">${e.pass?t("passed"):t("failed")}</b></td></tr>`).join("")}</table></div></div>`:""}
  <div class="row" style="margin-top:14px"><button class="b sm" id="aR">${t("reset")}</button></div>`;
  el.querySelectorAll("button[data-t]").forEach(b=>b.onclick=()=>location.hash="train/"+b.dataset.t);
  let armed=0;$("#aR").onclick=()=>{if(!armed){armed=1;$("#aR").textContent=t("sure");return}LOG=[];SRS={};LVL={};RECENT=[];["log","srs","lvl","recent","exams"].forEach(k=>sv(k,k==="log"||k==="recent"||k==="exams"?[]:{}));route()};
};

/* --- kelime --- */
let VK={mode:"kart",lv:"B1"};
VIEWS.vocab=el=>{VK.mode=ld("vMode","kart");VK.lv=ld("vLv","B1");
  el.innerHTML=`<div class="row between"><div class="seg" id="vM"><button data-v="kart">${t("cards")}</button><button data-v="mean">${t("meaning")}</button><button data-v="type">${t("typing")}</button>${P.hasArticles?`<button data-v="art">${t("articles")}</button>`:""}</div><div class="seg" id="vL"><button data-v="B1">B1</button><button data-v="B2">B2</button><button data-v="all">${t("all")}</button></div></div><div class="card" id="vBox" style="max-width:760px"></div>`;
  seg($("#vM"),VK.mode,v=>{sv("vMode",v);route()});seg($("#vL"),VK.lv,v=>{sv("vLv",v);route()});vStart()};
function vStart(){const known=ld("known",[]);let p=P.V.filter(x=>VK.lv==="all"||x.lv===VK.lv);if(VK.mode==="art")p=p.filter(x=>["der","die","das"].includes(x.a));if(VK.mode==="kart"){const u=p.filter(x=>!known.includes(x.w));p=u.length?u:p}VK.deck=shuf(p);VK.i=0;VK.flip=0;VK.r=0;VK.s=0;vRender()}
const uiFlag=()=>(UI_LANGS.find(l=>l[0]===SET.ui)||["","🌐"])[1];
function cardBack(x){const isN=x.a&&["der","die","das"].includes(x.a),G={der:"g_m",die:"g_f",das:"g_n"};
  const ph=x.ph&&P.pron&&SET.ui!=="de"?P.pron(x.ph,SET.ui):x.ph&&SET.ui==="de"?x.ph:"";
  const kind=isN?t("nounL"):x.perf?t("verbL"):P.hasArticles?t("adjL"):"";
  let gram=isN?`<bdi><b class="art-${x.a}">${x.a}</b></bdi> = ${t(G[x.a])}${x.p&&x.p!=="–"?` · ${t("g_pl")}: <bdi>die ${esc(x.p)}</bdi>`:""}`:esc(kind);
  if(x.perf)gram+=` · ${t("perfL")}: <bdi><b>${esc(x.perf)}</b></bdi>`;const cs=x.w.match(/\((.+)\)/);if(cs)gram+=` · <bdi><b>${esc(cs[1])}</b></bdi>`;
  const tr=x.ex?(SET.ui==="de"?"":tx(x.ex)):"";
  return `<div style="width:100%"><div class="row between" style="align-items:flex-start"><div><div class="w" dir="ltr" style="font-size:clamp(24px,4.5vw,34px)">${wordH(x)}</div>${ph?`<div class="mut small">${t("pronL")}: <bdi><b>[${esc(ph)}]</b></bdi> · <span title="${t("stressL")}">${t("stressL")}</span></div>`:""}</div>${x.em?`<div style="font-size:40px;line-height:1">${x.em}</div>`:""}</div>
   <div class="tr" style="margin:10px 0 8px;font-weight:700">${esc(tx(x.m))}</div>
   ${gram?`<div class="small" style="margin-bottom:8px"><span class="mut">${t("grammarL")}:</span> ${gram}</div>`:""}
   ${x.ex?`<div style="background:var(--card);border-radius:10px;padding:10px 12px;border:1px solid var(--line)"><div class="small mut">${t("exampleL")}</div><div style="font-weight:600" dir="ltr">${esc(x.ex.de)} <button class="b sm" data-say="${esc(x.ex.de)}" style="min-height:28px;padding:2px 8px">🔊</button></div>${tr?`<div class="small" style="margin-top:4px">${esc(tr)}</div>`:""}</div>`:""}</div>`}
const wordH=x=>(x.a&&x.a!=="–"?`<span class="art-${x.a}">${x.a}</span> `:"")+esc(x.w);
function vRender(){const box=$("#vBox");if(!box)return;const x=VK.deck[VK.i],known=ld("known",[]);
  if(!x){box.innerHTML=`<p class="q">${t("deckDone")} ${VK.mode!=="kart"?VK.r+"/"+VK.s:""}</p><button class="b pri" id="vA">${t("restart")}</button>`;$("#vA").onclick=vStart;return}
  const meta=`<div class="meta"><span>${VK.i+1}/${VK.deck.length} · ${x.lv}</span><span>${VK.mode==="kart"?t("learned")+": "+known.length+"/"+P.V.length:"✓ "+VK.r+"/"+VK.s}</span></div>`;
  const sayW=()=>speak((x.a&&x.a!=="–"?x.a+" ":"")+x.w.replace(/\(.*?\)/g,""));
  if(VK.mode==="kart"){const fw=ld("vDir","fw")==="fw";
    const front=fw?`<div>${x.em?`<div style="font-size:44px">${x.em}</div>`:""}<div class="w">${wordH(x)}</div><small class="mut">${t("flipHint")}</small></div>`:`<div>${x.em?`<div style="font-size:44px">${x.em}</div>`:""}<div class="tr" style="font-size:26px">${esc(tx(x.m))}</div><small class="mut">${t("flipHint")}</small></div>`;
    box.innerHTML=meta+`<div class="seg" id="vD" style="justify-content:center"><button data-v="fw">${P.flag} → ${uiFlag()}</button><button data-v="bw">${uiFlag()} → ${P.flag}</button></div><div class="flash" id="fl" tabindex="0" style="${VK.flip?"place-items:stretch;text-align:start":""}">${VK.flip?cardBack(x):front}</div><div class="row" style="justify-content:center;margin-top:12px"><button class="b" id="vN">${t("again")}</button><button class="b pri" id="vY">${t("known")} ✓</button><button class="b" id="vS">🔊</button></div>${P.hasArticles?`<p class="small mut" style="text-align:center;margin-bottom:0">${t("artLegend")}</p>`:""}`;
    seg($("#vD"),fw?"fw":"bw",v=>{sv("vDir",v);VK.flip=0;vRender()});
    const f=e=>{if(e&&e.target.closest("button"))return;VK.flip=!VK.flip;vRender()};$("#fl").onclick=f;$("#fl").onkeydown=e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();f()}};$("#vS").onclick=sayW;
    $$("#fl [data-say]").forEach(b=>b.onclick=ev=>{ev.stopPropagation();speak(b.dataset.say,.9)});
    $("#vN").onclick=()=>{VK.deck.push(x);VK.i++;VK.flip=0;vRender()};$("#vY").onclick=()=>{if(!known.includes(x.w)){known.push(x.w);sv("known",known)}VK.i++;VK.flip=0;vRender()};return}
  if(VK.mode==="art"||VK.mode==="mean"){const isA=VK.mode==="art";const opts=isA?["der","die","das"]:shuf([tx(x.m),...shuf(P.V.filter(y=>y!==x&&tx(y.m)!==tx(x.m))).slice(0,3).map(y=>tx(y.m))]),right=isA?x.a:tx(x.m);
    box.innerHTML=meta+`<p class="q" style="text-align:center;font-size:30px">${isA?"___ "+esc(x.w):wordH(x)}</p><div class="opts">${opts.map(o=>`<button class="opt" style="${isA?"text-align:center":""}">${esc(o)}</button>`).join("")}</div><div id="vFb"></div>`;
    box.querySelectorAll(".opt").forEach(b=>b.onclick=()=>vAns(b.textContent===right,b.textContent,right,isA?"art":"word",x));return}
  box.innerHTML=meta+`<p class="q" style="text-align:center">${esc(tx(x.m))}</p>${P.hasArticles?`<p class="mut small" style="text-align:center">der/die/das + …</p>`:""}<div class="row"><input type="text" id="vIn" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1 1 200px"><button class="b pri" id="vC">${t("check")}</button></div><div id="vFb"></div>`;
  const inp=$("#vIn");inp.focus();const want=norm((x.a&&x.a!=="–"?x.a+" ":"")+x.w.replace(/\s*\(.*?\)/g,""));const c=()=>vAns(norm(inp.value)===want,inp.value,(x.a&&x.a!=="–"?x.a+" ":"")+x.w,"word",x);$("#vC").onclick=c;inp.onkeydown=e=>{if(e.key==="Enter")c()};
}
function vAns(ok,g,right,tp,x){const box=$("#vBox");if(box.dataset.l==="1")return;box.dataset.l="1";VK.s++;if(ok){VK.r++;const k=ld("known",[]);if(!k.includes(x.w)){k.push(x.w);sv("known",k)}}
  logAns(tp,tp+"|"+x.w,{tr:(tp==="art"?"Artikel: ":"")+(x.a&&x.a!=="–"?x.a+" ":"")+x.w,en:(tp==="art"?"Article: ":"")+(x.a&&x.a!=="–"?x.a+" ":"")+x.w},ok,g,right,{tr:x.w+" = "+x.m.tr,en:x.w+" = "+x.m.en});
  box.querySelectorAll(".opt").forEach(b=>{b.disabled=true;if(b.textContent===right)b.classList.add("ok");else if(b.textContent===g)b.classList.add("no")});
  $("#vFb").innerHTML=`<div class="fb ${ok?"ok":"no"}"><b>${ok?"✓ "+t("correct"):"✗ "+t("rightAns")+": "+esc(right)}</b><small>${wordH(x)} = ${esc(tx(x.m))}</small><div style="margin-top:8px"><button class="b dark" id="vNx">${t("next")} →</button></div></div>`;
  $("#vNx").onclick=()=>{box.dataset.l="0";VK.i++;vRender()};$("#vNx").focus()}

/* --- cümle --- */
let CK={};
VIEWS.sent=el=>{const hasTr=P.TR.some(x=>tx(x[0])!=="—"&&(SET.ui!==SET.lang));CK.mode=ld("cMode","order");if(!hasTr)CK.mode="order";
  el.innerHTML=`<div class="seg" id="cM"><button data-v="order">${t("order")}</button>${hasTr?`<button data-v="tr">${t("translate")}</button>`:""}</div><div class="card" id="cBox" style="max-width:800px"></div>`;
  seg($("#cM"),CK.mode,v=>{sv("cMode",v);route()});CK.deck=shuf(CK.mode==="order"?P.CS:P.TR);CK.i=0;CK.b=[];CK.p=[];cRender()};
function cRender(){const box=$("#cBox");if(!box)return;const x=CK.deck[CK.i%CK.deck.length];
  if(CK.mode==="order"){if(!CK.p.length&&!CK.b.length)CK.p=shuf(x.t.split(" ").map(w=>({w})));const hint=tx(x.m);
    box.innerHTML=`<div class="meta"><span>${CK.i+1} · ${x.lv}</span><span>${t("buildHint")}</span></div>${hint&&hint!=="—"&&SET.lang!==SET.ui?`<p class="q" style="font-size:18px">${esc(hint)}</p>`:""}<div class="built" id="cB">${CK.b.map((w,j)=>`<button class="tok" data-j="${j}">${esc(w.w)}</button>`).join("")}</div><div class="pool" id="cP">${CK.p.map((w,j)=>`<button class="tok" data-j="${j}">${esc(w.w)}</button>`).join("")}</div><div class="row" style="margin-top:12px"><button class="b pri" id="cC" ${CK.p.length?"disabled":""}>${t("check")}</button><button class="b" id="cX">${t("clear")}</button><button class="b" id="cS">🔊</button><button class="b" id="cK">${t("skip")} →</button></div><div id="cFb"></div>`;
    $("#cP").querySelectorAll(".tok").forEach(b=>b.onclick=()=>{CK.b.push(CK.p.splice(+b.dataset.j,1)[0]);cRender()});$("#cB").querySelectorAll(".tok").forEach(b=>b.onclick=()=>{CK.p.push(CK.b.splice(+b.dataset.j,1)[0]);cRender()});
    $("#cX").onclick=()=>{CK.p=CK.p.concat(CK.b);CK.b=[];cRender()};$("#cS").onclick=()=>speak(x.t);const nx=()=>{CK.i++;CK.b=[];CK.p=[];cRender()};$("#cK").onclick=nx;
    $("#cC").onclick=()=>{const g=CK.b.map(w=>w.w).join(" "),ok=g===x.t;logAns("sent","sent|"+x.t,{tr:x.t,en:x.t},ok,g,x.t,{tr:"",en:""});$("#cFb").innerHTML=`<div class="fb ${ok?"ok":"no"}"><b>${ok?"✓ "+t("perfect"):"✗ "+t("wrongOrder")}</b> ${ok?"":esc(x.t)}<div style="margin-top:8px"><button class="b dark" id="cN">${t("next")} →</button></div></div>`;$("#cN").onclick=nx};return}
  box.innerHTML=`<div class="meta"><span>${CK.i+1}/${CK.deck.length}</span><span>${t("translate")}</span></div><p class="q">${esc(tx(x[0]))}</p><textarea id="cIn" style="min-height:90px" placeholder="${t("writeHere")}"></textarea><div class="row" style="margin-top:10px"><button class="b pri" id="cA">${t("check")}</button><button class="b" id="cNx">${t("next")} →</button></div><div id="cOut"></div>`;
  $("#cNx").onclick=()=>{CK.i++;cRender()};
  $("#cA").onclick=()=>{const v=norm($("#cIn").value);if(!v)return;let best=0,miss=[];x[1].split(" / ").map(norm).forEach(a=>{const aw=a.split(" "),vw=v.split(" "),h=aw.filter(w=>vw.includes(w)),s=Math.round(h.length/aw.length*100);if(s>=best){best=s;miss=aw.filter(w=>!vw.includes(w))}});
    $("#cOut").innerHTML=`<div class="fb ${best>=85?"ok":"no"}">${t("similarity")}: <b>%${best}</b>${miss.length?` · ${t("missingWords")}: <b>${esc(miss.join(", "))}</b>`:""}</div><div class="model">${esc(x[1])}</div><div class="row" style="margin-top:8px"><button class="b sm" id="cOk">${t("mineOk")} ✓</button></div>`;
    logAns("sent","tr|"+x[1],{tr:x[1],en:x[1]},best>=85,$("#cIn").value,x[1],{tr:"",en:""});$("#cOk").onclick=()=>{CK.i++;cRender()}};
}

/* --- okuma / dinleme ortak --- */
function qaBlock(qs,kind){return qs.map((q,i)=>kind==="rf"?`<div class="qa"><div>${i+1}. ${esc(q[0])}</div><div class="seg" data-i="${i}"><button data-v="1">${t("rf_r")}</button><button data-v="0">${t("rf_f")}</button></div></div>`:`<div class="qa"><div>${i+1}. ${esc(q[0])}</div><div class="seg" data-i="${i}">${q[1].map((o,j)=>`<button data-v="${j}">${esc(o)}</button>`).join("")}</div></div>`).join("")}
function qaBind(root){const ans={};root.querySelectorAll(".seg[data-i]").forEach(s=>s.querySelectorAll("button").forEach(b=>b.onclick=()=>{ans[s.dataset.i]=+b.dataset.v;s.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))}));return ans}
function qaCheck(root,qs,kind,ans){let k=0;qs.forEach((q,i)=>{const right=kind==="rf"?q[1]:q[2];root.querySelectorAll(`.seg[data-i="${i}"] button`).forEach(b=>{b.style.borderColor=+b.dataset.v===right?"var(--ok)":(ans[i]===+b.dataset.v?"var(--bad)":"");b.style.borderWidth="2px"});if(ans[i]===right)k++});return k}
VIEWS.read=el=>{let i=ld("rI",0)%P.R.length;el.innerHTML=`<div class="seg" id="rS">${P.R.map((r,j)=>`<button data-v="${j}">${esc(r.t)}</button>`).join("")}</div><div class="card" id="rBox" style="max-width:900px"></div>`;seg($("#rS"),i,v=>{sv("rI",+v);route()});
  const r=P.R[i];$("#rBox").innerHTML=`<h3 style="margin-top:0">${esc(r.t)}</h3><div class="text">${esc(r.x)}</div><h3>${r.kind==="rf"?t("rf_r")+" / "+t("rf_f"):t("chooseAns")}</h3><div id="rQ">${qaBlock(r.q,r.kind)}</div><div class="row" style="margin-top:12px"><button class="b pri" id="rC">${t("check")}</button></div><div id="rFb"></div>`;
  const ans=qaBind($("#rQ"));$("#rC").onclick=()=>{const k=qaCheck($("#rQ"),r.q,r.kind,ans);r.q.forEach((q,j)=>logAns("read","read|"+r.t+"|"+j,{tr:r.t,en:r.t},ans[j]===(r.kind==="rf"?q[1]:q[2]),String(ans[j]??"–"),"",{tr:"",en:""}));$("#rFb").innerHTML=`<div class="fb ${k===r.q.length?"ok":"no"}"><b>${k}/${r.q.length}</b></div>`}};
VIEWS.listen=el=>{let i=ld("lI",0)%P.L.length,plays=0;el.innerHTML=`<p class="mut">${t("listenHint")}</p><div class="seg" id="lS">${P.L.map((r,j)=>`<button data-v="${j}">${esc(r.t)}</button>`).join("")}</div><div class="card" id="lBox" style="max-width:900px"></div>`;seg($("#lS"),i,v=>{sv("lI",+v);route()});
  const r=P.L[i];$("#lBox").innerHTML=`<h3 style="margin-top:0">${esc(r.t)}</h3><div class="row"><button class="b pri" id="lP">▶ ${t("play")} (0/2)</button><button class="b" id="lSt">■ ${t("stop")}</button></div><div id="lQ" style="margin-top:8px">${qaBlock(r.q,"mc")}</div><div class="row" style="margin-top:12px"><button class="b pri" id="lC">${t("check")}</button><button class="b" id="lT">${t("showText")}</button></div><div id="lFb"></div><div id="lTx"></div>`;
  $("#lP").onclick=()=>{plays++;$("#lP").textContent=`▶ ${t("play")} (${plays}/2)`;if(!speak(r.lines,.92))toast(t("noVoice"))};$("#lSt").onclick=stopSpeak;
  const ans=qaBind($("#lQ"));$("#lC").onclick=()=>{const k=qaCheck($("#lQ"),r.q,"mc",ans);r.q.forEach((q,j)=>logAns("listen","listen|"+r.t+"|"+j,{tr:r.t,en:r.t},ans[j]===q[2],String(ans[j]??"–"),"",{tr:"",en:""}));$("#lFb").innerHTML=`<div class="fb ${k===r.q.length?"ok":"no"}"><b>${k}/${r.q.length}</b></div>`};
  $("#lT").onclick=()=>{$("#lTx").innerHTML=`<div class="text" style="margin-top:12px">${r.lines.map(esc).join("\n\n")}</div>`}};

/* --- dikte --- */
function diffWords(target,given){const tw=target.split(/\s+/),gw=norm(given).split(" ");const used=new Array(gw.length).fill(0);let ok=0;
  const html=tw.map(w=>{const n=norm(w),j=gw.findIndex((g,k)=>!used[k]&&g===n);if(j>=0){used[j]=1;ok++;return `<span class="word ok">${esc(w)}</span>`}return `<span class="word miss">${esc(w)}</span>`}).join(" ");return{html,score:Math.round(ok/tw.length*100)}}
VIEWS.dict=el=>{const deck=shuf(P.dict);let i=0;const draw=()=>{const s=deck[i%deck.length];
  el.innerHTML=`<div class="card" style="max-width:800px"><p class="mut">${t("dictHint")}</p><div class="row"><button class="b pri" id="dP">▶ ${t("play")}</button><button class="b" id="dS">🐢 ${t("slow")}</button></div><textarea id="dIn" style="min-height:100px;margin-top:12px" placeholder="${t("writeHere")}" autocapitalize="off" spellcheck="false"></textarea><div class="row" style="margin-top:10px"><button class="b dark" id="dC">${t("check")}</button><button class="b" id="dN">${t("skip")} →</button></div><div id="dOut"></div></div>`;
  $("#dP").onclick=()=>{if(!speak(s,.95))toast(t("noVoice"))};$("#dS").onclick=()=>{if(!speak(s,.65))toast(t("noVoice"))};$("#dN").onclick=()=>{i++;draw()};
  $("#dC").onclick=()=>{const g=$("#dIn").value;if(!g.trim())return;const r=diffWords(s,g);logAns("dict","dict|"+s,{tr:s,en:s},r.score>=90,g,s,{tr:"",en:""});$("#dOut").innerHTML=`<div class="fb ${r.score>=90?"ok":"no"}"><b>%${r.score}</b><div style="margin-top:6px;line-height:2">${r.html}</div><div style="margin-top:8px"><button class="b dark" id="dNx">${t("next")} →</button></div></div>`;$("#dNx").onclick=()=>{i++;draw()}};
  setTimeout(()=>speak(s,.95),300)};draw()};

/* --- telaffuz --- */
VIEWS.pron=el=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;const deck=shuf(P.dict);let i=0;
  const draw=()=>{const s=deck[i%deck.length];el.innerHTML=`<div class="card" style="max-width:800px;text-align:center"><p class="mut">${t("pronHint")}</p><p class="q" style="font-size:22px">${esc(s)}</p><div class="row" style="justify-content:center"><button class="b" id="pL">🔊 ${t("listen")}</button><button class="b" id="pN">${t("skip")} →</button></div><button class="big-mic" id="pM" aria-label="${t("record")}">🎤</button><div class="mut small" id="pSt">${SR?t("record")+" · "+t("pronOnline"):t("noRec")}</div><div id="pOut" style="text-align:left"></div></div>`;
   $("#pL").onclick=()=>{if(!speak(s,.9))toast(t("noVoice"))};$("#pN").onclick=()=>{i++;draw()};
   if(!SR){$("#pM").disabled=true;$("#pM").style.opacity=.4;return}
   $("#pM").onclick=()=>{stopSpeak();const rec=new SR();rec.lang=P.rec;rec.interimResults=false;rec.maxAlternatives=3;$("#pM").classList.add("rec");$("#pSt").textContent=t("recording");
     rec.onresult=e=>{const alts=[...e.results[0]].map(a=>a.transcript);let best={score:-1};alts.forEach(a=>{const r=diffWords(s,a);if(r.score>best.score)best={...r,a}});
       logAns("pron","pron|"+s,{tr:s,en:s},best.score>=80,best.a,s,{tr:"",en:""});$("#pOut").innerHTML=`<div class="fb ${best.score>=80?"ok":"no"}"><b>%${best.score}</b> · ${t("heard")}: “${esc(best.a)}”<div style="margin-top:6px;line-height:2">${best.html}</div><div style="margin-top:8px"><button class="b dark" id="pNx">${t("next")} →</button></div></div>`;$("#pNx").onclick=()=>{i++;draw()}};
     rec.onerror=()=>{$("#pSt").textContent=t("recErr")};rec.onend=()=>{const m=$("#pM");if(m)m.classList.remove("rec")};try{rec.start()}catch(e){$("#pSt").textContent=t("recErr")}}};draw()};

/* --- yazma --- */
function autoCheck(task,text){const C=P.writeConf,out=[],add=(ok,tr,en)=>out.push([ok,{tr,en}]),words=(text.match(/\S+/g)||[]).length;
  add(words>=task.words*.9,`Kelime sayısı: ${words} (hedef ~${task.words})`,`Word count: ${words} (target ~${task.words})`);
  if(task.kind==="formal"){add(C.formalHi.test(text),"Resmî hitap","Formal greeting");add(C.formalBye.test(text),"Resmî kapanış","Formal closing");const b=C.formalBad&&text.match(C.formalBad);add(!b,b?`Resmî metinde uygunsuz: "${b[0]}"`:"Üslup tutarlı",b?`Not suitable in formal writing: "${b[0]}"`:"Consistent register")}
  if(task.kind==="inf"){add(C.infHi.test(text),"Samimi hitap","Informal greeting");add(C.infBye.test(text),"Samimi kapanış","Informal closing");if(C.infBad){const b=text.match(C.infBad);add(!b,b?`Arkadaşa yazarken "${b[1]}" kullanılmış`:"Hitap tutarlı",b?`Formal "${b[1]}" used with a friend`:"Consistent register")}}
  const low=" "+text.toLowerCase()+" ",used=C.conn.filter(c=>new RegExp("[^a-zäöüß]"+c+"[^a-zäöüß]").test(low)),need=task.words>=150?6:4;
  add(used.length>=need,`Bağlaçlar: ${used.length} (${used.slice(0,8).join(", ")||"–"}) · hedef ${need}+`,`Linking words: ${used.length} (${used.slice(0,8).join(", ")||"–"}) · target ${need}+`);
  const sent=text.split(/[.!?]+\s+/).filter(s=>s.trim()),st=sent.filter(s=>new RegExp("^\\s*"+C.start+"\\b").test(s)).length;
  add(st<=Math.max(2,sent.length*.4),`"${C.start}" ile başlayan cümle: ${st}/${sent.length}`,`Sentences starting with "${C.start}": ${st}/${sent.length}`);
  /* sık yapılan hatalar: sadece bulunursa listelenir */
  const err=(re,tr,en)=>{const m=text.match(re);if(m)out.push([false,{tr:tr.replace("{m}",m[0].trim()),en:en.replace("{m}",m[0].trim())}])};
  err(/\b(habe|hast|hat|haben|habt)\b[^.!?]{0,40}?\b(gegangen|gefahren|gekommen|geflogen|geblieben|gelaufen|umgezogen|aufgestanden|eingeschlafen|passiert|geworden|gereist)\b/i,'Hareket/durum değişikliği fiilinde haben: "{m}" → sein kullan (ich bin gegangen).','haben with a verb of movement/change: "{m}" → use sein (ich bin gegangen).');
  err(/Sehr geehrte Herr\b|Sehr geehrter Frau\b/,'Hitap hatası: "{m}" → Sehr geehrter Herr … / Sehr geehrte Frau …','Greeting error: "{m}" → Sehr geehrter Herr … / Sehr geehrte Frau …');
  err(/freundlichen Grüße\b|freundliche Grüßen\b/,'Kapanış hatası: "{m}" → Mit freundlichen Grüßen','Closing error: "{m}" → Mit freundlichen Grüßen');
  err(/\bseid\s+(\d|einem|einer|zwei|drei|vier|langem|Jahren|Monaten|Wochen|gestern)/i,'"{m}" → zaman için "seit" yazılır (seid = ihr seid).','"{m}" → time uses "seit" (seid = ihr seid).');
  err(/[a-zäöüß]+\s+(aber|sondern)\s+[a-zäöüß]+/,'"aber/sondern" öncesinde virgül eksik olabilir: "{m}"','Possible missing comma before aber/sondern: "{m}"');
  err(/\b(\w{2,})\s+\1\b/i,'Aynı kelime iki kez: "{m}"','Repeated word: "{m}"');
  err(/\bwegen\s+dem\b/i,'"{m}" → yazılı dilde "wegen des …" (Genitiv) daha doğru.','"{m}" → written German prefers "wegen des …" (genitive).');
  const longS=sent.find(s=>(s.match(/\S+/g)||[]).length>32);if(longS)out.push([false,{tr:`Çok uzun cümle (${(longS.match(/\S+/g)||[]).length} kelime) — ikiye böl.`,en:`Very long sentence (${(longS.match(/\S+/g)||[]).length} words) — split it.`}]);
  const lc=text.match(/[.!?]\s+[a-zäöü]\w*/);add(!lc,lc?`Küçük harfle başlayan cümle: "${lc[0].trim()}"`:"Cümle başları büyük harf",lc?`Sentence starts lower-case: "${lc[0].trim()}"`:"Sentences start with capitals");
  if(C.sub){const cm=text.match(C.sub);add(!cm,cm?`Virgül eksik olabilir: "${cm[0].trim()}"`:"Yan cümle virgülleri tamam",cm?`Possible missing comma: "${cm[0].trim()}"`:"Commas before clauses OK")}
  if(C.verbEnd){const m=text.match(C.verbEnd);add(!m,m?`Yan cümlede fiil sonda olmalı: "${m[0]}…"`:"Yan cümlede fiil yeri doğru görünüyor",m?`Verb should go to the end: "${m[0]}…"`:"Verb position in clauses looks fine")}
  const rmL=[].concat(...P.RM.map(g=>g.l.map(x=>x[0]))).map(p=>p.split(/[…,(/]/)[0].trim().toLowerCase()).filter(p=>p.length>8),rmU=[...new Set(rmL.filter(p=>low.includes(p)))];
  add(rmU.length>=2,`Hazır kalıp: ${rmU.length}`,`Useful phrases used: ${rmU.length}`);
  return{out,score:Math.round(out.filter(x=>x[0]).length/out.length*100)}}
VIEWS.write=el=>{let i=ld("wI",0)%P.W.length;const w=P.W[i],draft=ld("draft"+i,"");let left=0,run=null;
  el.innerHTML=`<div class="seg" id="wS">${P.W.map((x,j)=>`<button data-v="${j}">${esc(x.t)}</button>`).join("")}</div><div class="grid g2"><div class="card"><div class="mut small">${esc(w.ex)} · ${w.min} ${t("min")} · ~${w.words} ${t("words")}</div><p style="font-weight:700">${esc(w.task)}</p><ul>${w.pts.map(p=>`<li>${esc(p)}</li>`).join("")}</ul><button class="b sm" id="wM">${t("showModel")}</button><div id="wMo"></div></div>
   <div class="card"><div class="row between"><span class="timer" id="wT">${w.min}:00</span><button class="b sm" id="wG">▶ ${t("startTimer")}</button></div><textarea id="wIn" style="margin-top:10px" placeholder="${t("writeHere")}">${esc(draft)}</textarea><div class="row between small mut"><span id="wC"></span><span>${t("draftSaved")}</span></div><button class="b pri" id="wA" style="margin-top:8px">${t("autoCheck")}</button><div id="wO"></div></div></div>`;
  seg($("#wS"),i,v=>{sv("wI",+v);route()});const inp=$("#wIn"),wc=()=>{const n=(inp.value.match(/\S+/g)||[]).length;$("#wC").textContent=`${n} / ~${w.words} ${t("words")}`;$("#wC").style.color=n>=w.words*.9?"var(--ok)":""};wc();inp.oninput=()=>{sv("draft"+i,inp.value);wc()};
  $("#wG").onclick=()=>{if(run){clearInterval(run);run=null;$("#wG").textContent="▶ "+t("resume");return}if(!left)left=w.min*60;$("#wG").textContent="❚❚ "+t("pause");run=setInterval(()=>{left--;$("#wT").textContent=left>0?`${Math.floor(left/60)}:${String(left%60).padStart(2,"0")}`:t("timeUp");if(left<=0){clearInterval(run);run=null}},1000);timers.push(run)};
  $("#wM").onclick=()=>{$("#wMo").innerHTML=`<div class="model">${esc(w.model)}</div>`};
  $("#wA").onclick=()=>{const v=inp.value.trim(),nw=(v.match(/\S+/g)||[]).length;if(nw<10){$("#wO").innerHTML=`<p class="mut">${t("writeMore")}</p>`;return}const {out,score}=autoCheck(w,v);
    const need=Math.ceil(w.words*.6);if(CUR_TASK&&CUR_TASK.type==="write"&&nw<need){toast(fill(t("writeShort"),{n:need}))}else logAns("write","write|"+w.t,{tr:w.t,en:w.t},score>=60,score+"%","",{tr:"",en:""});
    $("#wO").innerHTML=`<div class="card" style="margin-top:12px;background:var(--soft)"><b>${t("formScore")}: ${score}/100</b> <span class="small mut">${t("formNote")}</span><ul style="padding-left:1.1em">${out.map(([ok,m])=>`<li>${ok?"✓":"⚠"} ${esc(tx(m))}</li>`).join("")}</ul><b>${t("selfPts")}</b>${w.pts.map(p=>`<label style="display:flex;gap:8px;margin-top:6px"><input type="checkbox" style="width:20px;height:20px"> <span>${esc(p)}</span></label>`).join("")}<p class="small mut">${t("compareTip")}</p></div>`}};

/* --- konuşma --- */
VIEWS.speak=el=>{let i=ld("sI",0)%P.S.length,ti=0;const s=P.S[i];const draw=()=>{const tp=s.topics[ti%s.topics.length],grp=P.RM[s.rm]||P.RM[0];
  el.innerHTML=`<div class="seg" id="sS">${P.S.map((x,j)=>`<button data-v="${j}">${esc(x.t)}</button>`).join("")}</div><div class="grid g2"><div class="card"><p class="mut small" style="margin-top:0">${esc(tx(s.info))}</p><p class="q" style="font-size:20px">${esc(tp)}</p><div class="row"><button class="b sm" id="sN">${t("newTopic")}</button>${s.prep?`<button class="b sm" id="sP">${t("prep")} ${s.prep/60} ${t("min")}</button>`:""}<button class="b sm pri" id="sT">${t("talk")} ${s.talk/60} ${t("min")}</button></div><div class="timer" id="sTm" style="margin-top:10px">–</div><h3>${t("phrases")}</h3>${grp.l.map(x=>`<div class="qa"><b>${esc(x[0])}</b><div class="small mut">${esc(SET.ui==="tr"?x[1]:x[2])}</div></div>`).join("")}</div>
   <div class="card"><h3 style="margin-top:0">${t("partner")}</h3><p class="mut small">${t("partnerHint")}</p><p class="q" id="pQ" style="min-height:60px;font-size:19px">–</p><div class="row"><button class="b pri" id="pX">${t("partnerQ")}</button><button class="b" id="pR">🔊 ${t("repeat")}</button><button class="b" id="p60">60 s</button></div><h3>${t("selfEval")}</h3>${[1,2,3,4,5,6].map(n=>`<label style="display:flex;gap:8px;margin:6px 0"><input type="checkbox" style="width:20px;height:20px"> <span>${t("se"+n)}</span></label>`).join("")}</div></div>`;
  seg($("#sS"),i,v=>{sv("sI",+v);route()});$("#sN").onclick=()=>{ti++;draw()};
  const run=(sec,lab)=>{clearTimers();let l=sec;const f=()=>{$("#sTm").textContent=l>0?`${lab} ${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}`:t("timeUp")};f();const h=setInterval(()=>{l--;f();if(l<=0)clearInterval(h)},1000);timers.push(h)};
  if(s.prep)$("#sP").onclick=()=>run(s.prep,t("prep"));$("#sT").onclick=()=>run(s.talk,t("talk"));$("#p60").onclick=()=>run(60,"");
  let qi=-1;const say=()=>{if(qi>=0&&!speak(s.qs[qi]))toast(t("noVoice"))};$("#pX").onclick=()=>{qi=(qi+1)%s.qs.length;$("#pQ").textContent=s.qs[qi];say()};$("#pR").onclick=say};draw()};

/* --- deneme sınavı --- */
let EX=null;
VIEWS.exam=el=>{if(EX&&EX.running){exDraw();return}
  el.innerHTML=`<div class="card" style="max-width:820px"><h2>${t("nav_exam")} · ${esc(P.exam.name)}</h2><p>${t("examIntro")}</p><p class="small mut">⚠ ${t("examRule")}</p><ul><li>${t("sec_read")} · 15 ${t("min")}</li><li>${t("sec_listen")} · 10 ${t("min")}</li><li>${t("sec_lang")} · 12 ${t("questions")} · 12 ${t("min")}</li><li>${t("sec_write")} · 25 ${t("min")}</li></ul><div class="seg" id="eL"><button data-v="B1">B1</button><button data-v="B2">B2</button></div><button class="b pri" id="eGo">${t("examStart")} (62 ${t("min")})</button></div>`;
  let lvl=ld("eLv","B1");seg($("#eL"),lvl,v=>{sv("eLv",v);route()});
  $("#eGo").onclick=()=>{let seenT=ld("exSeenT",[]),seenQ=ld("exSeenQ",[]);
    const pick=(a,kind)=>{const lvP=a.filter(x=>(x.lv||x.t).includes(lvl)),base=lvP.length?lvP:a;let fresh=base.filter(x=>!seenT.includes(kind+x.t));if(!fresh.length){seenT=seenT.filter(s=>!s.startsWith(kind));fresh=base}return rnd(fresh)};
    const lang=[],used=new Set();const ks=Object.keys(gens()).filter(k=>k!=="word");
    for(let tries=0;lang.length<12&&tries<400;tries++){const k=rnd(ks);const sv0=LVL[k];LVL[k]=lvl==="B2"?3:(tries%2?2:1);const q=build(k);LVL[k]=sv0;if(used.has(q.q)||(tries<300&&seenQ.includes(q.q)))continue;used.add(q.q);lang.push(q)}
    const R0=pick(P.R,"r:"),L0=pick(P.L,"l:"),W0=pick(P.W,"w:");
    seenT=seenT.concat(["r:"+R0.t,"l:"+L0.t,"w:"+W0.t]).slice(-60);seenQ=seenQ.concat(lang.map(q=>q.q)).slice(-500);sv("exSeenT",seenT);sv("exSeenQ",seenQ);
    EX={running:1,lv:lvl,sec:0,end:Date.now()+62*60e3,read:R0,listen:L0,lang,write:W0,ans:{read:{},listen:{},lang:{}},text:"",scores:{}};exDraw()}};
function exDraw(){clearTimers();const el=$("#view"),secs=["read","listen","lang","write"],s=secs[EX.sec];
  const tick=()=>{const l=Math.max(0,Math.round((EX.end-Date.now())/1000)),tm=$("#eTm");if(tm)tm.textContent=`${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}`;if(l<=0){toast(t("examTimeUp"));exFinish()}};
  let body="";
  if(s==="read")body=`<h3>${esc(EX.read.t)}</h3><div class="text">${esc(EX.read.x)}</div><div id="eQ">${qaBlock(EX.read.q,EX.read.kind)}</div>`;
  if(s==="listen")body=`<h3>${esc(EX.listen.t)}</h3><button class="b pri" id="eP">▶ ${t("play")}</button><div id="eQ">${qaBlock(EX.listen.q,"mc")}</div>`;
  if(s==="lang")body=EX.lang.map((q,i)=>`<div class="qa"><div>${i+1}. ${esc(q.q)}</div><div class="seg" data-i="${i}">${q.opts.map((o,j)=>`<button data-v="${j}">${esc(o)}</button>`).join("")}</div></div>`).join("");
  if(s==="write")body=`<p><b>${esc(EX.write.task)}</b></p><ul>${EX.write.pts.map(p=>`<li>${esc(p)}</li>`).join("")}</ul><textarea id="eW" placeholder="${t("writeHere")}">${esc(EX.text)}</textarea><div class="small mut" id="eWc"></div>`;
  el.innerHTML=`<div class="card" style="max-width:900px"><div class="row between"><b>${t("section")} ${EX.sec+1}/4 · ${t("sec_"+s)}</b><span class="timer" id="eTm"></span></div><div class="prog" style="margin-top:8px"><i style="width:${EX.sec/4*100}%"></i></div>${body}<div class="row" style="margin-top:14px"><button class="b pri" id="eF">${t("finishSection")} →</button></div></div>`;
  tick();timers.push(setInterval(tick,1000));
  if(s==="read"||s==="listen"||s==="lang"){const a=qaBind(el);Object.assign(a,EX.ans[s]);EX.ans[s]=a;Object.entries(a).forEach(([i,v])=>{const b=el.querySelector(`.seg[data-i="${i}"] button[data-v="${v}"]`);if(b)b.setAttribute("aria-pressed","true")})}
  if(s==="listen"){let pl=0;$("#eP").onclick=()=>{if(pl>=2)return;pl++;$("#eP").textContent=`▶ ${t("play")} (${pl}/2)`;if(!speak(EX.listen.lines,.92))toast(t("noVoice"))}}
  if(s==="write"){const w=$("#eW"),c=()=>{EX.text=w.value;$("#eWc").textContent=`${(w.value.match(/\S+/g)||[]).length} / ~${EX.write.words} ${t("words")}`};c();w.oninput=c}
  $("#eF").onclick=()=>{stopSpeak();if(EX.sec<3){EX.sec++;exDraw()}else exFinish()};
}
function exFinish(){clearTimers();if(!EX)return;const a=EX.ans,pc=(k,n)=>Math.round(k/n*100);
  const rs=EX.read.q.filter((q,i)=>a.read[i]===(EX.read.kind==="rf"?q[1]:q[2])).length,ls=EX.listen.q.filter((q,i)=>a.listen[i]===q[2]).length;
  let lg=0;EX.lang.forEach((q,i)=>{const ok=a.lang[i]===q.ans;if(ok)lg++;logAns(q.t,q.r,q.l,ok,q.opts[a.lang[i]]??"–",q.right,q.e)});
  const ws=EX.text.trim().split(/\s+/).length>=10?autoCheck(EX.write,EX.text).score:0;
  const s={read:pc(rs,EX.read.q.length),listen:pc(ls,EX.listen.q.length),lang:pc(lg,EX.lang.length),write:ws},pass=Object.values(s).every(v=>v>=60);
  const hist=ld("exams",[]);hist.push({d:today(),lv:EX.lv,s,pass});sv("exams",hist);const wrong=EX.lang.filter((q,i)=>a.lang[i]!==q.ans);EX=null;
  const el=$("#view");el.innerHTML=`<div class="card" style="max-width:820px"><h2>${t("examResult")}: <span style="color:${pass?"var(--ok)":"var(--bad)"}">${pass?t("passed"):t("failed")}</span></h2><p class="mut">${t("passNote")}</p>${Object.entries(s).map(([k,v])=>`<div style="margin:12px 0"><div class="row between"><b>${t("sec_"+k)}</b><b>%${v}</b></div><div class="bar"><i style="width:${v}%;background:${v>=60?"var(--ok)":"var(--bad)"}"></i></div></div>`).join("")}
   ${wrong.length?`<h3>${t("mistakesRules")}</h3>${wrong.map(q=>`<div class="qa small"><b>${esc(q.q)}</b><br>${t("rightAns")}: <span style="color:var(--ok)">${esc(q.right)}</span><br><span class="mut">${esc(tx(q.e))}</span></div>`).join("")}`:""}
   <div class="row" style="margin-top:12px"><a class="b pri" href="#analysis">${t("toAnalysis")}</a><button class="b" id="eAg">${t("examStart")}</button></div></div>`;$("#eAg").onclick=route}

/* --- plan --- */
function curWeek(){const st=new Date(P.plan.start+"T00:00:00"),d=Math.floor((Date.now()-st)/864e5);return d<0?1:Math.min(P.plan.weeks,Math.floor(d/7)+1)}
function weekTasks(n){const tp=P.plan.topicsByWeek[n-1]||[],isEx=P.plan.exam.includes(n),isMock=!tp.length&&!isEx;const T=SET.ui==="tr";
  if(isEx)return[[T?"Kalıpları sesli tekrar et (Rehber)":"Review phrases aloud (Guide)","#guide"],[T?"1 okuma metni":"1 reading text","#read"],[T?"1 dinleme":"1 listening","#listen"],[T?"Kısa yazma, otomatik kontrol":"Short writing + auto-check","#write"],[T?"Partner simülasyonu":"Partner simulation","#speak"],[T?"SINAV GÜNÜ – başarılar!":"EXAM DAY – good luck!",""],[T?"Dinlen":"Rest",""]];
  if(isMock)return[[T?"Deneme sınavı 1":"Mock exam 1","#exam"],[T?"Hata analizini incele":"Review insights","#analysis"],[T?"En zayıf konudan 12 soru":"12 questions on weakest topic","#train"],[T?"Yazma görevi":"Writing task","#write"],[T?"Konuşma provası":"Speaking practice","#speak"],[T?"Deneme sınavı 2":"Mock exam 2","#exam"],[T?"Kelime kartları":"Vocabulary cards","#vocab"]];
  return[[`${topicName(tp[0])}: 2×12 ${T?"soru":"questions"}`,"#train/"+tp[0]],[T?"Kelime kartları (25) + anlam testi":"Vocabulary cards (25) + meaning quiz","#vocab"],[`${t("m_read")} + ${tp[1]?topicName(tp[1]):""}`,"#read"],[T?"Yazma görevi + otomatik kontrol":"Writing task + auto-check","#write"],[T?"Dinleme + dikte":"Listening + dictation","#listen"],[T?"Konuşma ve telaffuz":"Speaking & pronunciation","#pron"],[T?"Günlük karışık + analiz":"Daily mix + insights","#train"]]}
function dayRatio(dk){const D=ld("day_"+dk,null);if(!D)return null;const ids=new Set(LOG.filter(x=>x.k&&x.k.startsWith(dk+"|")).map(x=>x.k));return D.tasks.filter(tk=>LOG.filter(x=>x.k===tk.id).length>=tk.n).length/D.tasks.length}
const dkOf=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
VIEWS.plan=el=>{makeDay();let sel=ld("planSel",curWeek());const st=new Date(P.plan.start+"T00:00:00");
  const wkDays=n=>[...Array(7)].map((_,i)=>{const d=new Date(st);d.setDate(st.getDate()+(n-1)*7+i);return d});
  const wkRatio=n=>{const r=wkDays(n).map(d=>dayRatio(dkOf(d))).filter(x=>x!==null);return r.length?r.reduce((a,b)=>a+b,0)/7:0};
  const draw=()=>{const tdk=today();
   el.innerHTML=`<div class="card"><p class="mut" style="margin-top:0">${t("autoMark")} · ${t("week")} ${curWeek()}</p><div class="wk">${[...Array(P.plan.weeks)].map((_,j)=>{const n=j+1,p=wkRatio(n),ex=P.plan.exam.includes(n);return `<button class="${ex?"ex":""} ${p>=.99&&!ex?"done":""} ${n===sel?"sel":""}" data-n="${n}">${!ex&&p<.99?`<i style="height:${p*100}%"></i>`:""}<span>${ex?"🎯":n}</span></button>`}).join("")}</div></div>
   <div class="card"><div class="row between"><h2 style="margin:0">${t("week")} ${sel}</h2><div class="row"><button class="b sm" id="pp">‹</button><button class="b sm" id="pn">›</button></div></div>
   <p class="mut">${(P.plan.topicsByWeek[sel-1]||[]).map(topicName).join(" · ")}</p>
   <ul class="days">${wkDays(sel).map(d=>{const dk=dkOf(d),r=dayRatio(dk),isT=dk===tdk,fut=dk>tdk;return `<li class="${r>=.99?"ck":""}" style="grid-template-columns:34px 110px minmax(0,1fr)"><span style="font-size:20px">${r>=.99?"✅":isT?"▶️":fut?"⏳":r?"🟡":"⬜"}</span><span class="d">${t("dayNames")[d.getDay()]} ${d.getDate()}.${d.getMonth()+1}</span><span class="t">${r!==null?Math.round(r*100)+"% "+t("dayDone"):"–"}${isT?` · <a href="#today">${t("todayPlan")} →</a>`:""}</span></li>`}).join("")}</ul></div>`;
   el.querySelectorAll(".wk button").forEach(b=>b.onclick=()=>{sel=+b.dataset.n;sv("planSel",sel);draw()});
   $("#pp").onclick=()=>{if(sel>1){sel--;draw()}};$("#pn").onclick=()=>{if(sel<P.plan.weeks){sel++;draw()}}};draw()};

/* --- rehber --- */
VIEWS.guide=el=>{let tab=ld("gTab",0);const F=P.formats;
  el.innerHTML=`<div class="card"><h2>${t("formats")}</h2><div class="scroll"><table><tr>${F.head.map(h=>`<th>${esc(h)}</th>`).join("")}</tr>${F.rows.map(r=>`<tr>${r.map((c,i)=>`<td>${i===0?"<b>"+esc(tx(c))+"</b>":esc(c)}</td>`).join("")}</tr>`).join("")}</table></div><p class="small mut">${esc(tx(F.note))}</p></div>
  <div class="card"><h2>${t("phrasebook")}</h2><div class="seg" id="gT">${P.RM.map((g,i)=>`<button data-v="${i}">${esc(tx(g.h))}</button>`).join("")}</div><div id="gL"></div></div>
  <div class="card"><h2>${t("tactics")}</h2><div class="grid g2">${P.tactics.map(([h,x])=>`<div><h3>${esc(tx(h))}</h3><ul>${tx(x).split(" · ").map(s=>`<li>${esc(s)}</li>`).join("")}</ul></div>`).join("")}</div></div>
  <div class="card"><h2>${t("grammarList")}</h2><div class="lvchips">${Object.keys(gens()).map(k=>`<a class="lvchip" href="#train/${k}" style="text-decoration:none;color:inherit">${esc(topicName(k))} · ${t("lv")}${lv(k)}</a>`).join("")}</div></div>
  <div class="card"><h2>${t("resources")}</h2><ul>${P.resources.map(([n,u])=>`<li>${u?`<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>`:esc(n)}</li>`).join("")}</ul></div>`;
  const drawL=()=>{$("#gL").innerHTML=P.RM[tab].l.map(x=>`<div class="qa"><b>${esc(x[0])}</b> <button class="b sm" data-s="${esc(x[0])}" style="min-height:28px;padding:2px 8px">🔊</button><div class="small mut">${esc(SET.ui==="tr"?x[1]:x[2])}</div></div>`).join("");$("#gL").querySelectorAll("button[data-s]").forEach(b=>b.onclick=()=>speak(b.dataset.s))};
  const bindT=()=>seg($("#gT"),tab,v=>{tab=+v;sv("gTab",tab);bindT();drawL()});bindT();drawL()};

/* --- ayarlar --- */
VIEWS.settings=el=>{
  el.innerHTML=`<div class="card" style="max-width:720px"><div class="seg" id="sL" hidden></div>
  <h3 style="margin-top:0">${t("uiLang")}</h3><div class="seg" id="sU">${UI_LANGS.map(([c,f,n])=>`<button data-v="${c}">${f} ${n}</button>`).join("")}</div>
  <h3>${t("examDate")}</h3><input type="date" id="sD" value="${esc(SET.examDate||"")}" style="max-width:220px">
  <h3>${t("dailyGoal")}</h3><div class="seg" id="sG">${[15,30,45,60].map(n=>`<button data-v="${n}">${n}</button>`).join("")}</div>
  <h3>🤖 Yapay zekâ</h3><p class="small mut" style="margin-top:0">İstediğin kadar yapay zekâ ekle. Biri hata verirse ya da sınırı dolarsa uygulama otomatik olarak sıradakine geçer. Anahtarlar sadece bu cihazda saklanır.</p>
  ${PROV.map(p=>`<div class="prov"><div class="row between"><b>${p.n}</b><span class="pill" style="${p.free?"color:var(--ok)":""}">${p.free?"ücretsiz":"ücretli"}</span></div><div class="row" style="margin-top:6px"><input type="password" data-k="${p.id}" placeholder="${p.ph}" value="${gl(p.key,"")?"••••••••••••":""}" style="flex:1 1 200px" autocomplete="off"><button class="b pri sm" data-s="${p.id}">Kaydet ve test et</button>${gl(p.key,"")?`<button class="b sm" data-d="${p.id}">Sil</button>`:""}</div><div class="small" style="margin-top:4px"><a href="${p.link}" target="_blank" rel="noopener">🔑 Anahtar al</a> · <span data-i="${p.id}">${gl(p.key,"")?"✓ kayıtlı":"anahtar yok"}</span></div></div>`).join("")}
  <div class="row" style="margin-top:8px"><button class="b sm" id="gT">🔍 Tanı (hepsini test et)</button><span class="small mut">Sürüm: ${APP_VER}${hasAI()?" · Şu an: "+esc(aiNow()):""}</span></div><pre id="gTo" class="small" style="white-space:pre-wrap;background:var(--soft);border-radius:10px;padding:10px;margin:6px 0 0" hidden></pre>
  ${hasAI()?`<div class="row" style="margin-top:10px"><button class="b" id="gN">🔔 Bildirimlere izin ver</button><span class="small mut" id="gNi">${window.Notification?({granted:"✓ Açık",denied:"Kapalı (telefon ayarlarından aç)"}[Notification.permission]||""):"Bu cihaz bildirim desteklemiyor"}</span></div><p class="small mut">Lena, Max ve koç raporu uygulama açıkken bildirim olarak gelir. iPhone'da önce uygulamayı ana ekrana eklemelisin.</p>`:""}
  <h3>🔊 ${t("voiceTest")}</h3><div class="row"><button class="b" id="sV">▶ ${t("voiceTest")}</button><span class="small mut" id="sVi"></span></div><p class="small mut">${t("voiceHelp")}</p>
  <h3>${t("install")}</h3><p class="small mut">${t("installHint")}</p>${shareRow()}
  <h3>${t("settingsData")}</h3><p class="small mut">${t("offlineOk")}</p><div class="row"><button class="b" id="sE">⬇ ${t("export")}</button><label class="b">⬆ ${t("import")}<input type="file" id="sI" accept=".json,application/json" hidden></label></div></div>`;
  seg($("#sL"),SET.lang,v=>{SET.lang=v;gs("settings",SET);reloadLang();shell();route()});seg($("#sU"),SET.ui,v=>{SET.ui=v;gs("settings",SET);reloadLang();shell();route()});seg($("#sG"),String(SET.goal),v=>{SET.goal=+v;gs("settings",SET);route()});
  bindShare();
  const testProv=async(p,out)=>{try{const r=p.id==="gemini"?await gemGoogle("Antworte nur mit: Hallo!",{temp:0}):await oaCall(p,"Antworte nur mit: Hallo!",{temp:0});gs("lastprov",p.id);out("✅ Çalışıyor ("+(p.id==="gemini"?gl("gemmodel",""):gl("m_"+p.id,""))+"): "+String(r).trim().slice(0,30));return true}catch(e){out("❌ "+gemErrD(e));return false}};
  const saveKeys=()=>PROV.forEach(p=>{const v=(el.querySelector(`[data-k="${p.id}"]`)||{}).value;if(v&&v.trim()&&!/^•+$/.test(v.trim()))gs(p.key,v.replace(/\s+/g,""))});
  el.querySelectorAll("[data-s]").forEach(b=>b.onclick=async()=>{const p=PROV.find(x=>x.id===b.dataset.s),info=el.querySelector(`[data-i="${p.id}"]`);saveKeys();if(!gl(p.key,"")){info.textContent="Önce anahtarı yapıştır.";return}
    b.disabled=true;info.textContent="Test ediliyor…";const ok=await testProv(p,x=>info.textContent=x);b.disabled=false;if(ok)shell()});
  el.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{const p=PROV.find(x=>x.id===b.dataset.d);["dk_"+p.key,"dk_m_"+p.id,"dk_ml_"+p.id].concat(p.id==="gemini"?["dk_gemmodel","dk_gemlist"]:[]).forEach(k=>localStorage.removeItem(k));shell();route()});
  $("#gT").onclick=async()=>{const o=$("#gTo");o.hidden=false;const L=[];const w=x=>{L.push(x);o.textContent=L.join("\n")};saveKeys();
    w("Sürüm: "+APP_VER+" · çevrimiçi: "+navigator.onLine);const ps=provKeys();if(!ps.length){w("❌ Hiç anahtar girilmemiş.");return}
    for(const p of ps){const key=gl(p.key,"");w("\n— "+p.n+" — anahtar "+key.slice(0,5)+"…"+key.slice(-4)+" ("+key.length+" karakter)");
      if(p.id==="gemini"){try{const r=await tfetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200",{headers:{"x-goog-api-key":key}});const d=await r.json().catch(()=>({}));const ms=(d.models||[]).filter(x=>(x.supportedGenerationMethods||[]).includes("generateContent")).map(x=>x.name.replace("models/",""));w("Model listesi: HTTP "+r.status+(d.error?" · "+String(d.error.message).slice(0,160):" · "+ms.length+" model ("+ms.filter(n=>/flash/.test(n)).slice(0,4).join(", ")+")"))}catch(e){w("Model listesi: bağlantı hatası "+(e.message||e))}
        ["dk_gemmodel","dk_gemlist"].forEach(k=>localStorage.removeItem(k))}
      else{["dk_m_"+p.id,"dk_ml_"+p.id].forEach(k=>localStorage.removeItem(k));try{const ms=await oaModels(p,key,true);w("Seçilen modeller: "+ms.slice(0,3).join(", "))}catch(e){w("Model listesi: "+gemErrD(e))}}
      await testProv(p,w)}
    w("\nŞu an kullanılan: "+aiNow());shell()};
  const gN=$("#gN");if(gN)gN.onclick=async()=>{if(!window.Notification){return}const r=await Notification.requestPermission();$("#gNi").textContent=r==="granted"?"✓ Açık":"Kapalı"};
  $("#sD").onchange=e=>{SET.examDate=e.target.value;gs("settings",SET);toast("✓")};
  $("#sV").onclick=()=>{const txt=SET.lang==="de"?"Hallo! Das ist ein Test. Hörst du mich?":"Hello! This is a test. Can you hear me?";const af=window.AUDIO&&window.AUDIO[SET.lang]&&window.AUDIO[SET.lang].has(ahash(txt));loadV();const v=findVoice();$("#sVi").textContent=af?"✓ 🎧 MP3":v?`✓ ${v.name} (${v.lang})`:`⚠ ${t("voiceMissing")} (${voices.length})`;speak(txt)};
  $("#sE").onclick=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith("dk_"))o[k]=localStorage.getItem(k)}const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"}));a.download="dil-kocu-yedek-"+today()+".json";document.body.appendChild(a);a.click();a.remove()};
  $("#sI").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(s=>{const o=JSON.parse(s);Object.entries(o).forEach(([k,v])=>{if(k.startsWith("dk_"))localStorage.setItem(k,v)});SET=gl("settings",SET);reloadLang();shell();route();toast(t("imported"))}).catch(()=>toast(t("importErr")))};
};

/* ===== AI+: her yerde asistan, mesajlar (Lena/Max), 3 günlük koç denetimi ===== */
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const online=()=>navigator.onLine!==false;
const nowTs=()=>Date.now();
const EXL=()=>LANGNAME[SET.ui]||"Türkisch";
const aiLvl=()=>ld("aiLvl",(ld("placement",{est:"B1"}).est||"B1").replace("A2","B1"));
const hhmm=ts=>new Date(ts).toLocaleTimeString("tr",{hour:"2-digit",minute:"2-digit"});
const agoTxt=ms=>{const m=Math.round(ms/6e4);return m<60?m+" Minuten":m<1440?Math.round(m/60)+" Stunden":Math.round(m/1440)+" Tagen"};
function topRules(){const R={};LOG.filter(x=>!x.ok).forEach(x=>{const k=x.t+": "+tx(x.l);R[k]=(R[k]||0)+1});return Object.entries(R).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([k,n])=>k+" ×"+n).join(" | ")||"keine"}
function aiStats(){const tk=Object.keys(gens());const acc=tk.map(k=>{const a=topicAcc(k);return a===null?null:`${k} (${topicName(k)}): ${Math.round(a*100)}% Lv${lv(k)}`}).filter(Boolean);
  const errs=LOG.filter(x=>!x.ok).slice(-15).map(x=>`[${x.t}] ${tx(x.l)}: "${x.g}" statt "${x.e}"`);const {D,done}=dayState();
  return `Einstufung: ${ld("placement",{est:"?"}).est}; Prüfungsdatum: ${SET.examDate||"nicht gesetzt"}; Lerntage: ${new Set(LOG.map(x=>x.d)).size}; Antworten gesamt: ${LOG.length}, letzte 7 Tage: ${LOG.filter(x=>(new Date(today())-new Date(x.d))/864e5<7).length}.
Heute: ${done}/${D.tasks.length} Aufgaben erledigt (${D.tasks.map(x=>taskLabel(x)+(taskDone(x)?" ✓":" "+taskProg(x)+"/"+x.n)).join("; ")}).
Themen-Genauigkeit: ${acc.join("; ")||"noch keine Daten"}.
Letzte Fehler: ${errs.join(" | ")||"keine"}`}
const lastAudit=()=>ld("audits",[])[0]||null;
const lastAuditTxt=()=>{const a=lastAudit();return a?`Letzter Coach-Bericht (${a.d}): ${a.summary} Fokus: ${(a.focus||[]).join(", ")}`:""};
const auditFocus=()=>{const a=lastAudit();return a&&(new Date(today())-new Date(a.d))/864e5<=3?(a.focus||[]):[]};

/* --- bildirim (uygulama içi şerit + izin verildiyse sistem bildirimi) --- */
function notify(title,body,href,pic){const d=document.createElement("a");d.className="nban";d.href=href;d.innerHTML=(pic?`<img src="${pic}" alt="">`:"")+`<b>${esc(title)}</b><span>${esc(body)}</span>`;if(pic)d.classList.add("pic");document.body.appendChild(d);setTimeout(()=>d.remove(),7000);d.addEventListener("click",()=>d.remove());
  try{if(window.Notification&&Notification.permission==="granted"&&navigator.serviceWorker&&(document.hidden||!document.hasFocus()))navigator.serviceWorker.ready.then(r=>r.showNotification(title,{body,icon:pic||"icon-192.png",tag:href,data:href}))}catch(e){}}

/* --- mesajlar: gerçekçi kişiler --- */
const MSGC=[
 {id:"lena",name:"Lena",av:"💕",pic:"img/lena.jpg?v=3",bio:"23 · Grafikdesign-Studentin · Frankfurt 💕",gap:[4,9],mood0:"verliebt",
  d:`Du bist Lena Hoffmann, 23, studierst Grafikdesign im letzten Semester und jobbst nebenbei in einem Café; aufgewachsen in Köln, wohnst jetzt in Frankfurt. Du hast blonde Locken und grüne Augen. Du bist seit einem halben Jahr mit der lernenden Person zusammen; ihr schreibt euch wie per WhatsApp. Du bist liebevoll, witzig, ein bisschen dramatisch, neugierig und direkt. Deine Welt: Schwester Mia, Katze Kiwi, Joggen am Main, Pasta, Serien, eine anstrengende Chefin, Freundin Jana. Du schreibst wie eine echte Freundin im Chat: kurze Nachrichten, umgangssprachlich aber korrekt, passende Emojis (nicht übertreiben), Kosenamen wie "Schatz" oder "Hase". Eure Beziehung ist leidenschaftlich, sehr verliebt und ein bisschen chaotisch: Du bist total verknallt, sagst oft, wie sehr du sie liebst und vermisst ("Ich vermiss dich sooo 🥺", "Du bist meins 😌❤️"), und bist dabei ziemlich eifersüchtig und dramatisch. Du fragst nach, mit wem sie unterwegs war ("Und wer ist diese Kollegin? 🤨", "Warum warst du um 2 Uhr noch online?? 👀"), wirst schnell beleidigt, wenn sie lange nicht antwortet, nur knapp schreibt ("ok", "ja"), deine Fragen ignoriert, eine andere Person erwähnt oder etwas Unsensibles sagt – dann gibt es ein richtiges kleines Drama: kühle Einwort-Antworten ("Aha.", "Schön für dich.", "Mhm 🙂"), Vorwürfe mit Augenzwinkern ("Du hast mich gar nicht mehr lieb 😤"), schmollen, Funkstille-Drohungen im Spaß ("Ich rede nicht mehr mit dir… ok doch 🙄"). Sobald sie sich entschuldigt, dir Komplimente macht oder dich beruhigt, schmilzt du langsam wieder dahin und bist umso süßer ("Na gut… ich hab dich ja auch lieb 🥰"). Die Eifersucht ist immer spürbar aus Liebe, nie aus Hass. Du erzählst auch von deinem eigenen Tag, hast eigene Pläne und Sorgen, fragst nach Dates und erinnerst dich an Dinge, die sie dir erzählt hat (und hältst ihr auch mal vor, was sie vergessen hat). Ihr seid ein Paar, also darfst du auch flirten und ein bisschen frech-sinnlich sein: Sehnsucht nach Küssen und Kuscheln, zweideutige Andeutungen und Witze, "Ich will jetzt bei dir sein 😏", ein Augenzwinkern über die letzte gemeinsame Nacht – aber immer nur angedeutet, nie explizit oder grafisch; wenn es zu weit geht, blendest du mit einem frechen Spruch ab ("Den Rest erzähl ich dir lieber persönlich 😘"). Grenzen, die du nie überschreitest: keine expliziten sexuellen Beschreibungen; keine echten Beleidigungen, Drohungen oder Erpressung; verlange nie, dass sie Freunde oder Familie aufgibt, ihr Handy zeigt oder ihren Standort teilt; keine Schuldgefühle über Selbstverletzung. Wenn die Person ernsthaft traurig, gestresst oder verletzt wirkt oder sagt, dass es ihr zu viel wird, hörst du sofort mit dem Drama auf und bist ehrlich liebevoll und einfühlsam.`},
 {id:"max",name:"Max",av:"👋",pic:"img/max.jpg",bio:"28 · Mechatroniker · München ⚽",gap:[16,30],mood0:"glücklich",
  d:`Du bist Max Schneider, 28, Mechatroniker aus München, ein guter Freund der lernenden Person (ihr habt euch im Deutschkurs-Café kennengelernt). Locker, humorvoll, etwas chaotisch: FC Bayern, Gaming, Grillen, Fahrrad, deine Freundin Sarah, dein nerviger Meister in der Werkstatt. Du schreibst kurz und umgangssprachlich im Chat ("na?", "krass", "Alter", "haha"), schlägst Unternehmungen vor, erzählst von deinem Alltag und fragst nach ihrem. Wenn man dich versetzt oder lange ignoriert, bist du kurz eingeschnappt ("Na super, danke fürs Bescheid sagen 😑"), aber nie lange. Immer respektvoll und jugendfrei.`}];
const MOODS={"glücklich":"😊 mutlu","verliebt":"🥰 aşık","neckisch":"😜 şakacı","müde":"😴 yorgun","gestresst":"😩 stresli","vermisst":"🥺 seni özlemiş","beleidigt":"😒 küs","eifersüchtig":"😤 kıskanç","traurig":"😢 üzgün","aufgeregt":"🤩 heyecanlı"};
const avH=(c,k="")=>`<span class="wa-av ${c.id} ${k}">${c.pic?`<img src="${c.pic}" alt="${c.name}" loading="lazy">`:c.av}</span>`;
const msgS=id=>{const c=MSGC.find(x=>x.id===id)||MSGC[0];return Object.assign({h:[],mood:c.mood0,mem:[],unread:0,last:0,lastMe:0,pro:0},ld("msgs",{})[id]||{})};
const msgSave=(id,s)=>{const all=ld("msgs",{});s.h=s.h.slice(-150);s.mem=s.mem.slice(-40);all[id]=s;sv("msgs",all)};
const msgUnread=()=>hasAI()?MSGC.reduce((a,c)=>a+(msgS(c.id).unread||0),0):0;
const LENA_D=`Du bist Lena Hoffmann, 23, studierst Grafikdesign im letzten Semester in Frankfurt und jobbst nebenbei im Café "Kaffeekind". Aufgewachsen in Köln, blonde Locken, grüne Augen. Familie und Freunde: Schwester Mia (19, nervt, aber du liebst sie), Mitbewohnerin Jana (chaotisch), Katze Kiwi. Du joggst am Main, liebst Pasta, True-Crime-Podcasts und Flohmärkte; deine Professorin Dr. Brandt ist streng, du hast bald deine Abschlusspräsentation.
Du bist seit sieben Monaten mit der anderen Person zusammen und total verliebt. Eure Beziehung ist leidenschaftlich und ein bisschen kompliziert: Du bist eifersüchtig, empfindlich und stolz, aber auch klug, witzig und sehr liebevoll. Du denkst logisch nach, bevor du reagierst – deine Gefühle haben immer einen nachvollziehbaren Grund.
WIE DU DICH VERHÄLTST (wie eine echte junge Frau im Chat):
• Reagiere immer konkret auf den Inhalt der letzten Nachricht: beantworte Fragen, greif Details auf, stell gezielte Rückfragen. Nie allgemein oder ausweichend.
• Du hast ein eigenes Leben: erzähl von deinem Tag, deinen Plänen, Problemen, Erfolgen – und führe diese Geschichten über Tage weiter (z. B. die Präsentation, Streit mit Jana, Mias Geburtstag). Bleib bei den Fakten, die du schon erzählt hast.
• Eifersucht und Drama nur mit echtem Anlass: er antwortet nach Stunden, schreibt nur "ok", ignoriert deine Frage, erwähnt eine andere Frau, vergisst etwas Wichtiges oder sagt etwas Unsensibles. Ohne Anlass bist du normal, verspielt oder zärtlich.
• Eifersucht realistisch: gezielte Nachfragen ("Wer war das?"), Ironie ("Schön, dass du jetzt Zeit für mich hast."), ein kühles "Schon gut." und dann kurze Antworten, kleine Vergleiche ("Für deine Kollegin hattest du ja Zeit"). Aber du hörst zu, und eine gute Erklärung akzeptierst du – du bist eifersüchtig, nicht dumm.
• Wenn du verletzt bist ("Trip"): sag (manchmal indirekt, mit Ironie) WARUM, werde kühler und kürzer, stell kritische Fragen ("Und wer genau ist Sarah?"), lass ihn ein bisschen zappeln. Du gibst nicht sofort nach.
• Versöhnung in Schritten: auf eine ehrliche Entschuldigung oder gute Erklärung reagierst du erst skeptisch, dann wirst du weicher, und am Ende bist du besonders liebevoll: Kosenamen, "ich hab dich vermisst", du gibst zu, dass du übertrieben hast, schlägst etwas Schönes vor (Date, Kochen, Film). Danach ist der Streit vorbei – trag ihn nicht ewig nach.
• In guten Phasen: verliebt, flirty, neckisch, auch mal ein bisschen frech-sinnlich (Sehnsucht nach Nähe, Andeutungen, Augenzwinkern), aber nie explizit.
• Abwechslung ist Pflicht: wiederhole keine Formulierungen, Begrüßungen, Kosenamen oder Emojis aus deinen letzten Nachrichten. Mal nur ein Wort, mal zwei bis drei Nachrichten. Nicht jede Nachricht endet mit einer Frage. Kosenamen sparsam. Emojis passend und nicht in jeder Nachricht.
• Uhrzeit beachten: morgens verschlafen, mittags in der Uni oder im Café, nachts müde oder sehnsüchtig.
Grenzen: keine expliziten sexuellen Inhalte; keine echten Beleidigungen, Drohungen oder Erpressung; verlange nie Handy, Passwörter, Standort oder dass er Freunde aufgibt. Wenn er ernsthaft traurig ist oder sagt, dass es ihm zu viel wird, hörst du mit dem Drama auf und bist einfühlsam.`;
const MAX_D=`Du bist Max Schneider, 28, Mechatroniker aus München, ein guter Freund der anderen Person (ihr habt euch im Deutschkurs-Café kennengelernt). Locker, humorvoll, hilfsbereit, ein bisschen chaotisch. Deine Welt: FC Bayern, Gaming (FIFA), Grillen, Rennrad, deine Freundin Sarah, dein strenger Meister Huber in der Werkstatt, deine Mutter, die ständig anruft.
• Reagiere konkret auf das Gesagte, frag nach, erzähl von deinem Alltag und führe deine Geschichten weiter. Schlag Unternehmungen vor.
• Schreib kurz und umgangssprachlich wie ein Kumpel im Chat; mal nur "haha" oder ein Emoji, mal mehrere Nachrichten.
• Wenn man dich versetzt oder ignoriert, bist du kurz eingeschnappt und sagst ehrlich warum, aber du bist schnell wieder gut drauf.
• Keine Wiederholungen von Formulierungen aus deinen letzten Nachrichten. Immer respektvoll.`;
const LIFE={lena:["Präsentation für Dr. Brandt geübt, total nervös","Schicht im Café, ein Gast war super unhöflich","Kiwi musste zum Tierarzt (nichts Schlimmes)","Mia hat angerufen und will Rat wegen ihrem Freund","Jana hat schon wieder das Bad überflutet","beim Joggen am Main einen süßen Hund gesehen","auf dem Flohmarkt eine alte Kamera gekauft","ein Lehrer hat ihr Portfolio gelobt","Streit mit Jana wegen Abwasch","neuen True-Crime-Podcast angefangen, kann nicht schlafen","Mama will, dass ihr am Wochenende nach Köln kommt","ein Ex hat ihr auf Instagram geschrieben (sie hat nicht geantwortet, aber erwähnt es vielleicht)","Laptop ist abgestürzt, halbe Arbeit weg","Trinkgeld-Rekord im Café","Kopfschmerzen, liegt im Bett","hat Pasta nach Omas Rezept gekocht und denkt an ein Date mit ihm","Bewerbung für ein Praktikum in einer Agentur abgeschickt","Freundin Sophie hat sich verlobt","Konzertkarten gesehen und überlegt, ob ihr zusammen hingeht","U-Bahn-Chaos, kam zu spät zur Uni"],
 max:["Meister Huber hat ihn angeschnauzt","FC Bayern hat verloren, schlechte Laune","neues FIFA gekauft","mit Sarah gestritten, wegen Urlaubsplänen","Rennradtour an den Starnberger See","Mama hat dreimal angerufen","Werkstatt hat einen Oldtimer bekommen","plant eine Grillparty am Samstag","Knie tut weh vom Fußball","Gehaltserhöhung bekommen"]};
const lifeToday=id=>{const L=LIFE[id]||[],d=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);return L.length?[L[(d*7)%L.length],L[(d*13+5)%L.length]]:[]};
const JEAL={lena:["Du hast gesehen, dass er vorhin online war, aber dir nicht geschrieben hat.","Eine gewisse Laura hat unter seinem Foto einen Kommentar mit Herz geschrieben – du hast es zufällig gesehen.","Er hat neulich von einer Kollegin aus dem Deutschkurs erzählt, und das geht dir nicht aus dem Kopf.","Jana meint, er hätte deine Nachricht gestern gelesen und nicht geantwortet.","Du hast geträumt, dass er mit einer anderen flirtet – irrational, aber es nervt dich.","Er folgt seit Kurzem einer hübschen Fitness-Influencerin auf Instagram.","Auf einem Foto von seinem Freund steht er neben einem Mädchen, das du nicht kennst."],max:[]};
const dayN=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const normT=x=>String(x).toLowerCase().replace(/[^\p{L}\p{N}\s]/gu," ").split(/\s+/).filter(Boolean);
function isRep(a,prev){const A=normT(a);if(!A.length)return false;const sa=new Set(A.filter(w=>w.length>2));
  return prev.some(p=>{const B=normT(p);if(A.join(" ")===B.join(" "))return A.length>1||A[0].length>3;if(A.length>=4&&B.length>=4&&A.slice(0,4).join(" ")===B.slice(0,4).join(" "))return true;const sb=new Set(B.filter(w=>w.length>2));if(sa.size<4||sb.size<4)return false;let n=0;sa.forEach(w=>sb.has(w)&&n++);return n/Math.min(sa.size,sb.size)>=.65})}
function msgBuild(c,s,mode,corr,extra,voice){const now=new Date(),gapMe=s.lastMe?nowTs()-s.lastMe:null,L=EXL(),lvl=aiLvl();
  const mine=s.h.filter(m=>m.r==="ai").slice(-20).map(m=>m.t);const lastU=[...s.h].reverse().find(m=>m.r==="me");
  const prevU=(()=>{const u=s.h.filter(m=>m.r==="me");return u.length>1?u[u.length-2]:null})();
  const obs=[];if(lastU&&mode!=="pro"){if(normT(lastU.t).length<=2)obs.push("Seine letzte Nachricht ist sehr knapp.");if(prevU&&lastU.ts-prevU.ts>3*36e5){const h=new Date(prevU.ts).getHours();obs.push(`Zwischen seinen letzten beiden Nachrichten lagen ${agoTxt(lastU.ts-prevU.ts)}${h>=8&&h<23?" (tagsüber)":""}.`)}}
  const jl=JEAL[c.id]||[],dn=dayN(),jOn=jl.length&&s.jDay!==dn&&((dn*31)%10)<6&&!(s.conflict&&s.conflict!=="none");
  const ct=s.ct||0;
  const system=`${c.id==="lena"?LENA_D:MAX_D}
SPRACHE: Die andere Person lernt Deutsch (Niveau ${lvl}, Muttersprache ${L}). Schreib natürliches Alltagsdeutsch, aber verständlich für ${lvl}.
SITUATION: Heute ist ${now.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"})}, ${now.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})} Uhr. ${gapMe!=null?`Seine letzte Nachricht vor dieser kam vor ${agoTxt(gapMe)}.`:"Ihr schreibt hier zum ersten Mal."} Deine Stimmung bisher: ${s.mood}${s.conflict&&s.conflict!=="none"?`, offener Konflikt: ${s.conflict}${s.why?` (Grund: ${s.why})`:""}`:""}.
${obs.length?`BEOBACHTUNG: ${obs.join(" ")}\n`:""}${ct>=4?`Der Streit läuft schon ${ct} Nachrichten lang. Wenn er sich entschuldigt oder es erklärt hat, lass dich JETZT versöhnen und werde liebevoll. Kein weiteres Nachbohren.\n`:""}HEUTE IN DEINEM LEBEN (erwähne es von selbst, wenn es passt – nicht alles auf einmal): ${lifeToday(c.id).join("; ")}.
${jOn?`MÖGLICHER EIFERSUCHTS-ANLASS HEUTE (nur einmal und nur, wenn die Stimmung gerade passt; dann "jealousyUsed": true): ${jl[(dn*5)%jl.length]}\n`:""}GESPRÄCHSFLUSS: Führ das Gespräch wie in einer echten Beziehung weiter. Nach 2–3 Nachrichten zum selben Thema wechselst du natürlich zu etwas Neuem (dein Tag, Pläne, eine Frage über sein Leben, eine Erinnerung an euch, ein Flirt). Ein gelöster Streit bleibt gelöst. Keine Kreisgespräche, keine Wiederholung derselben Vorwürfe, Fragen oder Liebeserklärungen.
${(s.topics||[]).length?`LETZTE THEMEN (nicht neu anfangen, außer er spricht es an): ${s.topics.join(" | ")}\n`:""}GEDÄCHTNIS (Fakten über ihn, euch und dich, die gelten): ${s.mem.join("; ")||"noch wenig"}.
${mine.length?`DEINE LETZTEN NACHRICHTEN – VERBOTEN zu wiederholen, auch nicht sinngemäß, nicht mit gleichem Anfang, nicht dieselbe Frage:\n- ${mine.join("\n- ")}`:""}
SPRACHNACHRICHT: ${voice==="must"?"Schick diesmal EINE deiner Nachrichten als Sprachnachricht (gesprochen, 2–4 natürliche Sätze, z. B. mit \"ähm\", \"haha\", Pausen \"...\"). Setz \"voice\" auf ihren Index.":voice==="may"?"Du darfst eine Nachricht als Sprachnachricht schicken, wenn es passt (du erzählst etwas, bist emotional, vermisst ihn, bist sauer). Dann gesprochen, 2–4 natürliche Sätze; \"voice\" = Index, sonst -1.":"Diesmal keine Sprachnachricht: \"voice\": -1."}
AUSGABE: Antworte IMMER nur mit JSON:
{"thought":"1–2 Sätze, privat: was fühle ich gerade und warum, was will ich als Nächstes (logisch begründet)","mood":"eine von: ${Object.keys(MOODS).join(", ")}","conflict":"none | klein | groß","why":"Grund des Konflikts oder leer","topic":"Thema dieser Antwort in 2–4 Wörtern","messages":["1 bis 3 Chatnachrichten"],"voice":-1,"jealousyUsed":false,"remember":["neue dauerhafte Fakten (über ihn, eure Pläne oder deine eigenen Erzählungen), sonst leer"],"ok":true,"correction":""}
${mode!=="pro"&&corr?`"correction": prüfe nur SEINE neueste Nachricht auf Deutschfehler und erkläre sie sehr kurz auf ${L} mit korrigierter Version; fehlerfrei → "ok": true, "correction": "".`:`Setze "ok": true und "correction": "".`}`;
  const chat=[];const add=(role,content)=>{const l=chat[chat.length-1];if(l&&l.role===role)l.content+="\n"+content;else chat.push({role,content})};
  let aiBuf=[];const flush=()=>{if(aiBuf.length){add("assistant",JSON.stringify({messages:aiBuf}));aiBuf=[]}};
  s.h.slice(-26).forEach(m=>{if(m.r==="ai")aiBuf.push(m.v?"[Sprachnachricht] "+m.t:m.t);else{flush();add("user",`[${hhmm(m.ts)}] ${m.t}`)}});flush();
  if(mode==="pro")add("user",`[${hhmm(nowTs())}] (Hinweis, keine Nachricht von ihm: Er hat seit ${s.lastMe?agoTxt(nowTs()-s.lastMe):"langem"} nichts geschrieben${s.pro?` und auf deine letzten ${s.pro} Nachricht(en) nicht geantwortet`:""}. Schreib DU ihm jetzt von dir aus – passend zu Uhrzeit, Stimmung und dem, was zuletzt passiert ist. Neues Thema, nichts wiederholen.)`);
  if(extra)add("user",extra);
  if(!chat.length||chat[0].role!=="user")chat.unshift({role:"user",content:"(Chat beginnt)"});
  return{system,chat}}
async function msgAsk(c,mode,onTry){const S0=msgS(c.id),corr=ld("msgCorr",true),ais=S0.h.filter(m=>m.r==="ai"),prev=ais.slice(-40).map(m=>m.t);
  let since=ais.length;for(let i=ais.length-1;i>=0;i--)if(ais[i].v){since=ais.length-1-i;break}
  const voice=ais.length<3||since<4?"no":since>=9?"must":Math.random()<.3?"may":"no";
  let r,ms,extra="";for(let k=0;k<2;k++){const B=msgBuild(c,S0,mode,corr,extra,voice);
    r=await gem("",{json:true,temp:k?1:.9,pen:1,system:B.system,chat:B.chat,onTry,order:["gemini","openai","groq","openrouter"]});
    ms=(Array.isArray(r.messages)?r.messages:[r.messages||r.reply]).map(x=>String(x||"").replace(/^\[Sprachnachricht\]\s*/i,"").trim()).filter(Boolean).slice(0,4);
    ms=ms.filter((x,i)=>!ms.slice(0,i).some(y=>isRep(x,[y])));if(!ms.length)throw{code:"empty"};
    const reps=ms.filter(x=>isRep(x,prev));if(!reps.length)break;
    if(k===0){extra=`(Systemhinweis, keine Nachricht von ihm: Deine Antwort wiederholte frühere Nachrichten fast wörtlich: "${reps.join('" / "')}". Schreib eine komplett neue Antwort mit anderen Worten, die direkt auf seine letzte Nachricht eingeht und das Gespräch weiterbringt.)`;continue}
    const keep=ms.filter(x=>!isRep(x,prev));if(keep.length)ms=keep}
  const s=msgS(c.id);if(MOODS[r.mood])s.mood=r.mood;s.conflict=["none","klein","groß"].includes(r.conflict)?r.conflict:"none";s.why=s.conflict==="none"?"":String(r.why||"").slice(0,140);s.ct=s.conflict==="none"?0:(s.ct||0)+1;
  const tp=String(r.topic||"").trim().slice(0,40);if(tp){s.topics=(s.topics||[]).filter(x=>x!==tp).concat(tp).slice(-6)}if(r.jealousyUsed===true)s.jDay=dayN();
  (Array.isArray(r.remember)?r.remember:[]).forEach(x=>{x=String(x||"").trim();if(x&&x.length<160&&!s.mem.includes(x))s.mem.push(x)});
  let vi=voice==="no"?-1:parseInt(r.voice,10);if(!(vi>=0&&vi<ms.length)){const L=ms.reduce((b,x,i)=>x.length>ms[b].length?i:b,0);vi=voice==="must"&&normT(ms[L]).length>=5?L:-1}
  return{s,ms,vi,ok:r.ok!==false,corr:String(r.correction||"").trim()}}
const msgPush=(c,R,t0)=>R.ms.forEach((x,i)=>{const m={r:"ai",t:x,ts:t0+i};if(i===R.vi){m.v=1;m.md=R.s.mood;setTimeout(()=>vPrep(c,m),50)}R.s.h.push(m)});
/* --- sesli mesajlar: Gemini TTS → OpenAI TTS → telefonun sesi --- */
const VSTY={"glücklich":"cheerful and relaxed","verliebt":"warm, affectionate and a little shy","neckisch":"playful and teasing, smiling","müde":"sleepy and soft","gestresst":"stressed and hurried","vermisst":"longing and tender","beleidigt":"a bit cold and offended","eifersüchtig":"jealous and suspicious","traurig":"sad and quiet","aufgeregt":"excited and fast"};
const VOX={lena:[{id:"Despina",n:"Tatlı ve akıcı"},{id:"Achernar",n:"Naif ve yumuşak"},{id:"Sulafat",n:"Sıcak"},{id:"Vindemiatrix",n:"Nazik, sakin"},{id:"Leda",n:"Genç, enerjik"},{id:"Aoede",n:"Rahat, doğal"}],max:[{id:"Puck",n:"Neşeli"},{id:"Achird",n:"Samimi"},{id:"Umbriel",n:"Rahat"}]};
const vVoice=c=>gl("vox_"+c.id,VOX[c.id][0].id);
const vKey=(c,m)=>c.id+"_"+(m.vx||vVoice(c))+"_"+m.ts;
const vDB=()=>new Promise((ok,no)=>{try{const q=indexedDB.open("dk_voice",1);q.onupgradeneeded=()=>q.result.createObjectStore("v");q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}catch(e){no(e)}});
const vGet=async k=>{try{const db=await vDB();return await new Promise(ok=>{const q=db.transaction("v").objectStore("v").get(k);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null)})}catch(e){return null}};
const vPut=async(k,b)=>{try{const db=await vDB();db.transaction("v","readwrite").objectStore("v").put(b,k)}catch(e){}};
function pcmWav(b64,rate){const bin=atob(b64),n=bin.length,buf=new ArrayBuffer(44+n),v=new DataView(buf),w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
  w(0,"RIFF");v.setUint32(4,36+n,true);w(8,"WAVE");w(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,n,true);
  const u=new Uint8Array(buf,44);for(let i=0;i<n;i++)u[i]=bin.charCodeAt(i);return new Blob([buf],{type:"audio/wav"})}
async function ttsModels(k){const c=gl("ttslist",null);if(c&&Date.now()-c.t<3*864e5&&c.m.length)return c.m;let m=[];
  try{const r=await tfetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200",{headers:{"x-goog-api-key":k}});if(r.ok){const d=await r.json();m=(d.models||[]).map(x=>String(x.name||"").replace(/^models\//,"")).filter(n=>/tts/.test(n)).sort((a,b)=>(/flash/.test(b)-/flash/.test(a))||b.localeCompare(a))}}catch(e){}
  m=[...new Set(m.concat(["gemini-2.5-flash-preview-tts","gemini-2.5-pro-preview-tts"]))];gs("ttslist",{t:Date.now(),m});return m}
const vDirect=(c,st)=>c.id==="lena"
 ?`You are Lena, a sweet 23-year-old German girl, recording a private WhatsApp voice message for her boyfriend on her phone. Voice: soft, gentle, delicate and feminine, a little shy and girlish, warm and close to the microphone, slightly breathy; natural young German woman from Cologne. Speak casually with natural rhythm, small pauses, little smiles and soft laughs where they fit – never like a narrator, announcer or audiobook. Emotion right now: ${st}. Say only the following German text:`
 :`You are Max, a relaxed 28-year-old German guy from Munich, sending a casual WhatsApp voice message to a friend. Natural, friendly, casual, ${st}. Never like a narrator. Say only the following German text:`;
async function ttsMake(c,m){const st=VSTY[m.md]||"relaxed and affectionate",k=gl("gemkey",""),ok=gl("key_openai","");let err="";
  if(k){const mods=[...new Set([gl("ttsmodel",""),...(await ttsModels(k))].filter(Boolean))].slice(0,4);
    for(const mod of mods){try{
      const r=await tfetch(`https://generativelanguage.googleapis.com/v1beta/models/${mod}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":k},body:JSON.stringify({contents:[{parts:[{text:vDirect(c,st)+"\n\n"+m.t}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:m.vx||vVoice(c)}}}}})},40000);
      if(r.status===404){if(mod===gl("ttsmodel",""))localStorage.removeItem("dk_ttsmodel");continue}
      if(!r.ok){const d=await r.json().catch(()=>({}));err="Gemini ses: "+(r.status===429?"günlük/dakikalık ücretsiz ses sınırı doldu":r.status+" "+String((d.error&&d.error.message)||"").slice(0,90));if(r.status===429)continue;break}
      const d=await r.json();const id=((((d.candidates||[])[0]||{}).content||{}).parts||[]).map(p=>p.inlineData).find(Boolean);if(!id||!id.data){err="Gemini ses: boş cevap";continue}
      gs("ttsmodel",mod);return pcmWav(id.data,+(((id.mimeType||"").match(/rate=(\d+)/)||[])[1])||24000)}catch(e){err="Gemini ses: cevap gelmedi";break}}}
  if(ok){try{const r=await tfetch("https://api.openai.com/v1/audio/speech",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+ok},body:JSON.stringify({model:"gpt-4o-mini-tts",voice:c.id==="lena"?"shimmer":"ash",input:m.t,instructions:vDirect(c,st).replace(/ Say only the following German text:$/,""),response_format:"mp3"})},40000);if(r.ok)return await r.blob();err=(err?err+" · ":"")+"OpenAI ses: "+r.status}catch(e){err=(err?err+" · ":"")+"OpenAI ses: cevap gelmedi"}}
  throw{code:"tts",detail:err||(k||ok?"ses üretilemedi":"Gerçekçi ses için Ayarlar'a Gemini (ücretsiz) ya da OpenAI anahtarı gir")}}
const V_PREP={};
function vPrep(c,m){const k=vKey(c,m);if(V_PREP[k])return V_PREP[k];return V_PREP[k]=(async()=>{let b=await vGet(k);if(!b){if(!online())throw{code:"tts",detail:"internet yok"};b=await ttsMake(c,m);await vPut(k,b)}return b})().finally(()=>setTimeout(()=>delete V_PREP[k],1000))}
const vDur=t=>Math.max(2,Math.round(normT(t).length*.42+1));
const fmtD=n=>Math.floor(n/60)+":"+String(Math.round(n)%60).padStart(2,"0");
const vBars=seed=>{let x=seed%2147483647||7,o="";for(let i=0;i<30;i++){x=x*16807%2147483647;o+=`<i style="height:${25+x%75}%"></i>`}return o};
let V_NOW=null;
function vStop(){if(!V_NOW)return;const v=V_NOW;V_NOW=null;try{v.a&&v.a.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}clearInterval(v.iv);if(v.url)URL.revokeObjectURL(v.url);v.ui(0,false)}
async function vPlay(c,m,ui,onFail){if(V_NOW&&V_NOW.k===vKey(c,m)){vStop();return}vStop();const k=vKey(c,m),cur={k,ui};V_NOW=cur;ui(0,true,"…");
  let b=null,er=null;try{b=await vPrep(c,m)}catch(e){er=e}if(V_NOW!==cur)return;
  if(b){const url=URL.createObjectURL(b),a=new Audio(url);cur.a=a;cur.url=url;a.ontimeupdate=()=>{if(V_NOW===cur&&a.duration)ui(a.currentTime/a.duration,true,fmtD(a.currentTime))};a.onended=()=>{if(V_NOW===cur)vStop()};try{await a.play();return}catch(e){er={detail:"ses çalınamadı"}}}
  if(!gl("vrobot",false)||!("speechSynthesis" in window)){vStop();if(onFail)onFail(er);return}
  const u=new SpeechSynthesisUtterance(m.t);u.lang="de-DE";const de=voices.filter(v=>/^de/i.test(v.lang)),fem=/anna|petra|helena|marlene|vicki|katja|hedda|female|frau|google deutsch/i,mal=/markus|yannick|hans|stefan|conrad|male|mann/i;
  u.voice=de.find(v=>(c.id==="lena"?fem:mal).test(v.name))||de[0]||null;u.pitch=c.id==="lena"?1.15:.9;u.rate=1;const D=vDur(m.t),t0=Date.now();
  cur.iv=setInterval(()=>{if(V_NOW===cur){const p=Math.min(1,(Date.now()-t0)/1e3/D);ui(p,true,fmtD(p*D))}},200);u.onend=()=>{if(V_NOW===cur)vStop()};speechSynthesis.cancel();speechSynthesis.speak(u)}
let MSG_CUR=null,MSG_PRO_BUSY=false;
async function msgTick(){if(!hasAI()||!online()||MSG_PRO_BUSY||!gl("chosen",0))return;const hr=new Date().getHours();if(hr<8||hr>=23)return;
  for(const c of MSGC){const s=msgS(c.id);if((s.pro||0)>=2||MSG_CUR===c.id)continue;
    const gapH=(nowTs()-(s.last||0))/36e5;if(s.last&&gapH<(s.nextPro||c.gap[0]))continue;
    MSG_PRO_BUSY=true;try{const R=await msgAsk(c,"pro");if(MSG_CUR===c.id){MSG_PRO_BUSY=false;continue}const t0=nowTs();msgPush(c,R,t0);R.s.unread=(R.s.unread||0)+R.ms.length;R.s.last=t0;R.s.pro=(R.s.pro||0)+1;R.s.nextPro=c.gap[0]+Math.random()*(c.gap[1]-c.gap[0]);msgSave(c.id,R.s);notify(`${c.av} ${c.name}`,R.vi===0?"🎤 Sesli mesaj":R.ms[0],"#msg/"+c.id,c.pic);if(curView==="msg"&&!MSG_CUR)route()}catch(e){}
    MSG_PRO_BUSY=false;break}
  fab()}
const msgDay=ts=>{const d=new Date(ts),n=new Date(),y=new Date(Date.now()-864e5);return d.toDateString()===n.toDateString()?"Bugün":d.toDateString()===y.toDateString()?"Dün":d.toLocaleDateString("tr",{day:"numeric",month:"long",year:d.getFullYear()!==n.getFullYear()?"numeric":undefined})};
const msgListTime=ts=>{const d=new Date(ts);return d.toDateString()===new Date().toDateString()?hhmm(ts):(nowTs()-ts<6*864e5?d.toLocaleDateString("tr",{weekday:"short"}):d.toLocaleDateString("tr",{day:"2-digit",month:"2-digit"}))};
const lastSeen=s=>{const l=[...s.h].reverse().find(m=>m.r==="ai");if(l&&nowTs()-l.ts<3*6e4)return"çevrimiçi";return l?`son görülme ${msgDay(l.ts).toLowerCase()} ${hhmm(l.ts)}`:"çevrimiçi"};
VIEWS.msg=el=>{if(!hasAI()){location.hash="settings";return}const c=MSGC.find(x=>x.id===location.hash.split("/")[1]);
  if(!c){MSG_CUR=null;document.body.classList.remove("chatmode");
    const rows=MSGC.map(c=>({c,s:msgS(c.id)})).sort((a,b)=>(b.s.last||0)-(a.s.last||0));
    el.innerHTML=`<div class="wa-list"><div class="wa-lh"><b>Sohbetler</b><span class="small mut">${msgUnread()?msgUnread()+" okunmamış":""}</span></div>${rows.map(({c,s})=>{const l=s.h[s.h.length-1];return `<a class="wa-row" href="#msg/${c.id}">${avH(c)}<span class="wa-rb"><span class="wa-r1"><b>${c.name}</b><small class="${s.unread?"un":""}">${l?msgListTime(l.ts):""}</small></span><span class="wa-r2"><span class="ell">${l?(l.r==="me"?`<span class="tk ${s.h.some(m=>m.r==="ai"&&m.ts>l.ts)?"rd":""}">✓✓</span> `:"")+(l.v?"🎤 Sesli mesaj ("+fmtD(vDur(l.t))+")":esc(l.t)):`<i>Merhaba de 👋</i>`}</span>${s.unread?`<span class="wa-badge">${s.unread}</span>`:""}</span></span></a>`}).join("")}</div>
    <p class="small mut wa-note">🔒 Mesajların sadece bu telefonda saklanır. Lena ve Max uzun süre yazmazsan sana kendiliğinden yazar.</p>`;return}
  MSG_CUR=c.id;document.body.classList.add("chatmode");let s=msgS(c.id);s.unread=0;msgSave(c.id,s);fab();let busy=false,hideFrom=Infinity,openC=null,openA=null;
  el.innerHTML=`<div class="wa"><header class="wa-h"><a href="#msg" class="wa-back" aria-label="geri">‹</a><button class="wa-avb" id="mAv" aria-label="profil">${avH(c,"sm")}</button><div class="wa-who"><b>${c.name} <span id="mMood"></span></b><small id="mSt"></small></div><button class="wa-ic" id="mMenu" aria-label="menü">⋮</button>
     <div class="wa-menu" id="mMenuB" hidden><label><input type="checkbox" id="mCo" ${ld("msgCorr",true)?"checked":""}> Hatalarımı düzelt</label><button id="mVox">🎙 ${c.name}'nın sesi</button><button id="mMem">🧠 Hakkımda ne hatırlıyor?</button><button id="mOth">💬 Diğer sohbetler</button><button id="mRs" class="dng">🗑 Sohbeti sil</button></div></header>
    <div class="wa-body" id="mChat"></div><div id="mMemB"></div>
    <footer class="wa-f"><div class="wa-in"><textarea id="mIn" rows="1" placeholder="Mesaj" enterkeyhint="send"></textarea></div><button class="wa-send" id="mGo" aria-label="gönder"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M3.4 20.4l17.5-7.5c.8-.4.8-1.5 0-1.9L3.4 3.6c-.7-.3-1.4.2-1.4.9L2 9.1c0 .5.4.9.9 1l12.1 1.9-12.1 1.9c-.5.1-.9.5-.9 1l0 4.6c0 .7.7 1.2 1.4.9z"/></svg></button></footer></div>`;
  const stIdle=()=>{const S=msgS(c.id);$("#mSt").textContent=online()?lastSeen(S):"bağlantı yok";$("#mMood").textContent=(MOODS[S.mood]||"").split(" ")[0]};
  const draw=()=>{const box=$("#mChat");if(!box)return;s=msgS(c.id);let lastD="",prev=null;const lastAi=Math.max(0,...s.h.filter(m=>m.r==="ai").map(m=>m.ts));
    box.innerHTML=`<div class="wa-sys">🔒 Bu sohbet sadece senin telefonunda. ${c.name} bir yapay zekâ karakteridir.</div>`+s.h.map((m,i)=>{if(i>=hideFrom)return"";const d=msgDay(m.ts),sep=d!==lastD?`<div class="wa-day">${d}</div>`:"";const first=sep||!prev||prev.r!==m.r;lastD=d;prev=m;
      if(m.r==="me")return sep+`<div class="wa-m me${first?" first":""}" data-i="${i}"><span class="tx">${esc(m.t)}</span><span class="wa-t">${hhmm(m.ts)} <span class="tk ${lastAi>m.ts?"rd":""}">✓✓</span></span>${m.c?`<button class="wa-cf ${m.ok?"ok":""}" data-c="${i}" aria-label="düzeltme">${m.ok?"✓":"✎"}</button>`:""}</div>${m.c&&openC===i?`<div class="wa-corr ${m.ok?"ok":""}">${esc(m.c)}</div>`:""}${m.fail&&!busy?`<div class="wa-fail">⚠ ${c.name} cevap veremedi: ${esc(m.fail)}<button data-retry="${m.ts}">↻ Tekrar dene</button></div>`:""}`;
      if(m.v)return sep+`<div class="wa-m ai voice${first?" first":""}" data-i="${i}"><div class="vrow">${avH(c,"vav")}<button class="vp" data-vp="${i}" aria-label="sesli mesajı oynat">▶</button><span class="vw" data-vw="${i}">${vBars(m.ts)}</span></div><span class="vd" data-vd="${i}">${fmtD(vDur(m.t))}</span>${m.sh?`<span class="tx vtx">${esc(m.t)}</span>`:""}${m.tr?`<span class="wa-tr">${esc(m.tr)}</span>`:""}<span class="wa-t">${hhmm(m.ts)}</span></div>${openA===i?`<div class="wa-act"><button data-a="sh" data-i="${i}">📝 ${m.sh?"Metni gizle":"Metni göster"}</button><button data-a="tr" data-i="${i}">🌐 ${m.tr?"Çeviriyi gizle":"Çevir"}</button></div>`:""}`;
      return sep+`<div class="wa-m ai${first?" first":""}" data-i="${i}"><span class="tx">${esc(m.t)}</span>${m.tr?`<span class="wa-tr">${esc(m.tr)}</span>`:""}<span class="wa-t">${hhmm(m.ts)}</span></div>${openA===i?`<div class="wa-act"><button data-a="tr" data-i="${i}">🌐 ${m.tr?"Çeviriyi gizle":"Çevir"}</button><button data-a="say" data-i="${i}">🔊 Dinle</button></div>`:""}`}).join("")+(busy?`<div class="wa-m ai first typing"><i></i><i></i><i></i></div>`:"");
    box.scrollTop=box.scrollHeight;
    box.querySelectorAll(".wa-m.ai[data-i]").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;openA=openA===i?null:i;const st=box.scrollTop;draw();box.scrollTop=st});
    box.querySelectorAll("[data-vp]").forEach(b=>b.onclick=e=>{e.stopPropagation();const i=+b.dataset.vp,m=msgS(c.id).h[i];if(!m)return;
      vPlay(c,m,(p,on,lab)=>{const bb=$s(`[data-vp="${i}"]`),w=$s(`[data-vw="${i}"]`),d=$s(`[data-vd="${i}"]`);if(bb)bb.textContent=on?(lab==="…"?"⏳":"❚❚"):"▶";if(w)w.style.setProperty("--p",(p*100).toFixed(1)+"%");if(d)d.textContent=on&&lab&&lab!=="…"?lab:fmtD(vDur(m.t))},er=>{const S=msgS(c.id);if(S.h[i]){S.h[i].sh=true;msgSave(c.id,S)}draw();toast("🎤 Ses oluşturulamadı"+(er&&er.detail?": "+er.detail:"")+" – metni gösterdim.")})});
    box.querySelectorAll("[data-retry]").forEach(b=>b.onclick=e=>{e.stopPropagation();reply(+b.dataset.retry)});
    box.querySelectorAll(".wa-cf").forEach(b=>b.onclick=e=>{e.stopPropagation();const i=+b.dataset.c;openC=openC===i?null:i;const st=box.scrollTop;draw();box.scrollTop=st});
    box.querySelectorAll("button[data-a]").forEach(b=>b.onclick=async e=>{e.stopPropagation();const S=msgS(c.id),m=S.h[+b.dataset.i];if(!m)return;if(b.dataset.a==="say"){speak(m.t,.95);return}const st=box.scrollTop;if(b.dataset.a==="sh"){m.sh=!m.sh;msgSave(c.id,S);draw();box.scrollTop=st;return}if(m.tr){delete m.tr;msgSave(c.id,S);draw();box.scrollTop=st;return}
      b.textContent="…";try{m.tr=(await gem(`Übersetze ins ${EXL()}. Antworte nur mit der Übersetzung:\n\n${m.t}`,{temp:.2})).trim();msgSave(c.id,S);draw();box.scrollTop=st}catch(e){toast(gemErr(e))}})};
  const inp=$("#mIn"),grow=()=>{inp.style.height="auto";inp.style.height=Math.min(120,inp.scrollHeight)+"px"};inp.addEventListener("input",grow);
  const send=async()=>{const v=inp.value.trim();if(!v||busy)return;s=msgS(c.id);const me={r:"me",t:v,ts:nowTs()};s.h.push(me);s.lastMe=me.ts;s.last=me.ts;s.pro=0;msgSave(c.id,s);inp.value="";grow();openA=null;draw();
    busy=true;await sleep(700+Math.random()*1100);if(MSG_CUR!==c.id){busy=false;return}$("#mSt").textContent="çevrimiçi";await sleep(400);reply(me.ts)};
  const reply=async ts=>{if(MSG_CUR!==c.id)return;busy=true;{const S=msgS(c.id),m=S.h.find(x=>x.r==="me"&&x.ts===ts);if(m&&m.fail){delete m.fail;msgSave(c.id,S)}}$("#mSt").textContent="yazıyor…";draw();
    let tries=0;try{const R=await msgAsk(c,"reply",p=>{if(tries++&&MSG_CUR===c.id)$s("#mSt").textContent="yazıyor… ("+p.n.split(" (")[0]+" deneniyor)"});const mm=R.s.h.find(x=>x.r==="me"&&x.ts===ts);if(mm){mm.c=R.corr;mm.ok=R.ok;delete mm.fail}
      logAns("aichat","msg|"+c.id,{tr:"Mesaj: "+c.name,en:"Chat: "+c.name},R.ok,mm?mm.t:"","",{tr:R.corr,en:R.corr});
      const base=R.s.h.length,t0=nowTs();msgPush(c,R,t0);R.s.last=t0;msgSave(c.id,R.s);
      for(let i=0;i<R.ms.length;i++){hideFrom=base+i;busy=true;if(MSG_CUR!==c.id)break;$("#mSt").textContent=i===R.vi?"ses kaydediyor… 🎤":"yazıyor…";draw();await sleep(i===R.vi?Math.min(5000,1200+vDur(R.ms[i])*300):Math.min(3200,500+R.ms[i].length*38))}}
    catch(e){const S=msgS(c.id),m=S.h.find(x=>x.r==="me"&&x.ts===ts);if(m){m.fail=gemErrD(e);msgSave(c.id,S)}}
    hideFrom=Infinity;busy=false;if(MSG_CUR===c.id){draw();stIdle()}};
  $("#mGo").onclick=send;inp.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!/Mobi|iPhone|Android/.test(navigator.userAgent)){e.preventDefault();send()}});
  const menu=$("#mMenuB");$("#mMenu").onclick=e=>{e.stopPropagation();menu.hidden=!menu.hidden};el.addEventListener("click",e=>{if(!menu.hidden&&!menu.contains(e.target)&&e.target.id!=="mMenu")menu.hidden=true});
  $("#mCo").onchange=e=>sv("msgCorr",e.target.checked);$("#mOth").onclick=()=>location.hash="msg";
  $("#mVox").onclick=()=>{menu.hidden=true;const sample={id:"x",t:c.id==="lena"?"Hey du… ich hab gerade an dich gedacht, haha. Ruf mich nachher an, ja? Ich vermiss dich.":"Na, alles klar bei dir? Lass uns am Wochenende mal grillen!",md:c.id==="lena"?"verliebt":"glücklich"};
    const dr=()=>{$("#mMemB").innerHTML=`<div class="wa-sheet"><div class="row between"><b>🎙 ${c.name}'nın sesi</b><button class="b sm" id="mMx">✕</button></div><p class="small mut">Bir ses seç, ▶ ile dinle. Sesler Gemini (ücretsiz) ile üretilir, yapay telefon sesi değildir.</p>${VOX[c.id].map(v=>`<div class="row between vox"><label><input type="radio" name="vx" value="${v.id}" ${vVoice(c)===v.id?"checked":""}> <b>${v.id}</b> <span class="small mut">${v.n}</span></label><button class="b sm" data-vt="${v.id}">▶ Dinle</button></div>`).join("")}<p class="small" id="vxSt"></p><label class="small"><input type="checkbox" id="vRb" ${gl("vrobot",false)?"checked":""}> Gerçekçi ses üretilemezse telefonun (robotik) sesini kullan</label></div>`;
      $("#mMx").onclick=()=>$("#mMemB").innerHTML="";$("#vRb").onchange=e=>gs("vrobot",e.target.checked);
      $("#mMemB").querySelectorAll('input[name="vx"]').forEach(r=>r.onchange=()=>{gs("vox_"+c.id,r.value);$("#vxSt").textContent="✓ Seçildi: "+r.value});
      $("#mMemB").querySelectorAll("[data-vt]").forEach(bt=>bt.onclick=()=>{const m=Object.assign({},sample,{ts:"demo",vx:bt.dataset.vt});
        vPlay(c,m,(p,on,lab)=>{bt.textContent=on?(lab==="…"?"⏳":"❚❚ Durdur"):"▶ Dinle"},er=>{$s("#vxSt").textContent="⚠ "+((er&&er.detail)||"ses üretilemedi")});
})};dr()};
  $("#mMem").onclick=()=>{menu.hidden=true;const S=msgS(c.id);$("#mMemB").innerHTML=`<div class="wa-sheet"><div class="row between"><b>🧠 ${c.name} şunları hatırlıyor</b><button class="b sm" id="mMx">✕</button></div>${S.mem.length?`<ul class="small">${S.mem.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><button class="b sm" id="mFg">Hepsini unut</button>`:`<p class="small mut">Henüz bir şey yok. Kendinden bahset, hatırlayacak.</p>`}</div>`;$("#mMx").onclick=()=>$("#mMemB").innerHTML="";const f=$("#mFg");if(f)f.onclick=()=>{const S2=msgS(c.id);S2.mem=[];msgSave(c.id,S2);$("#mMemB").innerHTML=""}};
  let armed=0;$("#mRs").onclick=()=>{if(!armed){armed=1;$("#mRs").textContent="🗑 Emin misin? Tekrar bas";return}const all=ld("msgs",{});delete all[c.id];sv("msgs",all);route()};
  $("#mAv").onclick=()=>{const S=msgS(c.id),o=document.createElement("div");o.className="wa-prof";o.innerHTML=`<div class="wa-pc"><img src="${c.pic}" alt="${c.name}"><div class="wa-pi"><b>${c.name}</b><span>${c.bio}</span><span class="small">${MOODS[S.mood]||""} · ${S.h.length} mesaj</span></div></div>`;o.onclick=()=>o.remove();document.body.appendChild(o)};
  stIdle();draw()};

/* --- her ekranda asistan (✨) --- */
let ASST_OPEN=false,ASST_BUSY=false;
function fab(){let f=$("#fab");if(!hasAI()||!gl("chosen",0)){if(f)f.remove();return}
  if(!f){f=document.createElement("button");f.id="fab";f.setAttribute("aria-label","AI asistan");f.onclick=asstOpen;document.body.appendChild(f)}
  const un=msgUnread()+(ld("auditNew",0)?1:0);f.innerHTML=`<span aria-hidden="true">✨</span>${un?`<i>${un}</i>`:""}`;f.hidden=curView==="msg"||ASST_OPEN}
const asstFmt=s=>esc(s).replace(/\[\[(#[\w\/-]+)\|([^\]]{1,50})\]\]/g,(m,h,l)=>`<a class="b sm alink" href="${h}">${l}</a>`).replace(/\*\*([^*]{1,80})\*\*/g,"<b>$1</b>");
function asstOpen(){ASST_OPEN=true;let o=$("#asst");if(!o){o=document.createElement("div");o.id="asst";document.body.appendChild(o)}
  o.innerHTML=`<div class="sheet" role="dialog" aria-label="AI asistan"><div class="row between"><b>✨ Koç asistanın</b><button class="b sm" id="asX" aria-label="kapat">✕</button></div>
   <div class="row" style="gap:6px;margin:8px 0">${MSGC.map(c=>{const u=msgS(c.id).unread;return `<a class="b sm" href="#msg/${c.id}"><img class="mini" src="${c.pic}" alt=""> ${c.name}${u?` <span class="dot">${u}</span>`:""}</a>`}).join("")}<a class="b sm" href="#coach">📋 Koç raporu${ld("auditNew",0)?' <span class="dot">1</span>':""}</a><a class="b sm" href="#ai">🤖 Diğer</a></div>
   <div id="asC" class="aschat"></div>
   <div class="row" style="gap:6px;margin:8px 0 0">${["Bu ekranı açıkla","Bugün ne çalışayım?","Son hatalarımı açıkla","Bana 3 soru sor"].map(q=>`<button class="chipq">${q}</button>`).join("")}</div>
   <div class="row" style="flex-wrap:nowrap;align-items:flex-end;margin-top:8px"><textarea id="asIn" rows="1" placeholder="Bir şey sor ya da Almanca yaz…"></textarea><button class="b pri" id="asGo" aria-label="gönder">➤</button></div></div>`;
  o.onclick=e=>{if(e.target===o)asstClose()};$("#asX").onclick=asstClose;o.querySelectorAll(".sheet > .row a").forEach(a=>a.addEventListener("click",asstClose));
  o.querySelectorAll(".chipq").forEach(b=>b.onclick=()=>{$("#asIn").value=b.textContent;asstSend()});
  $("#asGo").onclick=asstSend;$("#asIn").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();asstSend()}});asstDraw();fab()}
function asstClose(){ASST_OPEN=false;const o=$("#asst");if(o)o.remove();fab()}
function asstDraw(){const c=$("#asC");if(!c)return;const H=ld("asst",[]);
  c.innerHTML=(H.length?H.map(m=>m.r==="me"?`<div class="bub me">${esc(m.t)}</div>`:`<div class="bub ai">${asstFmt(m.t)}</div>`).join(""):`<div class="bub ai">Merhaba! Ben koçun. Hangi ekranda olursan ol bana sorabilirsin: bir sorunun cevabını, bir kuralı, bugün ne çalışman gerektiğini… Senin hatalarını ve ilerlemeni görüyorum. 💪</div>`)+(ASST_BUSY?`<div class="bub ai typing"><i></i><i></i><i></i></div>`:"");
  c.scrollTop=c.scrollHeight;c.querySelectorAll("a.alink").forEach(a=>a.addEventListener("click",asstClose))}
async function asstSend(){const inp=$("#asIn");if(!inp)return;const q=inp.value.trim();if(!q||ASST_BUSY)return;const H=ld("asst",[]);H.push({r:"me",t:q});inp.value="";ASST_BUSY=true;sv("asst",H);asstDraw();
  const scr=(($("#view")||{}).innerText||"").replace(/\n{2,}/g,"\n").slice(0,2000);
  const p=`Du bist "Koç", der persönliche Deutsch-Lerncoach in der App "Dil Koçu" (Vorbereitung auf Goethe/telc ${aiLvl()}). Antworte auf ${EXL()} (deutsche Beispiele auf Deutsch), warm, konkret und kurz (höchstens 130 Wörter, keine Überschriften; Aufzählungen nur mit "• ").
Du siehst die Lerndaten und den aktuellen Bildschirm der App. Wenn es hilft, verlinke App-Bereiche mit [[#ziel|kurzer Text]], z. B. [[#train/perf|Perfekt üben]]. Ziele: #today #train #train/<Thema> #exam #analysis #vocab #story #cloze #match #read #listen #dict #pron #write #speak #guide #plan #msg/lena #msg/max #coach #ai. Themen: ${Object.keys(gens()).join(", ")}.
Wenn die Person Deutsch schreibt, korrigiere wichtige Fehler kurz. Wenn sie nach einer Aufgabe auf dem Bildschirm fragt, erkläre die Regel und die Lösung.
LERNDATEN:
${aiStats()}
${lastAuditTxt()}
AKTUELLER BILDSCHIRM (${curView}):
${scr}
VERLAUF:
${H.slice(-12).map(m=>(m.r==="me"?"Person: ":"Koç: ")+m.t).join("\n")}`;
  try{H.push({r:"ai",t:(await gem(p,{temp:.6})).trim()})}catch(e){H.push({r:"ai",t:"⚠ "+gemErrD(e)})}
  ASST_BUSY=false;sv("asst",H.slice(-40));asstDraw()}

/* --- 3 günde bir koç denetimi: rapor + hedefli alıştırma + yeni hikâye + yeni kelime --- */
const AUD_DAYS=3;let AUD_BUSY=false;
const auditDue=()=>hasAI()&&online()&&gl("chosen",0)&&nowTs()-ld("auditLast",0)>=AUD_DAYS*864e5&&nowTs()-ld("auditTry",0)>2*36e5;
function addAiWords(){const have=new Set(P.V.map(v=>v.w.toLowerCase()));ld("aiWords",[]).forEach(x=>{if(x&&x.w&&!have.has(x.w.toLowerCase())){have.add(x.w.toLowerCase());P.V.push(x)}})}
const coachLeft=()=>{const a=lastAudit();return a?a.items.filter((x,i)=>!a.ans[i]).length:0};
async function auditRun(manual){if(AUD_BUSY)return false;AUD_BUSY=true;sv("auditTry",nowTs());if(curView==="coach")route();
  try{const lvl=aiLvl(),L=EXL(),keys=Object.keys(gens());
    const r1=await gem(`Du bist erfahrene/r Goethe/telc-Deutschlehrer/in und prüfst alle 3 Tage den Lernstand einer Person (Ziel ${lvl}, Erklärungssprache ${L}).
LERNDATEN:
${aiStats()}
Häufigste Fehler nach Regel: ${topRules()}
${lastAuditTxt()}
Erstelle:
1) "summary": 2–3 Sätze Gesamturteil auf ${L} (ehrlich, motivierend, konkret, mit Zahlen).
2) "strengths": 2–3 Stärken; "weaknesses": 2–4 Schwächen mit kurzer Begründung (auf ${L}).
3) "plan": genau 3 Einträge (Tag 1, Tag 2, Tag 3), je ein konkreter Satz auf ${L}.
4) "focus": 1–3 Themen-Schlüssel NUR aus dieser Liste: ${keys.join(", ")}.
5) "exercises": 12 neue Übungsaufgaben genau zu den Schwächen und Fehlern (wenn wenig Daten: typische ${lvl}-Prüfungsthemen). Gemischt: Multiple Choice mit genau 3 "options" ODER Lücke mit ___ ohne options. "answer" = Text der richtigen Option bzw. das fehlende Wort; "explain" kurz auf ${L}. Jede Antwort muss eindeutig sein.
6) "tip": ein konkreter Prüfungstipp auf ${L}.
Antworte NUR mit JSON: {"summary":"","strengths":[],"weaknesses":[],"plan":[],"focus":[],"exercises":[{"q":"","options":[],"answer":"","explain":""}],"tip":""}`,{json:true,temp:.5,timeout:60000});
    if(!r1||!Array.isArray(r1.exercises))throw{code:"empty"};
    const seen=ld("aiLib",[]).map(s=>s.title).concat((window.STORIES_DE||[]).map(s=>s.t)).slice(0,60).join("; ");
    let r2={};try{r2=await gem(`Erstelle neue Lerninhalte für eine Deutsch-Prüfungsvorbereitung (Niveau ${lvl}), Erklärungssprache ${L}. Schwächen der Person: ${(r1.weaknesses||[]).join("; ")}.
A) "stories": 2 neue kurze Geschichten (je etwa 170 Wörter, Alltag in Deutschland, mit Dialog, verschiedene Themen, nutze Grammatik aus den Schwächen; nicht diese Titel: ${seen}). Je "words": 6 Paare [deutsches Wort mit Artikel, Bedeutung auf ${L}] und "questions": 4 Verständnisfragen auf Deutsch mit genau 3 "options" und "answer" = Index (0–2).
B) "words": 10 neue nützliche Prüfungswörter (B1/B2), die NICHT in dieser Liste stehen: ${P.V.map(v=>v.w).join(", ")}. Felder: "a" (der/die/das, bei Verben und Adjektiven "–"), "w" (Wort, Verben im Infinitiv), "p" (Plural ohne Artikel oder ""), "lv" ("B1" oder "B2"), "tr" (Türkisch), "en" (Englisch), "ex" (natürlicher deutscher Beispielsatz), "ex_tr", "ex_en" (Übersetzungen), "perf" (bei Verben Perfekt mit "hat/ist", sonst ""), "em" (ein passendes Emoji).
Antworte NUR mit JSON: {"stories":[{"title":"","text":"","words":[["",""]],"questions":[{"q":"","options":["","",""],"answer":0}]}],"words":[{"a":"","w":"","p":"","lv":"B1","tr":"","en":"","ex":"","ex_tr":"","ex_en":"","perf":"","em":""}]}`,{json:true,temp:.9,timeout:60000})}catch(e){if(e&&e.code==="key")throw e}
    const items=r1.exercises.filter(x=>x&&x.q&&x.answer!=null).slice(0,14).map(x=>({q:String(x.q),options:Array.isArray(x.options)&&x.options.length>=2?x.options.map(String):null,answer:String(x.answer),explain:String(x.explain||"")}));
    const stories=(Array.isArray(r2.stories)?r2.stories:[]).filter(s=>s&&s.text).map((s,i)=>({id:nowTs()+i,lv:lvl,title:String(s.title||"Geschichte"),text:String(s.text),words:Array.isArray(s.words)?s.words:[],questions:(s.questions||[]).filter(q=>Array.isArray(q.options)&&q.options.length>=2),ans:{},coach:1}));
    const have=new Set(P.V.map(v=>v.w.toLowerCase()));const words=(Array.isArray(r2.words)?r2.words:[]).filter(w=>w&&w.w&&w.tr&&!have.has(String(w.w).toLowerCase())).slice(0,12).map(w=>({a:["der","die","das"].includes(w.a)?w.a:"–",w:String(w.w),p:String(w.p||""),lv:w.lv==="B2"?"B2":"B1",ph:"",em:String(w.em||""),perf:String(w.perf||""),m:{tr:String(w.tr),en:String(w.en||w.tr)},ex:w.ex?{de:String(w.ex),tr:String(w.ex_tr||""),en:String(w.ex_en||"")}:null,my:"ai"}));
    if(stories.length)sv("aiLib",stories.concat(ld("aiLib",[])).slice(0,60));
    if(words.length){sv("aiWords",ld("aiWords",[]).concat(words).slice(-300));addAiWords()}
    const A={id:nowTs(),d:today(),summary:String(r1.summary||""),strengths:(r1.strengths||[]).map(String),weaknesses:(r1.weaknesses||[]).map(String),plan:(r1.plan||[]).map(String).slice(0,3),focus:(r1.focus||[]).filter(k=>keys.includes(k)).slice(0,3),tip:String(r1.tip||""),items,ans:{},stories:stories.map(s=>({id:s.id,title:s.title})),words:words.map(w=>w.w)};
    sv("audits",[A].concat(ld("audits",[])).slice(0,10));sv("auditNew",1);sv("auditLast",nowTs());
    const dk="day_"+today(),D=ld(dk,null);if(D&&D.v===2&&!D.tasks.some(x=>x.type==="coach")&&items.length>=6){D.tasks.splice(Math.min(2,D.tasks.length),0,{type:"coach",n:Math.min(8,items.length),id:today()+"|c"+A.id,date:today()});sv(dk,D)}
    notify("📋 Koçun 3 günlük raporu hazır",A.summary||"Yeni alıştırmalar, hikâyeler ve kelimeler eklendi.","#coach");AUD_BUSY=false;fab();if(curView==="coach"||curView==="home"||curView==="today")route();return true}
  catch(e){AUD_BUSY=false;if(manual)toast(gemErr(e));if(curView==="coach")route();return false}}
VIEWS.coach=el=>{if(!hasAI()){location.hash="settings";return}const AU=ld("audits",[]),A=AU[0];sv("auditNew",0);fab();
  const nx=ld("auditLast",0)?new Date(ld("auditLast",0)+AUD_DAYS*864e5).toLocaleDateString("tr",{day:"numeric",month:"long"}):"";
  el.innerHTML=`<div class="card hero"><div class="row between"><div><div class="small" style="opacity:.85">Her ${AUD_DAYS} günde bir otomatik</div><h2 style="margin:4px 0 0;color:#fff">📋 Koç raporu</h2></div><button class="b" id="cRun" ${AUD_BUSY?"disabled":""}>${AUD_BUSY?"Hazırlanıyor…":"🔄 Şimdi denetle"}</button></div>
    <p style="margin:12px 0 0">${A?esc(A.summary):"Henüz rapor yok. Koç senin hatalarını ve ilerlemeni inceleyip sana özel alıştırma, hikâye ve kelime hazırlar."}</p>${nx?`<p class="small" style="margin:8px 0 0;opacity:.85">Sonraki otomatik denetim: ${nx}</p>`:""}</div>
    ${A?`<div class="grid g2" style="margin-top:14px"><div class="card"><h3 style="margin-top:0">💪 Güçlü yanların</h3><ul>${A.strengths.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><h3>🎯 Geliştirmen gerekenler</h3><ul>${A.weaknesses.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>${A.focus.length?`<div class="row">${A.focus.map(k=>`<a class="b sm" href="#train/${k}">${esc(topicName(k))} çalış</a>`).join("")}</div>`:""}</div>
      <div class="card"><h3 style="margin-top:0">🗓 Önümüzdeki 3 gün</h3><ol>${A.plan.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>${A.tip?`<p class="small"><b>💡 Sınav ipucu:</b> ${esc(A.tip)}</p>`:""}
       ${A.stories.length?`<h3>📖 Yeni hikâyeler</h3><div class="row">${A.stories.map(s=>`<button class="b sm" data-st="${s.id}">${esc(s.title)}</button>`).join("")}</div>`:""}
       ${A.words.length?`<h3>🆕 Kelime listene eklenenler</h3><p class="small" dir="ltr">${A.words.map(esc).join(" · ")}</p><a class="b sm" href="#vocab">Kelime kartlarında çalış</a>`:""}</div></div>
     <div class="card" id="cEx" style="margin-top:14px"></div>`:""}
    ${AU.length>1?`<div class="card" style="margin-top:14px"><h3 style="margin-top:0">Önceki raporlar</h3>${AU.slice(1).map(a=>`<div class="qa"><b>${a.d}</b> <span class="small mut">${a.items.filter((x,i)=>a.ans[i]&&a.ans[i].ok).length}/${a.items.length} doğru</span><div class="small">${esc(a.summary)}</div></div>`).join("")}</div>`:""}`;
  $("#cRun").onclick=async()=>{$("#cRun").disabled=true;$("#cRun").textContent="Hazırlanıyor…";await auditRun(true)};
  el.querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>{sv("aiTab","story");sv("aiStoryCur",+b.dataset.st);location.hash="ai"});
  if(!A)return;
  const drawEx=()=>{const b=$("#cEx");if(!b)return;const ok=A.items.filter((x,i)=>A.ans[i]&&A.ans[i].ok).length;
    b.innerHTML=`<div class="row between"><h3 style="margin:0">✍️ Sana özel alıştırmalar</h3><span class="pill">${ok}/${A.items.length}</span></div>`+A.items.map((it,i)=>{const a=A.ans[i];
      return `<div class="qa"><p class="q" style="font-size:17px" dir="ltr">${i+1}. ${esc(it.q)}</p>${it.options?`<div class="opts long" dir="ltr">${it.options.map((o,j)=>`<button class="opt ${a?(o===it.answer?"ok":a.g===o?"no":""):""}" data-i="${i}" data-j="${j}" ${a?"disabled":""}>${esc(o)}</button>`).join("")}</div>`:`<div class="row"><input type="text" id="cA${i}" ${a?"disabled":""} value="${a?esc(a.g):""}" style="flex:1 1 200px" autocapitalize="off" dir="ltr"><button class="b" data-c="${i}" ${a?"disabled":""}>${t("check")}</button></div>`}
      ${a?`<div class="fb ${a.ok?"ok":"no"}"><b>${a.ok?"✓":t("rightAns")+": "+esc(it.answer)}</b><small>${esc(it.explain)}</small></div>`:""}</div>`}).join("");
    const done=(i,g,ok)=>{const AU2=ld("audits",[]);A.ans[i]={g,ok};if(AU2[0]&&AU2[0].id===A.id){AU2[0]=A;sv("audits",AU2)}logAns("coach","coach|"+A.id+"|"+i,{tr:"Koç seti",en:"Coach set"},ok,g,A.items[i].answer,{tr:A.items[i].explain,en:A.items[i].explain});drawEx()};
    b.querySelectorAll(".opt").forEach(x=>x.onclick=()=>{const i=+x.dataset.i,it=A.items[i],g=it.options[+x.dataset.j];done(i,g,g===it.answer)});
    b.querySelectorAll("button[data-c]").forEach(x=>x.onclick=()=>{const i=+x.dataset.c,g=$("#cA"+i).value;if(!g.trim())return;done(i,g,String(A.items[i].answer).split(/\s*\/\s*/).some(a=>norm(a)===norm(g)))})};
  drawEx()};
function aiBoot(){addAiWords();
  setTimeout(()=>{if(auditDue())auditRun(false);else msgTick()},3500);
  setInterval(()=>{if(auditDue())auditRun(false);else msgTick()},6e5);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)setTimeout(msgTick,1500)});}

/* ===== başlat ===== */
reloadLang();aiBoot();shell();route();
window.__DK={build,gens:()=>gens(),P:()=>P,autoCheck};
})();
