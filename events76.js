// Local data layer only. Connect a consent-managed GTM container separately.
window.dataLayer=window.dataLayer||[];
function wattsEvent(event,fields={}){
 dataLayer.push({ecommerce:null});
 dataLayer.push({event,...fields});
}
function wattsShop(event,quantities){
 const items=Object.entries(quantities).filter(([id,q])=>q>0&&catalogue[id]).map(([item_id,quantity])=>({
 item_id,quantity,item_name:catalogue[item_id].name,item_variant:catalogue[item_id].spec,item_brand:'WATTS',price:prices[item_id]
 }));
 if(items.length)wattsEvent(event,{ecommerce:{currency:'LKR',items,value:items.reduce((v,i)=>v+i.price*i.quantity,0)}});
}
document.addEventListener('DOMContentLoaded',()=>{
 const id=document.querySelector('#buy4')?.getAttribute('onclick')?.match(/WAT\d{4}/)?.[0];
 if(id)wattsShop('view_item',{[id]:1});
});
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');
 if(!a)return;
 if(a.protocol==='tel:')wattsEvent('phone_click');
 if(a.hostname==='wa.me'&&a.pathname.length>1)wattsEvent(a.id==='send'?'whatsapp_checkout':'whatsapp_click');
 if(a.hostname.endsWith('google.com')&&a.pathname.startsWith('/maps'))wattsEvent('showroom_directions',{showroom:/Nawala/i.test(a.href)?'Nawala':'Sangaraja'});
},true);
