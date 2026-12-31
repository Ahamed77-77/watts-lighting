(()=>{
const form=document.querySelector('.find'),icon=form.querySelector('svg').outerHTML;
form.outerHTML='<button class="find launch" aria-haspopup="dialog">Search lights '+icon+'</button>';
const launch=document.querySelector('.launch'),box=document.createElement('dialog');
box.id='quick';box.setAttribute('aria-label','Search WATTS products');
box.innerHTML='<div class="qtop"><label>'+icon+'<input autofocus type="text" inputmode="search" placeholder="Search lights, e.g. 18W" aria-label="Search products"></label><button aria-label="Close search" style="font-size:26px">&times;</button></div><div id="qstatus" role="status"></div><div id="qlist"></div>';
document.body.append(box);
const input=box.querySelector('input'),list=box.querySelector('#qlist'),status=box.querySelector('#qstatus');
function draw(){
 const words=input.value.trim().toLowerCase().replace(/(\d)\s+w/g,'$1w').replace(/lights/g,'light').replace(/warm white/g,'warm').split(/\s+/);
 const found=Object.values(catalogue).filter(p=>words.every(w=>[p.name,p.spec,p.id,'LED panel watts',p.t===1?'white':'cool'].join(' ').toLowerCase().split(' ').some(v=>v.startsWith(w))));
 status.textContent=found.length?'PRODUCTS  ·  '+found.length:'No matches. Try round, square or 12W.';
 list.innerHTML=found.map(p=>'<a href="products.html?q='+p.id+'"><span class="mini"><i class="s'+p.s+' t'+p.t+'"></i></span><span>'+ (p.s?'Square':'Round')+' LED panel · '+watts[p.j]+'W<em>'+(p.t===1?'Warm white · 3000K':'Daylight · 6500K')+'</em></span><b>'+(valid(prices[p.id])?money(prices[p.id]):'Get quote')+'</b></a>').join('');
 list.scrollTop=0
}
launch.onclick=()=>{closeNav();draw();box.showModal();input.focus()};
box.querySelector('button').onclick=()=>box.close();
box.onclick=e=>{if(e.target===box)box.close()};
input.oninput=draw;
box.onkeydown=e=>{
 const links=[...list.children],i=links.indexOf(document.activeElement);
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();(links[i+(e.key==='ArrowDown'?1:-1)]||input).focus()}
 if(e.key==='Enter'&&e.target===input){e.preventDefault();if(links.length===1)links[0].click();else if(links.length)location.href='products.html?q='+encodeURIComponent(links.map(x=>x.href.split('q=')[1]).join(','))}
};
})();
