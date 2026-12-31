const roundCodes = [[2,1], [4,3], [6,5], [8,7]];
const squareCodes = [[10,9], [12,11], [14,13], [16,15]];
function skuNumber(shapeIndex, wattIndex, lightMode) {
  const codes = shapeIndex === 0 ? roundCodes : squareCodes;
  return codes[wattIndex][lightMode - 1];
}

// Enter approved LKR prices by SKU. Missing values trigger a quote request.
// HOMEMART brand page sale prices. Round 6W daylight and square 18W daylight use demo prices.
const prices = { WAT0001:1188, WAT0013:2280,
 WAT0002:1188, WAT0003:1818, WAT0004:1818, WAT0005:2280,
 WAT0006:2280, WAT0007:3036, WAT0008:2760, WAT0009:1188,
 WAT0010:1188, WAT0011:1818, WAT0012:1818, WAT0014:2280,
 WAT0015:3036, WAT0016:2760
};
const deliveryFee = null;
const whatsapp = '94762888886';
const $=id=>document.getElementById(id), names=['Living room','Bedroom','Kitchen','Office'],panel=$('panel'),bag={};
function openPane(title,html){panel.innerHTML='<div class="row"><h2>'+title+'</h2><button aria-label="Close" onclick="panel.close()">×</button></div>'+html;if(!panel.open)panel.showModal();panel.scrollTop=0;panel.querySelector('h2').tabIndex=-1;panel.querySelector('h2').focus()}
const nav = $('navigation');
const groups = [...nav.querySelectorAll('details')];
function closeNav() {
  groups.forEach(group => group.open = false);
  nav.classList.remove('open');
  $('menu').setAttribute('aria-expanded','false');
}
$('menu').onclick = () => {
  if (nav.classList.contains('open')) return closeNav();
  nav.classList.add('open');
  $('menu').setAttribute('aria-expanded','true');
};
groups.forEach(group => group.addEventListener('toggle', () => {
  if (group.open) groups.forEach(other => { if(other !== group) other.open = false });
}));
document.addEventListener('click', e => {
  if (!e.target.closest('#menu, summary')) closeNav();
});
document.addEventListener('keydown', e => {
  if(e.key !== 'Escape' || panel.open) return;
  const active = groups.find(group => group.open);
  if(nav.classList.contains('open')) $('menu').focus();
  else if(active) active.querySelector('summary').focus();
  closeNav();
});
const choices=[{w:2,t:1},{w:2,t:1}], watts=[6,12,18,24];
const paths4={"WAT0007": "led-panel-round-24w-6500k.html", "WAT0009": "led-panel-square-6w-6500k.html", "WAT0006": "led-panel-round-18w-3000k.html", "WAT0004": "led-panel-round-12w-3000k.html", "WAT0012": "led-panel-square-12w-3000k.html", "WAT0001": "led-panel-round-6w-6500k.html", "WAT0015": "led-panel-square-24w-6500k.html", "WAT0014": "led-panel-square-18w-3000k.html", "WAT0013": "led-panel-square-18w-6500k.html", "WAT0016": "led-panel-square-24w-3000k.html", "WAT0002": "led-panel-round-6w-3000k.html", "WAT0005": "led-panel-round-18w-6500k.html", "WAT0008": "led-panel-round-24w-3000k.html", "WAT0011": "led-panel-square-12w-6500k.html", "WAT0010": "led-panel-square-6w-3000k.html", "WAT0003": "led-panel-round-12w-6500k.html"};const codes4={"WAT0007": "018138", "WAT0009": "018136", "WAT0006": "018139", "WAT0004": "018141", "WAT0012": "018133", "WAT0001": "018144", "WAT0015": "018130", "WAT0014": "018131", "WAT0013": "018132", "WAT0016": "018129", "WAT0002": "018143", "WAT0005": "018140", "WAT0008": "018137", "WAT0011": "018134", "WAT0010": "018135", "WAT0003": "018142"};const catalogue={};
for(let s=0;s<2;s++)for(let j=0;j<4;j++)for(let t=1;t<=2;t++){
  const id=sku(s,j,t);
  catalogue[id]={id,s,j,t,name:(s?'Square':'Round')+' LED ceiling light',spec:watts[j]+'W · '+(t===1?'Warm light 3000K':'Daylight 6500K')};
}
function sku(s,j,t){return 'WAT'+String(skuNumber(s,j,t)).padStart(4,'0')}
const regularPrices={
 WAT0002:1980,WAT0003:3030,WAT0004:3030,WAT0005:3800,WAT0006:3800,
 WAT0007:5060,WAT0008:4600,WAT0009:1980,WAT0010:1980,WAT0011:3030,
 WAT0012:3030,WAT0014:3800,WAT0015:5060,WAT0016:4600
};
function deal(id,q=1){
 const now=prices[id],was=regularPrices[id];
 if(!valid(now)) return '<div class="wattsDeal">Ask for price and availability</div>';
 if(!(was>now)) return '<div class="wattsDeal">'+money(now)+' each</div>';
 return `<div class="wattsDeal"><div class="was">Regular price <del>${money(was)}</del> · per light</div>
 <div class="now"><strong>Offer price ${money(now)}</strong><em>${Math.round((was-now)*100/was)}% OFF</em></div>
 <div class="saving">You save ${money((was-now)*q)}${q>1?' on '+q+' lights':''}</div></div>`
}
function money(n){return 'Rs. '+n.toLocaleString('en-LK',{maximumFractionDigits:2})}
const valid=n=>Number.isFinite(n)&&n>=0;
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ids=()=>Object.keys(bag);
const storageKey='watts-order-v1';
try{
  for(const [id,n] of Object.entries(JSON.parse(localStorage.getItem(storageKey)||'{}')))
    if(Object.hasOwn(catalogue,id)&&Number.isInteger(n)&&n>0&&n<=999)bag[id]=n;
}catch{}
function save(){
  $('count').textContent=Object.values(bag).reduce((a,b)=>a+b,0);
  try{localStorage.setItem(storageKey,JSON.stringify(bag))}catch{}
}
function addItem(id,qty=1){const old=bag[id]||0;bag[id]=Math.min(999,old+qty);save();wattsShop('add_to_cart',{[id]:bag[id]-old});cartView()}
function adjust(id,d){
  const old=bag[id],n=old+d;
  if(n>0)bag[id]=Math.min(n,999);else delete bag[id];
  wattsShop(d>0?'add_to_cart':'remove_from_cart',{[id]:Math.abs((bag[id]||0)-old)});
  save();cartView();
}
function demo77(id){return ['WAT0001','WAT0013'].includes(id)}
function items(edit){
  return ids().map(id=>{
    const x=catalogue[id];
    return `<div class="item"><div class="sample ${x.s?'square':''} ${x.t===2?'cool':''}"></div>
    <div><b>${x.name}</b><div class="hint">${x.spec} · ${codes4[id]}${demo77(id)?' · Demo price, confirm stock':''}</div>
    ${edit?`<div class="step"><button aria-label="Decrease ${id}" ${bag[id]===1?'disabled':''} onclick="adjust('${id}',-1)">−</button>${bag[id]}<button aria-label="Increase ${id}" ${bag[id]>=999?'disabled':''} onclick="adjust('${id}',1)">+</button><button class="link" onclick="adjust('${id}',-999)">Remove</button></div>`:'Qty '+bag[id]}
    ${valid(prices[id])?' · '+money(prices[id]*bag[id]):''}</div></div>`
  }).join('')
}
function subtotal(){return ids().every(id=>valid(prices[id]))?ids().reduce((a,id)=>a+bag[id]*prices[id],0):null}
function cartView(){
  if(!ids().length)return openPane('Your cart','<p>Your cart is empty.</p><button class="primary" onclick="panel.close();location.href=\'products.html\'">Browse ceiling lights</button>');
  openPane('Your cart',items(true)+`<div class="line total">Subtotal <b>${subtotal()===null?'Quote required':money(subtotal())}</b></div>
  <button class="primary" onclick="checkout()">Checkout</button><button class="link full" onclick="panel.close()">Continue shopping</button>`)
}
const stores=['Home delivery','Nawala · 456 Nawala Road, Rajagiriya','Sangaraja · 516 Sri Sangaraja Mawatha, Colombo 12'];
let customer={name:'',phone:'',method:'0',address:'',note:''};
function checkout(editing=false){
  if(!editing)wattsShop('begin_checkout',bag);
  openPane('Checkout',`<form id="details">
    <label>Full name<input name="name" autocomplete="name" maxlength="65" required pattern=".*[^ ].*" value="${esc(customer.name)}"></label>
    <label>Mobile number<input type="tel" name="phone" autocomplete="tel" placeholder="07X XXX XXXX" maxlength="18" required value="${esc(customer.phone)}"></label>
    <fieldset><legend>Delivery or pickup</legend>${stores.map((x,i)=>`<label class="option"><input type="radio" name="method" value="${i}" ${+customer.method===i?'checked':''}>${i?'Pickup · ':''}${x}</label>`).join('')}</fieldset>
    <label id="addressRow">Delivery address, including city<textarea name="address" maxlength="180" autocomplete="street-address" rows="2">${esc(customer.address)}</textarea></label>
    <label>Order note (optional)<input name="note" maxlength="120" value="${esc(customer.note)}"></label>
    <div class="hint">You can review all details before sharing them with HOMEMART.</div>
    <button class="primary">Review request</button>
    <button type="button" class="link full" onclick="cartView()">Back to cart</button>
  </form>`);
  const f=$('details'),a=f.elements.address,m=f.elements.phone;
  function sync(){
    customer=Object.fromEntries(new FormData(f));
    const deliver=customer.method==='0';
    $('addressRow').hidden=!deliver;a.required=deliver;
    a.setCustomValidity(deliver&&!a.value.trim()?'Enter a delivery address and city.':'');
    m.setCustomValidity(/^(0|[+]?94)7[0-9]{8}$/.test(m.value.replace(/[ ()-]/g,''))?'':'Enter a Sri Lankan mobile number, such as 077 123 4567.');
  }
  f.oninput=sync;f.onchange=sync;sync();
  f.onsubmit=e=>{e.preventDefault();sync();if(f.reportValidity())review()}
}
function message(){
  const c=customer, delivery=c.method==='0',sub=subtotal(),fee=delivery?deliveryFee:0;
  return ['Hello HOMEMART, please confirm this WATTS order request.','',
    ...ids().map(id=>`${bag[id]} × ${catalogue[id].name} · ${catalogue[id].spec} · ${codes4[id]}${valid(prices[id])?(demo77(id)?' · Demo price, please quote instead of ':' @ ')+money(prices[id]):' · Please quote'}`),'',
    'Name: '+c.name.trim(),'Mobile: '+c.phone.trim(),
    delivery?'Deliver to: '+c.address.trim():'Pickup: '+stores[c.method],
    ...(c.note.trim()?['Note: '+c.note.trim()]:[]),'',
    (ids().some(demo77)?'Illustrative subtotal including demo prices: ':'Items: ')+(sub===null?'Please quote':money(sub)),
    delivery?'Delivery: '+(valid(fee)?money(fee):'Please confirm fee'):'Pickup: Free',
    ...(valid(sub)&&valid(fee)&&!ids().some(demo77)?['Estimated total: '+money(sub+fee)]:[]),
    'Please confirm stock, final total and timing.'].join('\n')
}
function review(){
  const text=message();
  openPane('Review request',`<div class="hint">WhatsApp to HOMEMART · 076 288 8886</div>
    <pre>${esc(text)}</pre>
    <div class="hint">Your details will be passed to WhatsApp when you continue. Tap Send there. Your order is pending until the team confirms it. No payment is taken here.</div>
    <a class="primary wa" id="send" target="_blank" rel="noopener noreferrer" href="https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}">Continue to WhatsApp</a>
    <button class="link" onclick="checkout(true)">Edit details</button>
    <button class="link" onclick="cartView()">Edit cart</button>
    <button class="link" id="copy">Copy message</button><div role="status" class="hint" id="status"></div>
    <button class="link full" hidden id="done">I sent the request · Clear cart</button>`);
  $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(text);$('status').textContent='Copied. Paste into WhatsApp.'}catch{$('status').textContent='Select the message above and copy it manually.'}};
  $('send').onclick=()=>{$('done').hidden=false;$('status').textContent='If WhatsApp did not open, copy the message and send it to 076 288 8886.'};
  $('done').onclick=()=>{ids().forEach(id=>delete bag[id]);save();customer={name:'',phone:'',address:'',method:'0',note:''};openPane('Cart cleared','<p>Check WhatsApp for the team’s reply. This website cannot verify delivery of your message.</p><button class="primary" onclick="panel.close()">Done</button>')};
}
panel.addEventListener('close',()=>panel.replaceChildren());
save();window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});