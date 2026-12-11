const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('.navigation');
menuButton?.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));navigation.toggleAttribute('data-open',!open);menuButton.textContent=open?'Menu':'Close';});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&navigation?.hasAttribute('data-open')){navigation.removeAttribute('data-open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='Menu';menuButton.focus();}});
const photos=[...document.querySelectorAll('.photo button')];
const dialog=document.querySelector('.gallery-dialog');
if(dialog&&photos.length){
 let current=0,lastFocus=null;
 const img=dialog.querySelector('img');
 const caption=dialog.querySelector('[data-caption]');
 const counter=dialog.querySelector('[data-counter]');
 const show=index=>{current=(index+photos.length)%photos.length;const selected=photos[current];img.src=selected.dataset.full;img.alt=selected.querySelector('img').alt;caption.textContent=selected.dataset.caption;counter.textContent=`${current+1} / ${photos.length}`;};
 photos.forEach((button,index)=>button.addEventListener('click',()=>{lastFocus=button;show(index);dialog.showModal();}));
 dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
 dialog.querySelector('[data-next]').addEventListener('click',()=>show(current+1));
 dialog.querySelector('[data-previous]').addEventListener('click',()=>show(current-1));
 dialog.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();show(current+1);}if(event.key==='ArrowLeft'){event.preventDefault();show(current-1);}});
 dialog.addEventListener('close',()=>{img.removeAttribute('src');lastFocus?.focus();});
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
}
