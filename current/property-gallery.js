/* Native thumbnail scrolling selects the photo closest to the center. */
(function(){
window.mountPropertyGallery=function(root,photos,name){
 photos=photos||[];root.className='property-gallery';root.setAttribute('aria-label',name+'の写真ギャラリー');
 if(!photos.length){var empty=document.createElement('div');empty.className='ph gallery-empty';root.appendChild(empty);return;}
 var active=0,main=document.createElement('div'),large=document.createElement('img'),prev=document.createElement('button'),next=document.createElement('button'),counter=document.createElement('div'),strip=document.createElement('div'),rail=document.createElement('div');
 rail.className='gallery-rail';
 main.className='gallery-main';large.className='gallery-large';large.decoding='async';main.appendChild(large);var note=document.createElement('span');note.className='gallery-note';note.hidden=true;main.appendChild(note);
 function arrow(button,label,text,step){button.type='button';button.className='gallery-arrow '+(step<0?'gallery-prev':'gallery-next');button.setAttribute('aria-label',label);button.textContent=text;button.hidden=photos.length<2;button.addEventListener('click',function(){show(active+step)});rail.appendChild(button)}
 arrow(prev,'前の写真','‹',-1);arrow(next,'次の写真','›',1);counter.className='gallery-pagination';counter.setAttribute('role','group');counter.setAttribute('aria-label','写真の表示位置');main.appendChild(counter);
 var dots=photos.slice(0,5).map(function(photo,index){var dot=document.createElement('button');dot.type='button';dot.className='gallery-dot';dot.setAttribute('aria-label',(index+1)+'枚目の写真を表示');dot.addEventListener('click',function(){show(dot.photoIndex)});counter.appendChild(dot);return dot});
 strip.className='gallery-thumbs';strip.setAttribute('aria-label','写真を選択');root.appendChild(main);rail.appendChild(strip);root.appendChild(rail);
 var thumbs=[],frame=0;
 photos.forEach(function(photo,index){var b=document.createElement('button'),im=document.createElement('img');b.type='button';b.className='gallery-thumb';b.setAttribute('aria-label',(index+1)+'枚目：'+(photo.alt||name));im.alt='';im.src=photo.image;im.loading='lazy';im.decoding='async';b.appendChild(im);b.addEventListener('click',function(){show(index)});strip.appendChild(b);thumbs.push(b)});
 function paint(index){
  active=index;var photo=photos[active];large.src=photo.image;main.classList.toggle('is-contain',photo.fit==='contain');main.style.setProperty('--photo',photo.fit==='contain'?'url("'+photo.image+'")':'none');large.alt=photo.alt||name+'の写真';note.textContent=photo.note||(photo.label?'写真は'+photo.label+'です':'');note.hidden=!(photo.note||photo.label);var dotStart=Math.max(0,Math.min(active-2,photos.length-dots.length));dots.forEach(function(dot,i){dot.photoIndex=dotStart+i;dot.setAttribute('aria-label',(dot.photoIndex+1)+'枚目の写真を表示');dot.setAttribute('aria-current',dot.photoIndex===active?'true':'false')});
  thumbs.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===active))});
 }
 function centerOffset(index){var box=strip.getBoundingClientRect(),thumb=thumbs[index].getBoundingClientRect();return strip.scrollLeft+thumb.left-box.left+thumb.width/2-strip.clientWidth/2;}
 function show(index,instant){
  index=(index+photos.length)%photos.length;
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  strip.scrollTo({left:centerOffset(index),behavior:instant||reduced?'auto':'smooth'});
  if(instant)paint(index);
 }
 function sync(){
  frame=0;var middle=strip.getBoundingClientRect().left+strip.clientWidth/2,best=0,distance=Infinity;
  thumbs.forEach(function(b,i){var box=b.getBoundingClientRect(),d=Math.abs(box.left+box.width/2-middle);if(d<distance){distance=d;best=i}});
  if(best!==active)paint(best);
 }
 strip.addEventListener('scroll',function(){if(!frame)frame=requestAnimationFrame(sync)},{passive:true});
 strip.addEventListener('scrollend',sync);
 // Recenter the selected image when the gallery width changes.
 if(window.ResizeObserver){var observer=new ResizeObserver(function(){show(active,true)});observer.observe(strip)}
 else window.addEventListener('resize',function(){show(active,true)});
 root.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(active+(e.key==='ArrowLeft'?-1:1))}});
 var touch=null;main.addEventListener('touchstart',function(e){touch=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
 main.addEventListener('touchend',function(e){if(!touch||!e.changedTouches.length)return;var dx=e.changedTouches[0].clientX-touch.x,dy=e.changedTouches[0].clientY-touch.y;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))show(active+(dx<0?1:-1));touch=null},{passive:true});
 paint(0);requestAnimationFrame(function(){show(0,true)});
};
})();
