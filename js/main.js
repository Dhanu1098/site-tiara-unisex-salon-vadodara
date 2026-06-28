// Custom JS
const nav=document.getElementById('nav');
window.addEventListener('scroll',()=>{if(window.scrollY>60)nav.classList.add('scrolled');else nav.classList.remove('scrolled')});
const obs=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:0.1,rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
const counters=document.querySelectorAll('[data-target]');
const cObs=new IntersectionObserver((entries)=>{entries.forEach(en=>{if(en.isIntersecting){const el=en.target;if(el.dataset.done)return;el.dataset.done='1';const t=parseInt(el.dataset.target);let c=0;const inc=t/40;const tm=setInterval(()=>{c+=inc;if(c>=t){c=t;clearInterval(tm)}el.textContent=Math.floor(c)+'+'},30)}})},{threshold:0.5});
counters.forEach(c=>cObs.observe(c));
const tg=document.getElementById('navToggle');const lk=document.querySelector('.nav-links');
if(tg){tg.addEventListener('click',()=>{if(lk.style.display==='flex'){lk.style.display='none'}else{lk.style.display='flex';lk.style.flexDirection='column';lk.style.position='absolute';lk.style.top='100%';lk.style.left='0';lk.style.right='0';lk.style.background='rgba(255,255,255,.98)';lk.style.padding='1rem';lk.style.boxShadow='0 8px 20px rgba(0,0,0,.1)'}})}
document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'})}})});
document.querySelectorAll('.gallery-item').forEach(item=>{item.addEventListener('click',()=>{const img=item.querySelector('img');if(!img)return;const o=document.createElement('div');o.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.9);z-index:9999;display:flex;align-items:center;justify-content:center;cursor:zoom-out;padding:2rem';const f=document.createElement('img');f.src=img.src;f.style.cssText='max-width:90%;max-height:90%;border-radius:10px';o.appendChild(f);o.addEventListener('click',()=>o.remove());document.body.appendChild(o)})});
