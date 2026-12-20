/* Страница «О нас»: любое фото открывается на весь экран, дальше листаются все фото страницы */
(function(){
var d=document,A=[].slice.call(d.querySelectorAll('.on-f')),calm=matchMedia('(prefers-reduced-motion:reduce)');if(!A.length)return;

/* Просмотр: v — место в бесконечной ленте, номер кадра — остаток от деления */
var L,tr,st,num,cap,lnk,S=[],v=0,F={},last,drag=null,ignore=false;
function mod(i){return(i%S.length+S.length)%S.length}
function build(){L=d.createElement('div');L.className='lb';L.hidden=true;L.setAttribute('role','dialog');L.setAttribute('aria-modal','true');L.setAttribute('aria-label','Фотографии клиники');
 L.innerHTML='<div class="lb-t"><p></p><button type="button" class="lb-x" aria-label="Закрыть"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div><div class="lb-s"><div class="lb-r"></div><button type="button" class="lb-a lb-p" aria-label="Предыдущее фото"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H4M9 7l-5 5 5 5"/></svg></button><button type="button" class="lb-a lb-q" aria-label="Следующее фото"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h17M15 7l5 5-5 5"/></svg></button></div><div class="lb-c"><p aria-live="polite"></p><a></a></div>';
 d.body.appendChild(L);st=L.querySelector('.lb-s');tr=L.querySelector('.lb-r');num=L.querySelector('.lb-t p');cap=L.querySelector('.lb-c p');lnk=L.querySelector('.lb-c a');
 L.querySelector('.lb-x').addEventListener('click',shut);L.querySelector('.lb-p').addEventListener('click',function(){go(v-1,true)});L.querySelector('.lb-q').addEventListener('click',function(){go(v+1,true)});
 L.addEventListener('click',function(e){if(ignore){ignore=false;return}if(e.target===tr||e.target===st||e.target.tagName==='FIGURE')shut()});
 st.addEventListener('pointerdown',function(e){ignore=false;if(!e.isPrimary||e.button||e.target.closest('button')||zoomed())return;drag={x:e.clientX,y:e.clientY,t:e.timeStamp,on:false,dx:0,id:e.pointerId}});
 st.addEventListener('pointermove',function(e){if(!drag||e.pointerId!==drag.id)return;var x=e.clientX-drag.x,y=e.clientY-drag.y;if(!drag.on){if(Math.abs(x)<7||Math.abs(x)<Math.abs(y))return;drag.on=true;tr.classList.remove('go');try{st.setPointerCapture(drag.id)}catch(z){}}drag.dx=x;pos()});
 function end(e){if(!drag||e.pointerId!==drag.id)return;var g=drag;drag=null;if(!g.on)return;ignore=e.pointerType==='mouse';var q=Math.abs(g.dx)/(e.timeStamp-g.t||1),w=st.clientWidth;go(e.type==='pointerup'&&(Math.abs(g.dx)>w*.18||q>.45&&Math.abs(g.dx)>24)?v+(g.dx<0?1:-1):v,true)}
 st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);
 /* второй палец — это увеличение, листание отменяем */
 st.addEventListener('touchstart',function(e){if(e.touches.length>1&&drag){drag=null;go(v,true)}},{passive:true});
 if(window.visualViewport)visualViewport.addEventListener('resize',function(){st.style.touchAction=zoomed()?'auto':''});
 addEventListener('resize',function(){if(!L.hidden&&!zoomed())for(var i in F)fit(F[i])});
 d.addEventListener('keydown',key)}
function zoomed(){return window.visualViewport&&visualViewport.scale>1.02}
function pos(){tr.style.transform='translate3d(calc('+(-v*100)+'% + '+(drag?drag.dx:0)+'px),0,0)'}
function fit(f){var m=f.firstChild,k=+m.getAttribute('data-k'),W=st.clientWidth,H=st.clientHeight,wide=innerWidth>820?W-Math.min(220,W*.16):W,w=Math.min(wide,H*k,2000);m.style.width=w+'px';m.style.height=w/k+'px';m.sizes=Math.round(w)+'px'}
function slide(i){var a=S[mod(i)],t=a.querySelector('img'),f=d.createElement('figure'),m=new Image();f.style.left=i*100+'%';m.alt=t.alt;m.draggable=false;m.decoding='async';m.setAttribute('data-k',a.getAttribute('data-k'));if(t.currentSrc&&t.complete)m.style.backgroundImage='url("'+t.currentSrc+'")';f.appendChild(m);tr.appendChild(f);fit(f);m.srcset=a.getAttribute('data-set');m.src=a.href;return f}
function go(n,anim){v=n;tr.classList.toggle('go',!!anim&&!calm.matches);pos();
 [v,v+1,v-1].forEach(function(i){if(!F[i])F[i]=slide(i)});for(var i in F){F[i].setAttribute('aria-hidden',String(+i!==v));if(Math.abs(i-v)>2){F[i].remove();delete F[i]}}
 var a=S[mod(v)],u=a.getAttribute('data-u');num.textContent=(mod(v)+1)+' / '+S.length;cap.textContent=a.querySelector('img').alt;lnk.hidden=!u;if(u){lnk.href=u;lnk.textContent=a.getAttribute('data-l')}}
function open(list,a,from){if(!L)build();S=list;last=from;for(var i in F)F[i].remove();F={};L.hidden=false;d.body.style.overflow='hidden';go(Math.max(0,list.indexOf(a)),false);L.querySelector('.lb-x').focus({preventScroll:true});if(!(history.state&&history.state.lb))history.pushState({lb:1},'')}
function hide(){if(!L||L.hidden)return;L.hidden=true;d.body.style.overflow='';for(var i in F)F[i].remove();F={};drag=null;if(last)last.focus({preventScroll:true})}
function shut(){if(history.state&&history.state.lb)history.back();else hide()}
addEventListener('popstate',function(){hide()});
if(history.state&&history.state.lb)history.replaceState(null,'');
function key(e){if(L.hidden)return;var k=e.key;
 if(k==='Escape')shut();else if(k==='ArrowRight'||k==='PageDown')go(v+1,true);else if(k==='ArrowLeft'||k==='PageUp')go(v-1,true);
 else if(k==='Home')reset(0);else if(k==='End')reset(S.length-1);
 else if(k==='Tab'){var B=[].filter.call(L.querySelectorAll('button,a[href]'),function(b){return !b.hidden}),i=B.indexOf(d.activeElement);i=(i+(e.shiftKey?-1:1)+B.length)%B.length;B[i].focus()}else return;e.preventDefault()}
function reset(n){for(var i in F)F[i].remove();F={};go(n,false)}
d.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;var a=e.target.closest('.on-f');if(a){e.preventDefault();open(A,a,a)}});
})();
