(()=>{
const routes={"WAT0007": "led-panel-round-24w-6500k.html", "WAT0009": "led-panel-square-6w-6500k.html", "WAT0006": "led-panel-round-18w-3000k.html", "WAT0004": "led-panel-round-12w-3000k.html", "WAT0012": "led-panel-square-12w-3000k.html", "WAT0001": "led-panel-round-6w-6500k.html", "WAT0015": "led-panel-square-24w-6500k.html", "WAT0014": "led-panel-square-18w-3000k.html", "WAT0013": "led-panel-square-18w-6500k.html", "WAT0016": "led-panel-square-24w-3000k.html", "WAT0002": "led-panel-round-6w-3000k.html", "WAT0005": "led-panel-round-18w-6500k.html", "WAT0008": "led-panel-round-24w-3000k.html", "WAT0011": "led-panel-square-12w-6500k.html", "WAT0010": "led-panel-square-6w-3000k.html", "WAT0003": "led-panel-round-12w-6500k.html"},codes={"WAT0007": "018138", "WAT0009": "018136", "WAT0006": "018139", "WAT0004": "018141", "WAT0012": "018133", "WAT0001": "018144", "WAT0015": "018130", "WAT0014": "018131", "WAT0013": "018132", "WAT0016": "018129", "WAT0002": "018143", "WAT0005": "018140", "WAT0008": "018137", "WAT0011": "018134", "WAT0010": "018135", "WAT0003": "018142"};const form=document.querySelector('.find'),icon=form.querySelector('svg').outerHTML;
form.outerHTML='<button class="find launch" aria-haspopup="dialog">Search lights '+icon+'</button>';
const launch=document.querySelector('.launch'),box=document.createElement('dialog');
box.id='quick';box.setAttribute('aria-label','Search WATTS products');
box.innerHTML='<div class="qtop"><label>'+icon+'<input autofocus type="text" inputmode="search" placeholder="Search lights…" aria-label="Search products"></label><button aria-label="Close search" style="font-size:26px">&times;</button></div><div id="qstatus" role="status"></div><div id="qlist"></div>';
document.body.append(box);
const input=box.querySelector('input'),list=box.querySelector('#qlist'),status=box.querySelector('#qstatus');
function draw(){
 const words=input.value.trim().toLowerCase().replace(/(\d+)\s*(?:watts?|w)\b/g,'$1w').replace(/(\d+)\s+k\b/g,'$1k').replace(/lights/g,'light').replace(/warm white/g,'warm').split(/\s+/);
 const found=Object.values(catalogue).filter(p=>words.every(w=>[codes[p.id],p.name,p.spec,p.id,'LED panel watts ceiling light',p.t===1?'white':'cool'].join(' ').toLowerCase().split(' ').some(v=>v.startsWith(w))));
 status.textContent=found.length?'PRODUCTS  ·  '+found.length:'No matches. Try round, square or 12W.';
 list.innerHTML=found.map(p=>'<a data-code="'+p.id+'" href="'+routes[p.id]+'"><span class="mini"><i class="s'+p.s+' t'+p.t+'"></i></span><span>'+ (p.s?'Square':'Round')+' LED panel · '+watts[p.j]+'W<em>'+(p.t===1?'Warm white · 3000K':'Daylight · 6500K')+'</em></span><b>'+(valid(prices[p.id])?money(prices[p.id])+(['WAT0001','WAT0013'].includes(p.id)?'<em>Demo price</em>':''):'Get quote')+'</b></a>').join('');
 list.scrollTop=0
}
launch.onclick=()=>{closeNav();draw();box.showModal();input.focus()};
box.querySelector('button').onclick=()=>box.close();
box.onclick=e=>{if(e.target===box)box.close()};
input.oninput=draw;
box.onkeydown=e=>{
 const links=[...list.children],i=links.indexOf(document.activeElement);
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();(links[i+(e.key==='ArrowDown'?1:-1)]||input).focus()}
 if(e.key==='Enter'&&e.target===input){e.preventDefault();if(links.length===1)links[0].click();else if(links.length)location.href='products.html?q='+encodeURIComponent(links.map(x=>x.dataset.code).join(','))}
};
})();
