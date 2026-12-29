const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
function closeNavigation(){
 nav?.classList.remove('open');
 menu?.setAttribute('aria-expanded','false');
 document.querySelectorAll('.nav details[open]').forEach(d=>d.removeAttribute('open'));
}
menu?.addEventListener('click',()=>{
 if(nav.classList.contains('open'))closeNavigation();
 else {nav.classList.add('open');menu.setAttribute('aria-expanded','true');}
});
document.addEventListener('click',event=>{
 if(event.target.closest('.nav a')){closeNavigation();return;}
 document.querySelectorAll('.nav details[open]').forEach(d=>{if(!d.contains(event.target))d.removeAttribute('open')});
 if(nav?.classList.contains('open')&&!nav.contains(event.target)&&!menu.contains(event.target))closeNavigation();
});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'){
  const open=nav?.classList.contains('open')||document.querySelector('.nav details[open]');
  closeNavigation();if(open&&menu&&getComputedStyle(menu).display!=='none')menu.focus();
 }
});
