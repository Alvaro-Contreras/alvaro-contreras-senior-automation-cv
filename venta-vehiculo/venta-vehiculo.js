'use strict';
const photos = Array.from(document.querySelectorAll('[data-photo]'));
const dialog = document.querySelector('#lightbox');
const large = document.querySelector('#large-photo');
let index = 0, trigger = null, startX = null;
function showPhoto(i) {
  index = (i + photos.length) % photos.length;
  const original = photos[index].querySelector('img');
  large.src = photos[index].href;
  large.alt = original.alt;
  document.querySelector('#photo-counter').textContent = `${index + 1} / ${photos.length}`;
  document.querySelector('#photo-caption').textContent = original.alt;
}
if (typeof dialog.showModal === 'function') {
  photos.forEach((anchor,i)=>anchor.addEventListener('click', e=>{
    if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); trigger = anchor; showPhoto(i); dialog.showModal();
    document.querySelector('#close-photo').focus();
  }));
  document.querySelector('#close-photo').addEventListener('click',()=>dialog.close());
  document.querySelector('#prev-photo').addEventListener('click',()=>showPhoto(index-1));
  document.querySelector('#next-photo').addEventListener('click',()=>showPhoto(index+1));
  dialog.addEventListener('keydown', e=>{
    if(e.key==='ArrowLeft'){e.preventDefault();showPhoto(index-1)}
    if(e.key==='ArrowRight'){e.preventDefault();showPhoto(index+1)}
  });
  dialog.addEventListener('click', e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
  dialog.addEventListener('close',()=>{if(trigger)trigger.focus();large.removeAttribute('src');startX=null;});
  large.addEventListener('touchstart',e=>{startX=e.changedTouches[0].screenX},{passive:true});
  large.addEventListener('touchend',e=>{if(startX===null)return;const dx=e.changedTouches[0].screenX-startX;if(Math.abs(dx)>55)showPhoto(index+(dx<0?1:-1));startX=null;},{passive:true});
}
const share = document.querySelector('#share');
const status = document.querySelector('#share-status');
let toastTimeout;
function notify(msg){status.textContent=msg;status.hidden=false;clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>{status.hidden=true;},4500);}
share.addEventListener('click',async()=>{
  const url=document.querySelector('link[rel="canonical"]').href;
  const data={title:'Ford Focus SE 2.0 Automático 2013',text:'$35.900.000 COP negociables · Bogotá D.C.',url};
  try{if(navigator.share){await navigator.share(data);return;}}catch(e){if(e.name==='AbortError')return;}
  try{if(!navigator.clipboard)throw new Error('clipboard unavailable');await navigator.clipboard.writeText(url);notify('Enlace copiado.');}
  catch(e){window.prompt('Copia el enlace del anuncio:',url);}
});
