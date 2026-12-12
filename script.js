const root=document.documentElement;
const langButton=document.querySelector('.lang-toggle');
const preferred=localStorage.getItem('fangfei-lang');
function setLanguage(lang){const isChinese=lang==='zh';root.dataset.lang=isChinese?'zh':'en';root.lang=isChinese?'zh-CN':'en';langButton.setAttribute('aria-pressed',String(isChinese));langButton.setAttribute('aria-label',isChinese?'Switch to English':'切换为中文');localStorage.setItem('fangfei-lang',root.dataset.lang)}
setLanguage(preferred==='zh'?'zh':'en');
langButton.addEventListener('click',()=>setLanguage(root.dataset.lang==='en'?'zh':'en'));
const revealItems=document.querySelectorAll('.reveal');
const observer=new IntersectionObserver((entries)=>{entries.forEach((entry)=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}})},{threshold:.12,rootMargin:'0px 0px -30px'});
revealItems.forEach((item)=>observer.observe(item));
document.getElementById('year').textContent=new Date().getFullYear();
