const imgs=["images/living.webp", "images/bedroom.webp", "images/kitchen.webp", "images/office.webp"];
const $=id=>document.getElementById(id), names=['Living room','Bedroom','Kitchen','Office'],panel=$('panel'),bag={};
let mode=1,shape=0,w=2;

// Measured centre points and fixture bounds in each 627 x 627 room.
const fixtures = [
  [[206,42,92,37],[484,86,74,28],[320,129,58,20]],
  [[201,50,86,34],[486,89,76,29],[309,135,60,21]],
  [[190,53,80,30],[489,87,72,26],[324,120,56,19]],
  [[206,48,82,31],[491,84,69,25],[337,113,61,21]]
];
let currentRoom=0, lastScene='';
function drawLights(){
  const square=Number($('formShape').value)===1;
  const key=currentRoom+'-'+square;
  if(key===lastScene)return;
  lastScene=key;
  const pc=n=>n/627*100+'%';
  const panels=square?fixtures[currentRoom].map(([x,y,width,height])=>
    `<i class="fixture" style="left:${pc(x)};top:${pc(y)};width:${pc(width)};height:${pc(height)}"></i>`
  ).join(''):'';
  const view=`<div class="roomPlane"><img src="${imgs[currentRoom]}" alt="">${panels}</div>`;
  for(const id of ['dayScene','goldScene','scene']) $(id).innerHTML=view;
  $('scene').setAttribute('aria-label',names[currentRoom]+' with '+(square?'square':'round')+' ceiling lights');
}
function room(i){
  currentRoom=i;
  $('place').value=i;
  drawLights();
  mark('rooms',i);
}

function mark(id,i){[...$(id).children].forEach((b,k)=>b.setAttribute('aria-pressed',k===i))}
$('rooms').innerHTML=names.map((n,i)=>'<button onclick="room('+i+')"><img alt="" src="'+imgs[i]+'">'+n+'</button>').join('');

function light(i){$('scene').setAttribute('data-off',String(i===0));mode=i;mark('modes',i);if(i){preferred=i;plan();choices.forEach(c=>c.t=i);renderRange()}$('scene').style.filter=['brightness(.31) saturate(.35) hue-rotate(170deg)','none','saturate(.42) brightness(1.28) url(#cool)'][i]}
Array.from($('modes').children).forEach((b,i)=>b.onclick=()=>light(i));

function openPane(title,html){panel.innerHTML='<div class="row"><h2>'+title+'</h2><button aria-label="Close" onclick="panel.close()">×</button></div>'+html;if(!panel.open)panel.showModal();panel.scrollTop=0;panel.querySelector('h2').tabIndex=-1;panel.querySelector('h2').focus()}

function show(page){if(page==='guide')openPane('Lighting guide','<p>Warm light gives timber and fabrics a golden tone. Daylight gives a cooler, clearer appearance. Compare both in the same room.</p><p>These simulated scenes illustrate separate fixed-colour lights. Screen colours and actual brightness may differ.</p><button class="cta" onclick="panel.close()">Try the lights</button>');else openPane('Explore rooms',names.map((n,i)=>'<button onclick="room('+i+');panel.close()">'+n+'</button>').join('')+'<hr><button onclick="product()">Ceiling lights</button><button onclick="show(\'guide\')">Lighting guide</button>')}


// Shared navigation for desktop and mobile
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
$('roomLinks').innerHTML = names.map((name,i) =>
  '<a href="#home" onclick="room('+i+')">'+name+'</a>').join('');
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
function historyPanel(){
  openPane('Our story', '<p>St. Anthony’s began in Sri Lanka in 1942. Over the decades, the group expanded from hardware into building materials, tools and products for the home.</p><p>Today, WATTS brings LED lighting to the group’s range, with ceiling lights for homes, offices and shops.</p><button class="cta" onclick="panel.close();location.hash=\'range\'">Explore ceiling lights</button>');
}

const choices=[{w:2,t:1},{w:2,t:1}], watts=[6,12,18,24];
const catalogue={};
for(let s=0;s<2;s++)for(let j=0;j<4;j++)for(let t=1;t<=2;t++){
  const id=sku(s,j,t);
  catalogue[id]={id,s,j,t,name:(s?'Square':'Round')+' LED ceiling light',spec:watts[j]+'W · '+(t===1?'Warm light 3000K':'Daylight 6500K')};
}
function sku(s,j,t){return 'WAT'+String(skuNumber(s,j,t)).padStart(4,'0')}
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
function jump(s){$('card'+s).scrollIntoView({block:'center'});$('card'+s).focus({preventScroll:true})}
function product(){jump(shape)}
function pick(s,key,value){
  choices[s][key]=value;
  $('formShape').value=s;
  preferred=choices[s].t;
  setWatts(choices[s].w);
  renderRange();
  $('opt'+s+key+value).focus({preventScroll:true});
}
function renderRange(){
  $('tone').textContent='HOMEMART sale prices in LKR. Confirm availability, final price and delivery charges on WhatsApp.';
  $('cards').innerHTML=choices.map(({w,t},s)=>{
    const id=sku(s,w,t),item=catalogue[id];
    function options(key,list){
      return list.map((text,i)=>{
        const value=i+(key==='t'?1:0);
        return `<button id="opt${s}${key}${value}" aria-pressed="${choices[s][key]===value}" onclick="pick(${s},'${key}',${value})">${text}</button>`
      }).join('')
    }
    return `<article id="card${s}" tabindex="-1">
    <div class="stage"><div class="sample ${s?'square':''} ${t===2?'cool':''}"></div></div>
    <div class="spec"><h3>${item.name}</h3>
    <div class="line"><span>${id}</span><b>${valid(prices[id])?money(prices[id]):'Check price & stock'}</b></div>
    <h4>Power</h4><div class="powers">${options('w',watts.map(n=>n+'W'))}</div>
    <h4>Light colour</h4><div class="tones">${options('t',['Warm · 3000K','Day · 6500K'])}</div>
    <button class="primary" onclick="addItem('${id}')">${valid(prices[id])?'Add to cart':'Add for quote'}</button>
    </div></article>`
  }).join('');
}
function addItem(id,qty=1){bag[id]=Math.min(999,(bag[id]||0)+qty);save();cartView()}
function adjust(id,d){
  const n=bag[id]+d;
  if(n>0)bag[id]=Math.min(n,999);else delete bag[id];
  save();cartView();
}
function items(edit){
  return ids().map(id=>{
    const x=catalogue[id];
    return `<div class="item"><div class="sample ${x.s?'square':''} ${x.t===2?'cool':''}"></div>
    <div><b>${x.name}</b><div class="hint">${x.spec} · ${id}</div>
    ${edit?`<div class="step"><button aria-label="Decrease ${id}" ${bag[id]===1?'disabled':''} onclick="adjust('${id}',-1)">−</button>${bag[id]}<button aria-label="Increase ${id}" ${bag[id]>=999?'disabled':''} onclick="adjust('${id}',1)">+</button><button class="link" onclick="adjust('${id}',-999)">Remove</button></div>`:'Qty '+bag[id]}
    ${valid(prices[id])?' · '+money(prices[id]*bag[id]):''}</div></div>`
  }).join('')
}
function subtotal(){return ids().every(id=>valid(prices[id]))?ids().reduce((a,id)=>a+bag[id]*prices[id],0):null}
function cartView(){
  if(!ids().length)return openPane('Your cart','<p>Your cart is empty.</p><button class="primary" onclick="panel.close();location.hash=\'#range\'">Browse ceiling lights</button>');
  openPane('Your cart',items(true)+`<div class="line total">Subtotal <b>${subtotal()===null?'Quote required':money(subtotal())}</b></div>
  <button class="primary" onclick="checkout()">Checkout</button><button class="link full" onclick="panel.close()">Continue shopping</button>`)
}
const stores=['Home delivery','Nawala · 456 Nawala Road, Rajagiriya','Sangaraja · 516 Sri Sangaraja Mawatha, Colombo 12'];
let customer={name:'',phone:'',method:'0',address:'',note:''};
function checkout(){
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
    ...ids().map(id=>`${bag[id]} × ${catalogue[id].name} · ${catalogue[id].spec} · ${id}${valid(prices[id])?' @ '+money(prices[id]):' · Please quote'}`),'',
    'Name: '+c.name.trim(),'Mobile: '+c.phone.trim(),
    delivery?'Deliver to: '+c.address.trim():'Pickup: '+stores[c.method],
    ...(c.note.trim()?['Note: '+c.note.trim()]:[]),'',
    'Items: '+(sub===null?'Please quote':money(sub)),
    delivery?'Delivery: '+(valid(fee)?money(fee):'Please confirm fee'):'Pickup: Free',
    ...(valid(sub)&&valid(fee)?['Estimated total: '+money(sub+fee)]:[]),
    'Please confirm stock, final total and timing.'].join('\n')
}
function review(){
  const text=message();
  openPane('Review request',`<div class="hint">WhatsApp to HOMEMART · 076 288 8886</div>
    <pre>${esc(text)}</pre>
    <div class="hint">Your details will be passed to WhatsApp when you continue. Tap Send there. Your order is pending until the team confirms it. No payment is taken here.</div>
    <a class="primary wa" id="send" target="_blank" rel="noopener noreferrer" href="https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}">Continue to WhatsApp</a>
    <button class="link" onclick="checkout()">Edit details</button>
    <button class="link" onclick="cartView()">Edit cart</button>
    <button class="link" id="copy">Copy message</button><div role="status" class="hint" id="status"></div>
    <button class="link full" hidden id="done">I sent the request · Clear cart</button>`);
  $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(text);$('status').textContent='Copied. Paste into WhatsApp.'}catch{$('status').textContent='Select the message above and copy it manually.'}};
  $('send').onclick=()=>{$('done').hidden=false;$('status').textContent='If WhatsApp did not open, copy the message and send it to 076 288 8886.'};
  $('done').onclick=()=>{ids().forEach(id=>delete bag[id]);save();customer={name:'',phone:'',address:'',method:'0',note:''};openPane('Cart cleared','<p>Check WhatsApp for the team’s reply. This website cannot verify delivery of your message.</p><button class="primary" onclick="panel.close()">Done</button>')};
}
panel.addEventListener('close',()=>panel.replaceChildren());

let preferred=1, quantity=1;
function slide(value){
  $('viewer').style.setProperty('--cut',value+'%');
  $('slider').setAttribute('aria-valuetext',value+'% warm light');
}
function chooseTone(t){
  preferred=t;
  plan();
  $('tone'+t).focus({preventScroll:true});
}
// Relative visual exposure only. The three example fixtures stay fixed.
function setWatts(index){
  $('power').value=index;
  plan();
}
function previewWatts(index){
  const exposure=[0.56,0.79,1,1.21][index];
  for(const id of ['scene','dayScene','goldScene']){
    $(id).style.setProperty('--exposure',exposure);
  }
  mark('powerBar',index);
  $('lumens').textContent='≈ '+(watts[index]*100).toLocaleString('en-LK')+' lm';
}
function plan(delta=0){
  drawLights();
  quantity=Math.max(1,Math.min(99,quantity+delta));
  $('units').textContent=quantity;
  const s=+$('formShape').value,j=+$('power').value;
  previewWatts(j);
  const ids=[sku(s,j,1),sku(s,j,2)];
  const totals=ids.map(id=>prices[id]*quantity);
  $('estimates').innerHTML=ids.map((id,i)=>`
    <button id="tone${i+1}" onclick="chooseTone(${i+1})" aria-pressed="${preferred===i+1}">
    ${i?'Daylight':'Warm light'}<b>${valid(totals[i])?money(totals[i]):'Get quote'}</b></button>`).join('');
  const diff=totals[1]-totals[0];
  $('difference').textContent=!Number.isFinite(diff)?'Unlisted option · ask for price and stock.':diff===0?'Both colours cost the same before delivery.':money(Math.abs(diff))+' less with '+(diff>0?'warm light':'daylight')+' before delivery.';
  const id=ids[preferred-1];
  $('buyPlan').textContent=valid(prices[id])?'Add '+quantity+' to cart · '+money(prices[id]*quantity):'Add '+quantity+' for quote';
  $('buyPlan').onclick=()=>{choices[s]={w:j,t:preferred};renderRange();addItem(id,quantity)};
}
save();room(0);light(1);
