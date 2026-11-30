document.documentElement.classList.add('js');
const header=document.querySelector('.site-header');
const page=document.body.dataset.page;
const cafeName='Sinom Coffee & Space';
document.querySelectorAll('.brand').forEach(brand=>{brand.setAttribute('aria-label',`${cafeName}, beranda`);const name=brand.querySelector('span:last-child');if(name)name.textContent=cafeName});
const textWalker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(textWalker.nextNode())textWalker.currentNode.nodeValue=textWalker.currentNode.nodeValue.replaceAll('CoffeeZ',cafeName);
document.querySelectorAll('[alt],[title]').forEach(element=>['alt','title'].forEach(attribute=>{if(element.hasAttribute(attribute))element.setAttribute(attribute,element.getAttribute(attribute).replaceAll('CoffeeZ',cafeName))}));
document.title=document.title.replace(/CoffeeZ/g,cafeName);
document.querySelectorAll('meta').forEach(meta=>{if(meta.content?.includes('CoffeeZ'))meta.content=meta.content.replaceAll('CoffeeZ',cafeName)});
document.querySelector(`[data-nav="${page}"]`)?.setAttribute('aria-current','page');
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.site-nav');
if(nav&&!nav.querySelector('[data-nav="gallery"]')){const galleryLink=document.createElement('a');galleryLink.href='galeri.html';galleryLink.dataset.nav='gallery';galleryLink.textContent='Galeri';nav.insertBefore(galleryLink,nav.querySelector('.button'))}
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('is-open',!open);document.body.style.overflow=open?'':'hidden';if(!open)nav.querySelector('a')?.focus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('is-open')){toggle.click();toggle.focus()}});
let previous=window.scrollY;window.addEventListener('scroll',()=>{const current=window.scrollY;header?.classList.toggle('is-scrolled',current>8);if(current>100&&current>previous)header?.classList.add('is-hidden');else header?.classList.remove('is-hidden');previous=current},{passive:true});
