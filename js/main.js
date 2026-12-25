// Apni details yahan badlein
const EMAIL='hello@example.com', WHATSAPP='910000000000';
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');
addEventListener('load',()=>$('#loader').classList.add('done'));
const menu=$('#menu'), nav=$('header nav');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded',false)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('seen');io.unobserve(e.target);
 const c=e.target.dataset.count;if(c&&!still){let t0;const step=t=>{t0??=t;const p=Math.min((t-t0)/1400,1);e.target.textContent=Math.round(c*p);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}}),{threshold:.1});
$$('.reveal,[data-count]').forEach(el=>io.observe(el));
if(!still&&matchMedia('(hover:hover)').matches)$$('.tilt').forEach(el=>{
 el.onmousemove=e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(800px) rotateY(${x*9}deg) rotateX(${-y*9}deg)`};
 el.onmouseleave=()=>el.style.transform=''});
addEventListener('scroll',()=>{$('#top').classList.toggle('show',scrollY>600);let cur='';$$('main section').forEach(s=>{if(s.getBoundingClientRect().top<150)cur=s.id});$$('header nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+cur))},{passive:true});
const box=$('#box');$$('[data-zoom]').forEach(i=>{i.tabIndex=0;i.onclick=()=>{box.querySelector('img').src=i.src;box.querySelector('img').alt=i.alt;box.showModal()};i.onkeydown=e=>{if(e.key==='Enter')i.click()}});
box.onclick=e=>{if(e.target.tagName!=='IMG')box.close()};
const form=$('#form');
$$('.more').forEach(b=>b.onclick=()=>{form.service.value=b.dataset.service;$('#contact').scrollIntoView()});
function check(f){const v=f.value.trim();let m='';
 if(!v)m='Please fill in this field.';else if(f.name==='email'&&!/^\S+@\S+\.\S+$/.test(v))m='Enter a valid email address.';else if(f.name==='phone'&&!/^[6-9]\d{9}$/.test(v))m='Enter a 10-digit mobile number.';else if(f.minLength>0&&v.length<f.minLength)m=`Enter at least ${f.minLength} characters.`;
 f.parentElement.classList.toggle('bad',!!m);f.parentElement.querySelector('small').textContent=m;return !m}
const fields=[...form.querySelectorAll('input,select,textarea')];
fields.forEach(f=>f.onblur=()=>check(f));
form.onsubmit=e=>{e.preventDefault();const bad=fields.filter(f=>!check(f));if(bad.length){bad[0].focus();return}
 const text=fields.map(f=>`${f.name}: ${f.value.trim()}`).join('\n');
 if(e.submitter?.value==='wa')window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,'_blank','noopener');
 else location.href=`mailto:${EMAIL}?subject=Consultation request&body=${encodeURIComponent(text)}`;
 $('#status').textContent='Your message is ready. Please press send in the app that opens.'};
$('#year').textContent=new Date().getFullYear();
