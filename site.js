const menuButton=document.querySelector('.menu-toggle');
const navigation=document.querySelector('.navigation');
menuButton?.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!open));navigation.toggleAttribute('data-open',!open);menuButton.textContent=open?'Menu':'Close';});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&navigation?.hasAttribute('data-open')){navigation.removeAttribute('data-open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='Menu';menuButton.focus();}});
const dialog=document.querySelector('.gallery-dialog');
if(dialog && typeof dialog.showModal==='function'){
 let photos=[],current=0,lastFocus=null;
 const img=dialog.querySelector('img');
 const caption=dialog.querySelector('[data-caption]');
 const counter=dialog.querySelector('[data-counter]');
 const show=index=>{
  current=(index+photos.length)%photos.length;
  const selected=photos[current];
  img.src=selected.dataset.full||selected.href;
  img.alt=selected.querySelector('img').alt;
  caption.textContent=selected.dataset.caption;
  counter.textContent=`${current+1} / ${photos.length}`;
 };
 document.querySelectorAll('.photo-grid,.watercolor-grid').forEach(grid=>{
  const items=[...grid.querySelectorAll('button[data-full],a[data-caption]')];
  items.forEach((item,index)=>item.addEventListener('click',event=>{
   if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   event.preventDefault();
   photos=items;
   lastFocus=item;
   show(index);
   dialog.showModal();
  }));
 });
 dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
 dialog.querySelector('[data-next]').addEventListener('click',()=>show(current+1));
 dialog.querySelector('[data-previous]').addEventListener('click',()=>show(current-1));
 dialog.addEventListener('keydown',event=>{if(event.key==='ArrowRight'){event.preventDefault();show(current+1);}if(event.key==='ArrowLeft'){event.preventDefault();show(current-1);}});
 dialog.addEventListener('close',()=>{img.removeAttribute('src');lastFocus?.focus();});
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
}
