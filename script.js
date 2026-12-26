document.querySelectorAll('.chip').forEach(c=>c.addEventListener('click',()=>{
 document.querySelectorAll('.chip').forEach(x=>{x.classList.remove('active');x.setAttribute('aria-pressed','false')});
 c.classList.add('active');c.setAttribute('aria-pressed','true');
 const f=c.dataset.filter;
 document.querySelectorAll('.card').forEach(card=>card.classList.toggle('hide',f!=='all'&&card.dataset.cat!==f));
}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));