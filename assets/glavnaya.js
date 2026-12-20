/* Скрипты главной. Общая часть (шапка, фактура, раскладка по частям) — в obshchee.js, он подключён раньше */
(function(){
var bl=window.__bl||function(e,f){f()};
/* стили и скрипт внутренних страниц приходят заранее, когда главная уже открыта и свободна: первый переход открывается сразу с ними */
(function(){var t=document.currentScript&&document.currentScript.getAttribute('data-dalshe'),c=navigator.connection;if(!t||c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;
addEventListener('load',function(){setTimeout(function(){t.split(' ').forEach(function(u){var l=document.createElement('link');l.rel='prefetch';l.as=/css/.test(u)?'style':'script';l.href=u;document.head.appendChild(l)})},1200)})})();
(function(){var box=document.querySelector('.f1k');if(!box)return;var A=[].slice.call(box.querySelectorAll('article')),calm=matchMedia('(prefers-reduced-motion:reduce)'),wide=matchMedia('(min-width:821px)'),HOLD=3100,LAPS=3,cur=null,near=false,seen=false,run=false,man=false,lap=0,t,sc;
/* ролики грузятся только у секции; при «меньше движения» и экономии трафика остаётся кадр */
function quiet(){return calm.matches||(navigator.connection&&navigator.connection.saveData)}
function load(v){if(!v||v.dataset.ok||quiet())return;v.dataset.ok=1;[['-av1.mp4','video/mp4; codecs="av01.0.04M.10"'],['-h264.mp4','video/mp4; codecs="avc1.64001E"']].forEach(function(x){var s=document.createElement('source');s.src=v.dataset.v+x[0];s.type=x[1];v.appendChild(s)});v.preload='auto';v.load()}
function play(v){if(!v||quiet())return;load(v);v.dataset.want=1;v.play().then(function(){if(v.dataset.want)v.classList.add('play')}).catch(function(){})}
function stop(v){if(!v)return;delete v.dataset.want;v.classList.remove('play');setTimeout(function(){if(!v.dataset.want){v.pause();try{v.currentTime=0}catch(e){}}},360)}
function vids(a){return [].slice.call(a.querySelectorAll('video'))}
function open(a){if(cur===a)return;if(cur)shut(cur);cur=a;past(A.indexOf(a));a.classList.add('on');vids(a).forEach(play)}
function shut(a){if(cur===a)cur=null;past(0);a.classList.remove('on');vids(a).forEach(stop)}
function past(i){A.forEach(function(a,k){a.classList.toggle('past',k<i)})}
function near1(a){return Math.abs(a.getBoundingClientRect().left+a.offsetWidth/2-box.getBoundingClientRect().left-box.clientWidth/2)}
function mid(){return A.reduce(function(b,a){return near1(a)<near1(b)?a:b})}
/* секция на экране: карточки раскрываются по очереди; наведение, касание или клавиатура отдают управление человеку */
function step(i){if(!run)return;if(i>=A.length){if(cur)shut(cur);past(0);if(++lap<LAPS)t=setTimeout(function(){step(0)},wide.matches?1600:900);else run=false;if(!run)box.classList.remove('auto');return}
if(!wide.matches)box.scrollTo({left:box.scrollLeft+A[i].getBoundingClientRect().left-box.getBoundingClientRect().left-(box.clientWidth-A[i].offsetWidth)/2,behavior:'smooth'});
open(A[i]);if(A[i+1])vids(A[i+1]).forEach(load);t=setTimeout(function(){step(i+1)},HOLD)}
function start(d){if(run||man||!seen||calm.matches)return;run=true;lap=0;box.classList.add('auto');clearTimeout(t);t=setTimeout(function(){step(0)},d)}
function halt(){clearTimeout(t);run=false;box.classList.remove('auto');past(0)}
function take(){man=true;if(run)halt()}
A.forEach(function(a){a.addEventListener('mousemove',function(e){if(wide.matches&&(e.movementX||e.movementY)&&(run||cur!==a)){take();open(a)}});a.addEventListener('mouseleave',function(){if(wide.matches&&!run&&cur===a)shut(a)});
a.addEventListener('focus',function(){if(a.matches(':focus-visible')){take();open(a)}});a.addEventListener('blur',function(){if(wide.matches&&cur===a&&!a.matches(':hover'))shut(a)})});
box.addEventListener('mouseleave',function(){if(!wide.matches)return;man=false;start(5000)});
box.addEventListener('touchstart',take,{passive:true});box.addEventListener('wheel',function(e){if(!wide.matches&&Math.abs(e.deltaX)>Math.abs(e.deltaY))take()},{passive:true});
box.addEventListener('scroll',function(){if(run||wide.matches||!seen)return;clearTimeout(sc);sc=setTimeout(function(){if(!run&&seen)open(mid())},140)},{passive:true});
new IntersectionObserver(function(e){if(near||!e.some(function(x){return x.isIntersecting}))return;near=true;vids(A[0]).concat(vids(A[1])).forEach(load);if(wide.matches)setTimeout(function(){A.forEach(function(a){vids(a).forEach(load)})},1500)},{rootMargin:'0px 0px -12% 0px'}).observe(box);
new IntersectionObserver(function(e){var s=e[e.length-1].intersectionRatio>=.5;if(s===seen)return;seen=s;if(s){if(!man)start(700)}else{halt();man=false;if(cur)shut(cur)}},{threshold:[0,.5]}).observe(box);
document.addEventListener('visibilitychange',function(){if(document.hidden){if(run)halt();if(cur)shut(cur)}else start(700)})})();
(function(){[].forEach.call(document.querySelectorAll('.k13d-c'),function(c){var tr=c.querySelector('.k13d-tr'),b=c.querySelectorAll('.k13d-b'),n=c.querySelector('.k13d-n b');if(!tr||!b.length)return;var s=tr.children,i=0;
/* снимки грузятся по мере листания: открытый ракурс и следующая работа */
function ld(v){if(v)[].forEach.call(v.querySelectorAll('img[data-src]'),function(m){if(m.dataset.srcset)m.srcset=m.dataset.srcset;m.src=m.dataset.src;m.removeAttribute('data-src');m.removeAttribute('data-srcset')})}
function near(){ld(s[i].querySelector('.k13d-v:not([hidden])'));if(s[i+1])ld(s[i+1].querySelector('.k13d-v:not([hidden])'));clearTimeout(T);if(!eco)T=setTimeout(more,900)}
/* чуть позже — остальные ракурсы этой работы и работа через одну, чтобы листалось без ожидания */
var T,eco=(navigator.connection||{}).saveData;function more(){[].forEach.call(s[i].querySelectorAll('.k13d-v'),ld);if(s[i+2])ld(s[i+2].querySelector('.k13d-v:not([hidden])'))}
if(!eco&&window.IntersectionObserver)new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();near()}},{threshold:.15}).observe(c);
function go(k){i=Math.max(0,Math.min(s.length-1,k));tr.style.transform='translateX('+(-100*i)+'%)';for(var j=0;j<s.length;j++){if(j===i){s[j].removeAttribute('aria-hidden');s[j].inert=false}else{s[j].setAttribute('aria-hidden','true');s[j].inert=true}}n.textContent=i+1;b[0].disabled=i===0;b[1].disabled=i===s.length-1}
[].forEach.call(b,function(x){x.addEventListener('click',function(){go(i+ +x.dataset.d);near()})});
['pointerover','touchstart','focusin'].forEach(function(e){c.addEventListener(e,near,{passive:true,once:true})});
[].forEach.call(s,function(p){var v=p.querySelectorAll('.k13d-v'),t=p.querySelectorAll('.k13d-ch button');[].forEach.call(t,function(x,k){x.addEventListener('click',function(){[].forEach.call(v,function(q,j){q.hidden=j!==k;t[j].setAttribute('aria-pressed',j===k)});ld(v[k])})})});go(0)})})();
(function(){
  /* видео: muted свойством, запуск сразу, повтор при любом касании, прокрутке и возврате на вкладку */
  var vs=[].slice.call(document.querySelectorAll('video[autoplay]'));
  /* iPhone в режиме энергосбережения запрещает автозапуск любого видео. Тогда ставим тот же ролик картинкой:
     Safari и все браузеры на iOS проигрывают mp4 в <img> как анимацию, без кнопки и без касания */
  var ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)||/^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
  function swap(v){if(!ios||v.dataset.sw||!v.parentNode)return;if(!v.currentSrc&&!v.getAttribute('src')){if(!v.again){v.again=1;setTimeout(function(){if(v.paused)swap(v)},80)}return}v.dataset.sw=1;var im=new Image();im.className=v.className+' as-img';im.alt=v.getAttribute('aria-label')||'';im.decoding='async';
    im.onload=function(){if(v.paused&&v.parentNode)v.parentNode.replaceChild(im,v)};im.src=(v.currentSrc||v.getAttribute('src')||'').replace('-av1.','-h264.')}
  var go=false;function kick(){if(go)vs.forEach(function(v){if(!v.parentNode||v.away)return;v.muted=true;v.defaultMuted=true;if(v.paused){var p=v.play();if(p&&p.catch)p.catch(function(e){if(e&&e.name==='NotAllowedError')swap(v)})}})}
  /* ролик начинает грузиться после первого кадра и шрифтов, чтобы не отнимать у них сеть; пока первый экран не виден, он на паузе */
  function start(){if(go)return;go=true;vs.forEach(function(v){var q=v.querySelectorAll('source[data-src]');if(!q.length)return;[].forEach.call(q,function(x){x.src=x.dataset.src;x.removeAttribute('data-src')});v.preload='auto';v.load()});kick();
    setTimeout(function(){vs.forEach(function(v){if(v.paused&&v.parentNode&&!v.away)swap(v)})},1800)}
  if(document.readyState==='complete')start();else{addEventListener('load',start);setTimeout(start,3000)}
  if('IntersectionObserver' in window)vs.forEach(function(v){new IntersectionObserver(function(e){v.away=!e[e.length-1].isIntersecting;if(!go||!v.parentNode)return;if(v.away)v.pause();else kick()}).observe(v)});
  /* на телефоне идёт вертикальный ролик, его кадр ставим по центру */
  vs.forEach(function(v){function tl(){v.classList.toggle('tall',!!v.videoWidth&&v.videoWidth<v.videoHeight)}if(v.readyState>0)tl();v.addEventListener('loadedmetadata',tl)});
  vs.forEach(function(v){v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.setAttribute('disablepictureinpicture','');v.addEventListener('canplay',kick,{once:true})});
  kick();['touchstart','touchend','click','scroll','keydown'].forEach(function(e){addEventListener(e,kick,{passive:true})});
  document.addEventListener('visibilitychange',function(){if(!document.hidden)kick()});
})();
(function(){
  var d=document, root=d.documentElement;
  var $=function(s,c){return (c||d).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
  window.__mk={reduce:!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)};

  /* Ленты: стрелки листают на ширину карточки */
  $$('[data-rail]').forEach(function(box){
    var rail=$('.rail',box.closest('.mk')), bs=$$('button',box); if(!rail||bs.length<2)return;
    function step(dir){var c=rail.firstElementChild;if(!c)return;var w=c.getBoundingClientRect().width+parseFloat(getComputedStyle(rail).columnGap||0);rail.scrollBy({left:dir*w,behavior:'smooth'})}
    bs[0].addEventListener('click',function(){step(-1)});bs[1].addEventListener('click',function(){step(1)});
  });

  /* Телефон: под каждой лентой точки по числу карточек и подсказка «листайте», которая гаснет после первого жеста */
  $$('[data-msw], .rail').forEach(function(sc){
    var sel=sc.getAttribute('data-msw');
    var items=(sel?$$(sel,sc):Array.prototype.slice.call(sc.children)).filter(function(e){return !e.closest('[aria-hidden="true"]')});
    if(items.length<2)return;
    var bar=d.createElement('div');bar.className='mdots';bar.setAttribute('aria-hidden','true');
    var dots=items.map(function(){var i=d.createElement('i');bar.appendChild(i);return i});
    var hint=d.createElement('span');hint.innerHTML='листайте<svg viewBox="0 0 22 10"><path d="M0 5h20M16 1l4 4-4 4"/></svg>';bar.appendChild(hint);
    sc.insertAdjacentElement('afterend',bar);
    var tk=false;
    function upd(){tk=false;
      var r=sc.getBoundingClientRect(), pad=parseFloat(getComputedStyle(sc).scrollPaddingLeft)||0, best=0, bd=1e9;
      if(sc.scrollLeft>=sc.scrollWidth-sc.clientWidth-2&&sc.scrollLeft>2)best=items.length-1;
      else items.forEach(function(it,i){var dx=Math.abs(it.getBoundingClientRect().left-r.left-pad);if(dx<bd){bd=dx;best=i}});
      dots.forEach(function(x,i){x.classList.toggle('on',i===best)});
      if(sc.scrollLeft>12)bar.classList.add('used');
    }
    sc.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});
    addEventListener('resize',upd);bl(sc,upd);
  });

  /* Вкладки: [data-tabs] > кнопки [data-t] и панели [data-p]; data-hover переключает по наведению, data-auto листает сам, пока блок на экране */
  $$('[data-tabs]').forEach(function(box){
    var bs=$$('[data-t]',box), ps=$$('[data-p]',box), order=[], tm=0, seen=false, hold=false;
    bs.forEach(function(b){if(order.indexOf(b.dataset.t)<0)order.push(b.dataset.t)});
    function set(i){box.dataset.on=i;bs.forEach(function(b){var on=b.dataset.t===i;b.classList.toggle('on',on);if(b.hasAttribute('aria-pressed'))b.setAttribute('aria-pressed',String(on))});ps.forEach(function(p){p.classList.toggle('on',p.dataset.p===i)})}
    bs.forEach(function(b){b.addEventListener('click',function(){hold=true;set(b.dataset.t)});if(box.hasAttribute('data-hover'))b.addEventListener('mouseenter',function(){hold=true;set(b.dataset.t)})});
    set(box.dataset.on||order[0]);
    var ms=+box.dataset.auto;
    if(ms&&!window.__mk.reduce&&'IntersectionObserver' in window){
      new IntersectionObserver(function(es){seen=es[0].isIntersecting}).observe(box);
      setInterval(function(){if(seen&&!hold&&box.offsetParent)set(order[(order.indexOf(box.dataset.on)+1)%order.length])},ms);
    }
  });

  /* Услуги на телефоне: весь список на виду (Илья 19.12). Строки не нажимаются (Илья 20.12), старый адрес (#gigiena) ведёт к своей строке */
  (function(){var ml=$('#u0-ml');if(!ml)return;
    var rows=$$('.u0-mi',ml);
    function go(a){a.scrollIntoView({block:'center'})}
    function byHash(){var a=rows.filter(function(x){return x.id&&'#'+x.id===location.hash})[0];if(!a)return;if(ml.offsetParent)go(a);else $('#uslugi').scrollIntoView()}
    addEventListener('hashchange',byHash);byHash();addEventListener('load',byHash);
  })();

  /* Плавающие кнопки появляются после первого экрана и уходят, когда в экран входит строка с лицензией: они её закрывали (Илья 19.12) */
  var up=$('#fl-up'), tg=$('#fl-tg'), lg=$('.n20d .lg'), ticking=false;
  function onScroll(){ticking=false;var past=window.scrollY>window.innerHeight*.8&&!(lg&&lg.getBoundingClientRect().top<window.innerHeight);put(tg,past);put(up,past)}
  /* Обе кнопки уступают место: прячутся, пока под ними текст, карточка условий, ссылка или другая кнопка, и возвращаются на свободном месте. На фото они остаются */
  var G=[], dirty=true, back=0;
  if('MutationObserver' in window)new MutationObserver(function(){dirty=true}).observe(d.body,{childList:true,subtree:true});else setInterval(function(){dirty=true},1500);
  function collect(){dirty=false;G=[];var M=new Map();function add(t){var k=t[0].closest('section.fr');if(!M.has(k)){M.set(k,[]);G.push([k,M.get(k)])}M.get(k).push(t)}var w=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT),n,p;
    while(n=w.nextNode()){p=n.parentElement;if(/\S/.test(n.data)&&!p.closest('script,style,svg,.hd,.mn,.zp,.fl-tg,.fl-up'))add([p,n])}
    $$('a:not(.u0-c),button,summary,input,select,textarea,.r10g>div').forEach(function(e){if(!e.closest('.hd,.mn,.zp,.fl-tg,.fl-up'))add([e])})}
  function under(b){var r=b.getBoundingClientRect();if(!r.width)return false;if(dirty)collect();
    var R=r.height/2+8,x=r.right-r.height/2,y=r.top+r.height/2,g=d.createRange();
    function hit(q){var X=Math.max(q.left,Math.min(x,q.right))-x,Y=Math.max(q.top,Math.min(y,q.bottom))-y;return q.width>0&&q.height>0&&X*X+Y*Y<R*R}
    return G.some(function(s){if(s[0]){var c=s[0].getBoundingClientRect();if(c.bottom<r.top-200||c.top>r.bottom+200)return false}return s[1].some(function(t){var e=t[0];if(!hit(e.getBoundingClientRect()))return false;
      if(t[1]){g.selectNodeContents(t[1]);if(![].some.call(g.getClientRects(),hit))return false}
      return !e.checkVisibility||e.checkVisibility({opacityProperty:true,visibilityProperty:true})})})}
  function put(b,past){var ok=past&&(b.matches(':focus-visible')||!under(b)),now=performance.now();
    if(!ok){b.free=0;b.classList.remove('show')}
    else if(!b.classList.contains('show')){if(!b.free)b.free=now;if(now-b.free>=160)b.classList.add('show');else{clearTimeout(back);back=setTimeout(onScroll,170)}}}
  ['scroll','resize'].forEach(function(n){window.addEventListener(n,function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true})});
  requestAnimationFrame(onScroll);setInterval(function(){if(!d.hidden)onScroll()},600);

})();
(function(){var B=[].slice.call(document.querySelectorAll('.bv')),q=0;if(!B.length)return;
function f(){q=0;B.forEach(function(b){var pn=b.firstElementChild,t=parseFloat(getComputedStyle(pn).top)||0,L=b.offsetHeight-pn.offsetHeight,s=(t-b.getBoundingClientRect().top)<L/2?1:2;if(pn.dataset.t!=s)pn.dataset.t=s})}
function r(){if(!q){q=1;requestAnimationFrame(f)}}addEventListener('scroll',r,{passive:true});addEventListener('resize',r);B.forEach(function(b){bl(b,r)})})();
(function(){var m=document.querySelectorAll('.n14d-marq');if(!m.length)return;
/* кружки врачей те же, что в «Работах»: один файл на весь экран */
var AV={'Куря':['av-a-kurya-r','Куря О. А.','kurya'],'Саитгареева':['av-a-saitgareeva','Саитгареева А. З.','saitgareeva'],'Тиунова':['av-a-tiunova','Тиунова В. А.','tiunova'],'Мосесова':['av-a-mosesova','Мосесова Г. Д.','mosesova']};
function face(a,c,z){var p='assets/w/'+a[0]+'-';return '<img class="'+c+'" width="'+z+'" height="'+z+'" src="'+p+'256.webp" srcset="'+p+'144.webp 144w, '+p+'256.webp 256w" sizes="'+z+'px" alt="" decoding="async">'}
m.forEach(function(x){[].forEach.call(x.querySelectorAll('footer'),function(f){var l=f.querySelector('.v-n'),a=l&&AV[l.textContent.split(' ')[0]];if(a)f.lastChild.insertAdjacentHTML('beforebegin',face(a,'n14d-av',56))})});
m.forEach(function(x){var t=x.firstElementChild,c=t.cloneNode(true),tm=0;c.setAttribute('aria-hidden','true');[].forEach.call(c.querySelectorAll('button,a'),function(b){b.tabIndex=-1});x.appendChild(c);
});
/* полный текст отзыва: окно по кнопке «Читать полностью» */
var W=null;window.__otz=function(t,by){if(!W){W=document.createElement('dialog');W.className='n14-w';W.setAttribute('aria-label','Отзыв полностью');W.innerHTML='<div class="n14-t" tabindex="0"></div><small></small><button type="button">Закрыть</button>';document.body.appendChild(W);W.addEventListener('click',function(e){if(e.target===W||e.target.tagName==='BUTTON')W.close()})}
  var T=W.firstChild;T.textContent='';('«'+t+'»').replace(/^«# (.*)\n/,'# $1\n«').split('\n').forEach(function(s){var e=document.createElement(s.slice(0,2)==='# '?'h3':'p');e.textContent=s.replace(/^# /,'');T.appendChild(e)});W.querySelector('small').textContent=by;W.showModal();T.scrollTop=0};
m.forEach(function(x){x.addEventListener('click',function(e){var b=e.target.closest('.n14-o');if(!b)return;var a=b.closest('article');window.__otz(a.getAttribute('data-full'),a.querySelector('footer').lastChild.textContent)})});
/* телефон: колода отзывов (вариант A); данные берём из карточек десктопа, ключевая фраза в data-hl */
var M=document.querySelector('.n14m');if(!M)return;
function esc(t){return t.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var rows=[].slice.call(document.querySelectorAll('.n14d-marq>div:not([aria-hidden])')).map(function(d){return [].slice.call(d.children)});
var R=[];for(var k=0;k<Math.max(rows[0].length,rows[1]?rows[1].length:0);k++)rows.forEach(function(r){if(r[k])R.push(r[k])});
R=R.map(function(a){var t=a.querySelector('p').textContent.trim(),hl=a.getAttribute('data-hl')||'',f=a.querySelector('footer').lastChild.textContent,mm=f.match(/о враче\s+(\S+)/),doc=mm?mm[1]:'';
  var q=esc(t);if(hl){var e=esc(hl);q=q.replace(e,'<em>'+e+'</em>')}
  return {q:q,full:a.getAttribute('data-full')||'',doc:doc}});
function by(r){var a=AV[r.doc]||['',r.doc];return '<div class="n14m-by">'+(a[0]?face(a,'n14m-av',68):'')+'<span><b>'+(a[2]?'<a class="v-n" href="vrachi/'+a[2]+'/">'+esc(a[1])+'</a>':esc(a[1]))+'</b></span></div>'}
function inView(el){var b=el.getBoundingClientRect();return b.bottom>innerHeight*.2&&b.top<innerHeight*.8&&b.width>0}
var touchedAt=0;M.addEventListener('touchstart',function(){touchedAt=Date.now()},{passive:true});
function idle(){return Date.now()-touchedAt>6000&&!document.hidden}

/* колода: верхнюю карточку смахивают пальцем или кнопкой «Следующий», под ней видны края следующих; сама сменяется раз в 6 секунд */
var A=document.createElement('div');A.className='n14m-A';
A.innerHTML='<div class="rA-st">'+R.map(function(r){return '<figure class="rA-c"><blockquote>'+r.q+(r.full?'<button class="n14-o" type="button">Читать полностью</button>':'')+'</blockquote><figcaption>'+by(r)+'</figcaption></figure>'}).join('')+'</div><div class="rA-ft"><p>Смахните отзыв, чтобы прочитать следующий</p><button type="button" class="n14m-btn rA-nx">Следующий</button></div>';
var st=A.querySelector('.rA-st'),cs=[].slice.call(st.children),ord=cs.map(function(c,i){return i}),busy=false;
function pos(c,k){var q=Math.min(k,3);c.style.transform='translate3d(0,'+(q*13)+'px,0) scale('+(1-q*.05)+')';c.style.opacity=k<3?'1':'0';c.style.willChange=k<4?'':'auto';c.style.pointerEvents=k?'none':''}
function lay(){ord.forEach(function(ci,k){var c=cs[ci];c.style.zIndex=100-k;pos(c,k);c.setAttribute('aria-hidden',k?'true':'false')})}
function fly(dir){if(busy)return;busy=true;var c=cs[ord[0]];c.classList.remove('drag');c.style.transform='translate3d('+(dir*125)+'%,-20px,0) rotate('+(dir*16)+'deg)';c.style.opacity='0';
  ord.slice(1).forEach(function(ci,k){pos(cs[ci],k)});
  setTimeout(function(){ord.push(ord.shift());c.style.transition='none';lay();c.offsetWidth;c.style.transition='';busy=false},430)}
lay();
A.querySelector('.rA-nx').addEventListener('click',function(){touchedAt=Date.now();fly(-1)});
cs.forEach(function(c,i){var b=c.querySelector('.n14-o');if(b)b.addEventListener('click',function(){touchedAt=Date.now()+6e4;window.__otz(R[i].full,'о враче '+R[i].doc)})});
var sx=0,sy=0,dx=0,lk=null;
st.addEventListener('touchstart',function(e){if(busy)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;dx=0;lk=null},{passive:true});
st.addEventListener('touchmove',function(e){if(busy)return;var mx=e.touches[0].clientX-sx,my=e.touches[0].clientY-sy;if(lk===null&&(Math.abs(mx)>6||Math.abs(my)>6))lk=Math.abs(mx)>Math.abs(my);if(!lk)return;e.preventDefault();dx=mx;var c=cs[ord[0]];c.classList.add('drag');c.style.transform='translate3d('+dx+'px,0,0) rotate('+(dx*.05)+'deg)'},{passive:false});
st.addEventListener('touchend',function(){if(!lk)return;var c=cs[ord[0]];c.classList.remove('drag');if(Math.abs(dx)>70)fly(dx<0?-1:1);else lay();lk=null},{passive:true});
setInterval(function(){if(M.offsetParent&&A.offsetParent&&idle()&&inView(A))fly(-1)},6000);

M.appendChild(A);
})();
(function(){var R=window.__mk.reduce,d=document,mq=matchMedia('(max-width:820px)');
d.querySelectorAll('.kl').forEach(function(a){var box=a.querySelector('.kl-vp'),cs=[].slice.call(a.querySelectorAll('.kl-c')),n=cs.length,pb=a.querySelector('[data-prev]'),nb=a.querySelector('[data-next]'),i=0,off=[],near=false,seen=false,hold=false,down=false,t=0,last=0,D=3400,raf=0,sx=0,sy=0,st=0;
  cs.forEach(function(c){var e=d.createElement('div');e.className='kl-top';e.innerHTML='<div class="kl-pr">'+Array(n+1).join('<i></i>')+'</div><span class="kl-who"><svg class="logo" viewBox="13 -192 657 197" aria-hidden="true"><use href="#este-word"/></svg></span>';c.appendChild(e)});
  /* фото приходят по мере приближения: видимые и по одному соседнему */
  function wake(c){c.querySelectorAll('[data-srcset]').forEach(function(x){x.srcset=x.dataset.srcset;if(x.dataset.src)x.src=x.dataset.src;x.removeAttribute('data-srcset');x.removeAttribute('data-src')})}
  function ring(j){var x=((j-i)%n+n)%n;return x>n/2?x-n:x}
  function bars(p){cs[i].querySelectorAll('.kl-pr i').forEach(function(x,k){x.style.setProperty('--p',k<i?1:k===i?p:0)})}
  /* лента по кругу: каждый кадр встаёт слева или справа от главного, смотря где он ближе */
  function place(hard){var gap=mq.matches?8:12,w=cs.map(function(c){return c.offsetWidth}),half=box.clientWidth/2,x=[],r=w[i]/2,l=-w[i]/2,s,j;x[i]=-w[i]/2;
    for(s=1;s<=n/2;s++){j=(i+s)%n;x[j]=r+gap;r+=gap+w[j];j=(i-s+n)%n;if(2*s<n){x[j]=l-gap-w[j];l=x[j]}}
    cs.forEach(function(c,j){var o=ring(j),was=off[j];c.classList.toggle('jump',!!hard||was!==undefined&&Math.abs(was-o)>4);c.style.transform='translateX('+Math.round(x[j])+'px)';c.style.opacity=o?.58:1;c.classList.toggle('on',!o);off[j]=o;
      if(near&&(x[j]<half&&x[j]+w[j]>-half||Math.abs(o)<2))wake(c)});
    var ax=Math.min(w[i]/2,half-40);pb.style.transform='translateX('+-ax+'px)';nb.style.transform='translateX('+ax+'px)'}
  function show(k){i=(k+n)%n;t=0;place();bars(R?1:0)}
  /* пока кадр не загрузился, время стоит, как в сторис */
  function tick(now){if(!seen){raf=0;return}var dt=Math.min(now-last,100),im=cs[i].querySelector('img');last=now;if(!R&&!hold&&im.complete&&im.naturalWidth){t+=dt;if(t>=D)show(i+1);else bars(t/D)}raf=requestAnimationFrame(tick)}
  new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();near=true;place(true)}},{rootMargin:'250% 0px'}).observe(a);
  new IntersectionObserver(function(e){seen=e[e.length-1].isIntersecting;if(seen&&!raf){last=performance.now();raf=requestAnimationFrame(tick)}},{threshold:.35}).observe(box);
  new ResizeObserver(function(){place(true)}).observe(box);
  pb.addEventListener('click',function(){show(i-1)});nb.addEventListener('click',function(){show(i+1)});
  /* смахивание, нажатие на половину кадра или на соседний; удержание — пауза */
  box.addEventListener('pointerdown',function(e){if(e.button)return;down=hold=true;sx=e.clientX;sy=e.clientY;st=performance.now()});
  box.addEventListener('pointercancel',function(){down=hold=false});
  addEventListener('pointerup',function(e){if(!down)return;down=hold=false;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.2){show(i+(dx<0?1:-1));return}
    if(Math.abs(dx)>10||Math.abs(dy)>10||performance.now()-st>350||!box.contains(e.target))return;var c=e.target.closest('.kl-c'),j=cs.indexOf(c);if(j<0)return;if(j!==i){show(j);return}var b=c.getBoundingClientRect();show(i+(e.clientX<b.left+b.width/2?-1:1))});
  d.addEventListener('keydown',function(e){if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight'||e.altKey||e.ctrlKey||e.metaKey)return;var f=d.activeElement;if(!(a.contains(f)||seen&&(!f||f===d.body)))return;e.preventDefault();show(i+(e.key==='ArrowLeft'?-1:1))});
  bl(a,function(){show(0);place(true)})});
})();
(function(){var st=document.querySelector('.n19b-s');if(!st)return;
var q=0,was='';function f(){q=0;var r=st.getBoundingClientRect(),h=innerHeight;
var p=(h-r.top)/(h*.62);p=p<0?0:p>1?1:p;p=(p*p*(3-2*p)).toFixed(3);if(p!==was)st.style.setProperty('--p',was=p)}
function o(){if(!q){q=1;requestAnimationFrame(f)}}
addEventListener('scroll',o,{passive:true});addEventListener('resize',o);bl(st,f);})();
/* догрузка картинок: раздел подтягивается за три экрана до появления, чтобы при прокрутке всё было готово; картинки другого размера экрана не грузим */
addEventListener('load',function(){var c=navigator.connection;if(c&&(c.saveData||/2g/.test(c.effectiveType||''))||!('IntersectionObserver' in window))return;var Q=[],n=0;
function done(){n--;next()}
/* первым берём фото, ближайшее к экрану: при быстрой прокрутке пройденные разделы подождут */
function far(i){var r=i.getBoundingClientRect();return r.top>innerHeight?r.top-innerHeight:r.bottom<0?innerHeight-r.bottom:0}
function next(){while(n<4&&Q.length){var k=0,m=1/0;Q.forEach(function(i,j){var f=far(i);if(f<m){m=f;k=j}});var im=Q.splice(k,1)[0];if(im.loading!=='lazy'||im.complete&&im.naturalWidth)continue;n++;im.addEventListener('load',done,{once:true});im.addEventListener('error',done,{once:true});im.loading='eager'}}
setTimeout(function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);bl(e.target,function(){[].forEach.call(e.target.querySelectorAll('img[loading="lazy"]'),function(i){if(i.getClientRects().length)Q.push(i)});next()})})},{rootMargin:'300% 0px'});
[].forEach.call(document.querySelectorAll('section.fr'),function(s){io.observe(s)})},600)});
(function(){var w=document.querySelectorAll('.ok-w');function on(){[].forEach.call(w,function(x){x.classList.add('im')})}if(!w.length)return;if(!window.IntersectionObserver)return on();new IntersectionObserver(function(e,o){if(e.some(function(x){return x.isIntersecting})){o.disconnect();on()}},{rootMargin:'250% 0px'}).observe(w[0].parentNode)})();
/* Этап 4: подсветка текущего раздела в шапке */
(function(){
  var d=document;
  var SECS=['top','osobennosti','o-nas','vrach','uslugi','komanda','kejsy','otzyvy','video','ceny','o-klinike','voprosy','kontakty'].map(function(i){return d.getElementById(i)}).filter(Boolean);
  var links=[].slice.call(d.querySelectorAll('.hd-n>*:not(.hd-u)'));
  var tops=[],cur='',tick=false;
  function measure(){tops=SECS.map(function(s){return s.getBoundingClientRect().top+scrollY})}
  function upd(){tick=false;var k=0;for(var i=0;i<tops.length;i++){if(tops[i]<=scrollY+innerHeight*.35)k=i}
    var id=SECS[k].id;if(id!==cur){cur=id;links.forEach(function(a){var h=a.dataset.s||a.getAttribute('href').slice(1);a.classList.toggle('on',h===id)})}}
  function req(){if(!tick){tick=true;requestAnimationFrame(upd)}}
  addEventListener('scroll',req,{passive:true});
  addEventListener('resize',function(){measure();req()});
  addEventListener('load',function(){measure();req()});
  setTimeout(function(){measure();req()},1500);
  requestAnimationFrame(function(){measure();upd()});
})();
/* «Врачи ÉSTÉ» на телефоне, стопка: прокрутку страницы не перехватывает, только читает */
(function(){var d=document,R=matchMedia('(prefers-reduced-motion:reduce)').matches,$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
function cl(x){return x<0?0:x>1?1:x}function sm(x){x=cl(x);return x*x*(3-2*x)}
function go(y){scrollTo({top:y,behavior:R?'auto':'smooth'})}
function onscroll2(f){var q=0;function r(){q=0;f()}function o(){if(!q)q=requestAnimationFrame(r)}addEventListener('scroll',o,{passive:true});addEventListener('resize',o)}
/* 1. Стопка: карточка подходит чуть под углом, как снимок, и выравнивается, когда ложится на место */
$('.t1').forEach(function(w){var c=$('.t1-c',w),Y,T,H;
  /* место карточки в потоке считаем по высотам: у sticky своё положение не измерить */
  function m(){var g=parseFloat(getComputedStyle(w.closest('.tel-1')).getPropertyValue('--g'))||0,y=0;H=c.map(function(e){return e.offsetHeight});T=c.map(function(e){return parseFloat(getComputedStyle(e).top)});Y=H.map(function(h){var q=y;y+=h+g;return q})}
  function draw(){if(!w.offsetParent)return;if(!H||!H[0])m();var t=w.getBoundingClientRect().top,k=c.map(function(e,i){return i?1-cl((t+Y[i]-T[i])/(Y[i]-Y[i-1]+T[i-1]-T[i])):0}),z=0;
    for(var i=c.length-1;i>=0;i--){var r=i?(i%2?1.5:-1.5)*(1-sm(k[i])):0;c[i].style.transform=R||(z<.001&&Math.abs(r)<.01)?'':'rotate('+r.toFixed(3)+'deg) scale('+(1-.018*z).toFixed(4)+')';z+=k[i]}}
  bl(w,function(){m();draw()});onscroll2(draw);addEventListener('resize',function(){m();draw()});
  c.forEach(function(e,i){e.querySelector('button').addEventListener('click',function(){m();go(w.getBoundingClientRect().top+scrollY+Y[i]-T[i]+1)})})});
})();
})();
