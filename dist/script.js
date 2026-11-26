const body=document.body;
document.querySelector('.menu-toggle')?.addEventListener('click',()=>body.classList.toggle('menu-open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>body.classList.remove('menu-open')));
const nav=document.querySelector('.nav-wrap');
const onScroll=()=>nav?.classList.toggle('scrolled',scrollY>18);onScroll();addEventListener('scroll',onScroll,{passive:true});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.querySelectorAll('.faq-question').forEach(btn=>btn.addEventListener('click',()=>btn.parentElement.classList.toggle('open')));
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
