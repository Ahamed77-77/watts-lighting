function swap5(btn){
 const src=btn.querySelector('img');
 document.querySelectorAll('.photo4 img,#zoom4 img').forEach(img=>{img.src=src.src;img.alt=src.alt});
 document.querySelectorAll('.thumb5 button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
 document.querySelector('.photo4 span').textContent=src.alt==='Panel'?'＋ Zoom':'＋ Zoom';
}
function like5(toggle){
 const key='fav-'+location.pathname;
 try{if(toggle){if(localStorage.getItem(key))localStorage.removeItem(key);else localStorage.setItem(key,'1')}
 const on=!!localStorage.getItem(key);$('like5').textContent=on?'♥ Saved on this device':'♡ Save product';$('like5').setAttribute('aria-pressed',on)}
 catch{$('like5').textContent='Saving unavailable'}
}
like5(false);
async function share5(b){try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else{await navigator.clipboard.writeText(location.href);b.textContent='Link copied'}}catch(e){if(e.name!=='AbortError')prompt('Copy product link',location.href)}}
function buy5(id){if(ids().length){addItem(id,q4);return}bag[id]=q4;save();wattsShop('add_to_cart',{[id]:q4});checkout()}
