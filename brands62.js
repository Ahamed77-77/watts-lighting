(()=>{
const section=document.querySelector('.brands5'),box=section.querySelector('div'),logos=[...box.children],mobile=matchMedia('(max-width:800px)'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
let timer, controls, observer;
function setup(){
 clearInterval(timer);observer?.disconnect();controls?.remove();box.replaceChildren(...logos);section.classList.remove('ready');
 if(!mobile.matches)return;
 section.classList.add('ready');
 const track=document.createElement('div');track.className='track';
 // Eight columns of three, ordered across each row.
 for(let c=0;c<8;c++)for(let r=0;r<3;r++)track.append(logos[c+r*8]);
 box.append(track);
 let paused=reduce.matches,visible=false,busy=false;
 controls=document.createElement('div');controls.className='controls';section.append(controls);
 function button(label,path,action){
 const b=document.createElement('button');b.type='button';b.onclick=action;controls.append(b);
 b.draw=(name,d)=>{b.setAttribute('aria-label',name);b.innerHTML='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="'+d+'"/></svg>'};
 b.draw(label,path);return b}
 function move(dir){
 if(busy)return;
 busy=true;
 const rotate=()=>{for(let n=0;n<3;n++)dir>0?track.append(track.firstElementChild):track.prepend(track.lastElementChild)};
 if(dir<0)rotate();
 const frames=[{transform:'translateX(0)'},{transform:'translateX(-33.333333%)'}];
 track.animate(dir>0?frames:frames.reverse(),{duration:reduce.matches?0:550,easing:'ease-in-out'}).onfinish=()=>{if(dir>0&&track.isConnected)rotate();busy=false};
 }
 function sync(){
 clearInterval(timer);
 if(visible&&!paused)timer=setInterval(()=>move(1),3200);
 toggle.draw(paused?'Play logos':'Pause logos',paused?'M6 4L15 10L6 16Z':'M7 4V16M13 4V16')
 }
 function manual(dir){move(dir);sync()}
 button('Previous logos','M13 4L7 10L13 16',()=>manual(-1));
 const toggle=button('Pause logos','',()=>{paused=!paused;sync()});
 button('Next logos','M7 4L13 10L7 16',()=>manual(1));
 let start;
 box.ontouchstart=e=>{start=e.touches[0].clientX};
 box.ontouchend=e=>{const delta=start-e.changedTouches[0].clientX;if(Math.abs(delta)>35)manual(Math.sign(delta))};
 observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});observer.observe(box);sync();
}
mobile.addEventListener('change',setup);reduce.addEventListener('change',setup);setup()
})();
