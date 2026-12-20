/* Страница врача: запись, случаи «до/после», отзывы, точки лент, плавающие кнопки */
(function(){
var d=document,root=d.documentElement,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
root.classList.add('ok-js');

/* Окно записи */
var zp=$('#zapis'),last=null;
function zpClose(){if(zp.hidden)return;zp.hidden=true;d.body.style.overflow='';if(last&&last.focus)last.focus({preventScroll:true})}
if(zp){d.addEventListener('click',function(e){var t=e.target.closest('.js-zapis');if(!t)return;e.preventDefault();last=t;zp.hidden=false;d.body.style.overflow='hidden';var x=$('.zp-x',zp);setTimeout(function(){x.focus({preventScroll:true})},30)});
  zp.addEventListener('click',function(e){if(e.target===zp||e.target.closest('.zp-x'))zpClose();else if(e.target.closest('.zp-b a'))setTimeout(zpClose,400)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')zpClose()})}

/* Случаи: лента листается пальцем, стрелками и списком слева */
$$('.dr-w').forEach(function(w){var tr=$('.dr-tr',w),C=$$('.dr-c',tr),N=$('.dr-nav',w),B=$$('button',N),n=$('b',N),cur=0,q=0;
  function x(i){return C[i].offsetLeft-C[0].offsetLeft}
  function per(){return C[1]?Math.max(1,Math.round(tr.clientWidth/x(1))):1}
  function end(){return Math.max(0,C.length-per())}
  function mark(i){var p=per();cur=i;n.textContent=p>1?(i+1)+'–'+Math.min(i+p,C.length):i+1;B[0].disabled=!i;B[1].disabled=i>=end();N.hidden=C.length<=p}
  function go(i){i=Math.max(0,Math.min(end(),i));tr.scrollTo({left:x(i),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});mark(i)}
  tr.addEventListener('scroll',function(){clearTimeout(q);q=setTimeout(function(){var b=0;C.forEach(function(c,i){if(Math.abs(x(i)-tr.scrollLeft)<Math.abs(x(b)-tr.scrollLeft))b=i});if(tr.scrollLeft>tr.scrollWidth-tr.clientWidth-4)b=end();mark(Math.min(b,end()))},90)},{passive:true});
  addEventListener('resize',function(){cur=Math.min(cur,end());tr.scrollTo({left:x(cur),behavior:'instant'});mark(cur)});
  B[0].addEventListener('click',function(){go(cur-per())});B[1].addEventListener('click',function(){go(cur+per())});
  C.forEach(function(c){var v=$$('.dr-v',c),t=$$('.dr-ch button',c);t.forEach(function(b,k){b.addEventListener('click',function(){v.forEach(function(e,j){e.hidden=j!==k});t.forEach(function(e,j){e.setAttribute('aria-pressed',String(j===k))})})})});
  mark(0)});

/* Отзыв полностью */
var W=null;
function otz(t){if(!W){W=d.createElement('dialog');W.className='n14-w';W.setAttribute('aria-label','Отзыв полностью');W.innerHTML='<div class="n14-t" tabindex="0"></div><button type="button">Закрыть</button>';d.body.appendChild(W);W.addEventListener('click',function(e){if(e.target===W||e.target.tagName==='BUTTON')W.close()})}
  var T=W.firstChild;T.textContent='';('«'+t+'»').replace(/^«# (.*)\n/,'# $1\n«').split('\n').forEach(function(s){var e=d.createElement(s.slice(0,2)==='# '?'h3':'p');e.textContent=s.replace(/^# /,'');T.appendChild(e)});W.showModal();T.scrollTop=0}
d.addEventListener('click',function(e){var b=e.target.closest('.dr-o-b');if(!b)return;var a=b.closest('article');otz(a.getAttribute('data-full'))});

/* Точки под лентами на телефоне, как на главной */
$$('[data-msw]').forEach(function(sc){var it=[].slice.call(sc.children);if(it.length<2)return;var bar=d.createElement('div');bar.className='mdots';bar.setAttribute('aria-hidden','true');
  var D=it.map(function(){return bar.appendChild(d.createElement('i'))}),h=d.createElement('span'),tk=false;h.innerHTML='листайте<svg viewBox="0 0 24 10"><path d="M0 5h22M18 1l4 4-4 4"/></svg>';bar.appendChild(h);sc.insertAdjacentElement('afterend',bar);
  function upd(){tk=false;var r=sc.getBoundingClientRect(),p=parseFloat(getComputedStyle(sc).scrollPaddingLeft)||0,b=0,bd=1e9;if(sc.scrollLeft>2&&sc.scrollLeft>=sc.scrollWidth-sc.clientWidth-2)b=it.length-1;else it.forEach(function(e,i){var x=Math.abs(e.getBoundingClientRect().left-r.left-p);if(x<bd){bd=x;b=i}});D.forEach(function(x,i){x.classList.toggle('on',i===b)});if(sc.scrollLeft>12)bar.classList.add('used')}
  sc.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd()});

/* Строка времени проводится, когда секция входит в экран */
$$('.dr-e').forEach(function(e){if(!('IntersectionObserver' in window)){e.classList.add('in');return}new IntersectionObserver(function(x,o){if(x[0].isIntersecting){e.classList.add('in');o.disconnect()}},{rootMargin:'0px 0px -25% 0px'}).observe(e)});

/* Телефон: линия образования заполняется при листании, точка загорается, когда линия до неё дошла */
$$('.dr-e-l').forEach(function(o){var L=$$('li',o),k=false,R=matchMedia('(prefers-reduced-motion:reduce)').matches,was='';
  function f(){k=false;var r=o.getBoundingClientRect(),m=innerHeight*.64;var p=R?'1':Math.max(0,Math.min(1,(m-r.top-10)/(r.height-18))).toFixed(4);if(p!==was)o.style.setProperty('--p',was=p);L.forEach(function(e){e.classList.toggle('on',R||e.getBoundingClientRect().top+17<=m)})}
  function q(){if(!k){k=true;requestAnimationFrame(f)}}
  addEventListener('scroll',q,{passive:true});addEventListener('resize',q);f()});

/* Плавающие кнопки: после первого экрана, прячутся над текстом, кнопками, блоком записи и подвалом (логика главной) */
var up=$('#fl-up'),tg=$('#fl-tg'),zap=$('#zapis-k-vrachu'),tk=false,G=[],dirty=true,back=0;if(!up||!tg)return;
if('MutationObserver' in window)new MutationObserver(function(){dirty=true}).observe(d.body,{childList:true,subtree:true});else setInterval(function(){dirty=true},1500);
function onScroll(){tk=false;var past=scrollY>innerHeight*.8&&!(zap&&zap.getBoundingClientRect().top<innerHeight*.75);put(tg,past);put(up,past)}
/* проверяем только разделы под кнопкой, а не всю страницу */
function collect(){dirty=false;G=[];var M=new Map();function add(t){var k=t[0].closest('section.fr');if(!M.has(k)){M.set(k,[]);G.push([k,M.get(k)])}M.get(k).push(t)}var w=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT),n,p;while(n=w.nextNode()){p=n.parentElement;if(/\S/.test(n.data)&&!p.closest('script,style,svg,.hd,.mn,.zp,.fl-tg,.fl-up'))add([p,n])}$$('a,button,summary').forEach(function(e){if(!e.closest('.hd,.mn,.zp,.fl-tg,.fl-up'))add([e])})}
function under(b){var r=b.getBoundingClientRect();if(!r.width)return false;if(dirty)collect();var R=r.height/2+8,x=r.right-r.height/2,y=r.top+r.height/2,g=d.createRange();
  function hit(q){var X=Math.max(q.left,Math.min(x,q.right))-x,Y=Math.max(q.top,Math.min(y,q.bottom))-y;return q.width>0&&q.height>0&&X*X+Y*Y<R*R}
  return G.some(function(s){if(s[0]){var c=s[0].getBoundingClientRect();if(c.bottom<r.top-200||c.top>r.bottom+200)return false}return s[1].some(function(t){var e=t[0];if(!hit(e.getBoundingClientRect()))return false;if(t[1]){g.selectNodeContents(t[1]);if(![].some.call(g.getClientRects(),hit))return false}return !e.checkVisibility||e.checkVisibility({opacityProperty:true,visibilityProperty:true})})})}
function put(b,past){var ok=past&&(b.matches(':focus-visible')||!under(b)),now=performance.now();if(!ok){b.free=0;b.classList.remove('show')}else if(!b.classList.contains('show')){if(!b.free)b.free=now;if(now-b.free>=160)b.classList.add('show');else{clearTimeout(back);back=setTimeout(onScroll,170)}}}
['scroll','resize'].forEach(function(n){addEventListener(n,function(){if(!tk){tk=true;requestAnimationFrame(onScroll)}},{passive:true})});onScroll();setInterval(function(){if(!d.hidden)onScroll()},600);
})();
/* раскладка по частям: после загрузки досчитываем разделы по одному, когда страница свободна; ссылка на раздел или клавиша — сразу все */
(function(){var d=document,S=[].slice.call(d.querySelectorAll('section.fr')),i=0,w=window.requestIdleCallback||function(f){setTimeout(f,60)};
function one(){S[i++].style.contentVisibility='visible'}
function all(){while(i<S.length)one()}
function step(){if(i<S.length){one();S[i-1].offsetHeight;w(step)}}
if(location.hash)return all();
d.addEventListener('keydown',all,true);d.addEventListener('click',function(e){if(e.target.closest('a[href*="#"],button'))all()},true);addEventListener('hashchange',all);
addEventListener('load',function(){setTimeout(function(){w(step)},500)})})();
/* фактура фона: Chrome считает шум заново при каждой перерисовке, поэтому один раз рисуем ту же плитку картинкой в точках этого экрана. Safari и Firefox остаются на исходной */
(function(){var R=document.documentElement;if(!navigator.userAgentData||!window.CSS||!CSS.supports('background-image','image-set(url("a") 2x)'))return;
var src={},urls=[],M=[];function mk(){var k=devicePixelRatio;M=[].slice.call(document.querySelectorAll('.ui,section.fr'));M.forEach(function(e){e.style.removeProperty('--grain');e.style.removeProperty('--speck')});document.body.style.backgroundImage='';urls.splice(0).forEach(function(u){URL.revokeObjectURL(u)});
  if(k>4||(240*k)%1||(300*k)%1)return;
  Promise.all(['grain','speck'].map(function(n){var t=src[n]||(src[n]=(/url\("(data:[^"]+)"\)/.exec(getComputedStyle(R).getPropertyValue('--'+n))||[])[1]);if(!t)throw 0;
    var w=+/width='(\d+)'/.exec(t)[1],px=w*k,im=new Image();im.src=t.replace("width='"+w+"' height='"+w+"'","width='"+px+"' height='"+px+"' viewBox='0 0 "+w+" "+w+"'");
    return im.decode().then(function(){var c=document.createElement('canvas'),g,N=8,h=Math.ceil(px/N);c.width=c.height=px;g=c.getContext('2d',{willReadFrequently:true});return new Promise(function(ok,no){(function part(i){if(i<N){g.save();g.beginPath();g.rect(0,i*h,px,h);g.clip();g.drawImage(im,0,0);g.restore();return later(function(){part(i+1)})}c.toBlob(function(b){if(!b)return no();var u=URL.createObjectURL(b),q=new Image();urls.push(u);q.src=u;q.decode().then(function(){ok([n,u])},no)})})(0)})})}))
  .then(function(a){var V=a.map(function(x){return 'image-set(url("'+x[1]+'") '+k+'x)'});if(getComputedStyle(document.body).backgroundImage!=='none')document.body.style.backgroundImage=V[0];
    /* по одному разделу за раз: замена сразу на всём документе пересчитывала все стили одной долгой задачей */
    (function put(i){if(k!==devicePixelRatio||!M[i])return;M[i].style.setProperty('--grain',V[0]);M[i].style.setProperty('--speck',V[1]);later(function(){put(i+1)})})(0)}).catch(function(){})}
/* рисуем полосами в свободные моменты, чтобы не задерживать касания */
function later(f){(window.requestIdleCallback||setTimeout)(f)}
if(document.readyState==='complete')later(mk);else addEventListener('load',function(){later(mk)});
var z=0,was=devicePixelRatio;addEventListener('resize',function(){if(devicePixelRatio===was)return;was=devicePixelRatio;clearTimeout(z);z=setTimeout(mk,300)})})();
