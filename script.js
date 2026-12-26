const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Loader
const loader=document.getElementById('loader');
if(loader){ if(reduced) loader.remove(); else setTimeout(()=>loader.remove(),1450); }
// Filters
document.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>{
 document.querySelectorAll('.chip').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false')});
 c.classList.add('active');c.setAttribute('aria-pressed','true');
 const f=c.dataset.filter;
 document.querySelectorAll('.card').forEach(card=>card.classList.toggle('hide',f!=='all'&&card.dataset.cat!==f));
}));
// Reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// Hero parallax
const bg=document.getElementById('heroBg');
if(bg&&!reduced){
 let ticking=false;
 addEventListener('scroll',()=>{ if(!ticking){ ticking=true; requestAnimationFrame(()=>{
   const y=Math.min(scrollY,innerHeight); bg.style.transform=`translateY(${y*.22}px) scale(1.02)`; ticking=false;
 });}},{passive:true});
}
// Enquiry form (demo: opens pre-filled email)
const form=document.getElementById('enquiry');
if(form) form.addEventListener('submit',e=>{
 e.preventDefault();
 const d=new FormData(form), note=document.getElementById('formNote');
 if(!d.get('name')||!d.get('email')||!d.get('business')){ note.textContent='Please add your name, email and business so we can reply properly.'; return; }
 const subject=encodeURIComponent('Signature website enquiry — '+d.get('business'));
 const body=encodeURIComponent(`Hi AIRO Studio,\n\nName: ${d.get('name')}\nEmail: ${d.get('email')}\nBusiness: ${d.get('business')}\nNeed: ${d.get('service')}\n\nDetails:\n${d.get('details')||''}\n`);
 note.textContent='Opening your email app, pre-filled — just press send. We reply within 24 hours.';
 location.href=`mailto:officialstudio.airo@gmail.com?subject=${subject}&body=${body}`;
});
// MYRA chat (rule-based demo)
const fab=document.getElementById('chatFab'), chat=document.getElementById('chat'),
      body=document.getElementById('chatBody'), input=document.getElementById('chatInput');
const answers={
 services:"We build signature websites, 24×7 AI customer support like me, and AI UGC ads for growing brands. Scroll to Selected Work to see 6 live sites ✦",
 pricing:"We work demo-first: you see a real concept for your business, customise it with us, and only then discuss fees transparently. No blind quotes.",
 demo:"Yes — that's our model. Tell us about your business in the form below and we'll prepare a demo concept before any payment discussion.",
 human:"Of course. Email officialstudio.airo@gmail.com or message @airo.studiooo on Instagram — a human replies within 24 hours.",
 website:"Our websites are artwork, not templates: real photography, scroll storytelling, booking/pre-order flows and AI support. OBRAR Madrid and Vision Dental are great examples above.",
 ai:"I can answer hours, locations, services and booking questions for your customers 24×7, with human escalation when it matters.",
 ugc:"AI UGC ads are our other pillar — scroll-stopping creative for fashion, beauty, lifestyle and food brands.",
 hello:"Hello ✦ I'm MYRA, AIRO Studio's assistant. Ask me about services, pricing or the free demo concept.",
 fallback:"I can help with services, pricing, the demo concept, websites, AI support or AI UGC ads. For anything else, tap Talk to human."
};
function addMsg(text,who){ const m=document.createElement('div'); m.className='msg '+who; m.textContent=text; body.appendChild(m); body.scrollTop=body.scrollHeight; }
function reply(q){
 const t=q.toLowerCase();
 const key=/price|pricing|cost|fee/.test(t)?'pricing':/demo|free/.test(t)?'demo':/human|person|call|email|contact/.test(t)?'human':/ugc|ad/.test(t)?'ugc':/ai|support|chat|assistant/.test(t)?'ai':/website|site|web/.test(t)?'website':/service|offer|do you/.test(t)?'services':/^(hi|hello|hey)\b/.test(t)?'hello':'fallback';
 setTimeout(()=>addMsg(answers[key],'bot'),reduced?0:350);
}
let greeted=false;
function toggleChat(open){
 chat.hidden=!open; fab.setAttribute('aria-expanded',String(open));
 if(open&&!greeted){ greeted=true; addMsg(answers.hello,'bot'); }
 if(open) input.focus();
}
fab.addEventListener('click',()=>toggleChat(chat.hidden));
document.getElementById('chatClose').addEventListener('click',()=>toggleChat(false));
document.querySelectorAll('.chat-quick button').forEach(b=>b.addEventListener('click',()=>{ addMsg(b.textContent,'user'); reply(b.dataset.q); }));
document.getElementById('chatForm').addEventListener('submit',e=>{
 e.preventDefault(); const v=input.value.trim(); if(!v)return;
 addMsg(v,'user'); input.value=''; reply(v);
});
addEventListener('keydown',e=>{ if(e.key==='Escape'&&!chat.hidden) toggleChat(false); });
