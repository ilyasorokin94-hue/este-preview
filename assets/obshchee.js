/* Общее для всех страниц ÉSTÉ: раскладка по частям, шапка и меню, фактура фона, быстрые переходы.
   Подключается с defer перед остальными скриптами. До первого кадра здесь нельзя спрашивать у браузера размеры: он ради этого пересчитывает всю страницу. */
/* раскладка по частям: пока страница открывается, браузер считает только ближние разделы (content-visibility в osnova.css и index.html), остальные досчитываем здесь по одному, когда страница свободна.
   __bl(элемент, функция) — выполнить, когда раздел элемента посчитан; вне режима — в ближайшем кадре */
(function(){var d=document,S=[].slice.call(d.querySelectorAll('section.fr,.ce-g')),i=0,vkl=window.CSS&&CSS.supports('content-visibility','auto')&&!CSS.supports('font','-apple-system-body')&&!location.hash,w=window.requestIdleCallback||function(f){setTimeout(f,60)},posle=[];
function beg(s){var q=s.__q;s.__q=0;if(q)q.forEach(function(f){f()})}
function one(){var s=S[i++];s.style.contentVisibility='visible';return s}
function konec(){beg(S[0]);posle.splice(0).forEach(function(f){f()});dispatchEvent(new Event('resize'))}
function all(){if(i>=S.length)return;while(i<S.length)beg(one());konec()}
function step(){if(i>=S.length)return;var s=one();s.offsetHeight;beg(s);i<S.length?w(step):konec()}
window.__bl=function(e,f){var s=e.closest('section.fr');if(!vkl||!s||s===S[0]||S.indexOf(s)<i)return requestAnimationFrame(f);if(s.__q)return s.__q.push(f);s.__q=[f];s.addEventListener('contentvisibilityautostatechange',function(e){if(!e.skipped)beg(s)})};
window.__posle=function(f){if(i>=S.length)f();else posle.push(f)};
if(!vkl){i=S.length;[].forEach.call(S,function(s){s.style.contentVisibility='visible'});return}
/* ссылка на раздел, кнопка или клавиша: сразу досчитываем всё, чтобы прокрутка попала точно */
d.addEventListener('keydown',all,true);d.addEventListener('click',function(e){if(e.target.closest('a[href*="#"],button'))all()},true);addEventListener('hashchange',all);
var n=0;function pusk(){if(!n){n=1;w(step)}}
addEventListener('load',function(){setTimeout(pusk,400)});setTimeout(function(){d.fonts&&d.fonts.ready?d.fonts.ready.then(pusk):pusk()},1500)})();
(function(){
var d=document,root=d.documentElement;if(!d.getElementById('hd')||root.classList.contains('uv-B')&&!root.classList.contains('sh'))return; /* на странице ещё старый скрипт шапки */
var hd=d.getElementById('hd'),mn=d.getElementById('mn'),sh=d.querySelector('.hd-s'),us=d.getElementById('hd-u'),ub=d.querySelector('.js-us'),mb=d.querySelector('.js-menu');
/* Выбранные варианты: строки услуг B (линия-стрелка), отзывы на телефоне A (колода). По этим классам на <html> работают стили */
root.classList.add('uv-B','rv-A');
/* Прокрутка. Компьютер: вниз по первому экрану шапка прячется и не ложится на лицо, дальше на месте стоит капсула.
   Телефон: читаем дальше — шапка уезжает, вернулись назад на 8px — появляется; переход по ссылке показывает её над заголовком */
var mq=matchMedia('(max-width:820px)'),hr=d.querySelector('.hero,.dr-h'),dir=mq.matches?-1:1,y0=0,y1=0,tk=false,zp=d.getElementById('zapis'),kb=false,jd=-1,jt=0;
function phone(){var y=Math.max(0,Math.min(scrollY,root.scrollHeight-innerHeight)),now=performance.now(),c=hd.classList;
  if(root.classList.contains('mn-open')||zp&&!zp.hidden){y0=y;return}
  if(now<jt){jt=Math.max(jt,now+250);dir=jd;y0=y}
  else if((y-y0)*dir>=0)y0=y;else if(Math.abs(y-y0)>=8){dir=-dir;y0=y}
  var fwd=dir>0&&!(kb&&hd.contains(d.activeElement)),hide=fwd&&y>90;
  look(y<=30?false:fwd?c.contains('solid'):true,hide)}
/* переход к разделу: до конца прокрутки шапка на месте; у «О бренде» и стопки врачей свой кадр во весь экран, там её убираем */
function jump(full,ms){jd=full?1:-1;jt=performance.now()+ms}
if(location.hash)jump(location.hash==='#o-nas',2500);
d.addEventListener('click',function(e){var a=e.target.closest('a[href*="#"],.t1-n');if(a&&mq.matches){jump(a.matches('.t1-n,[href$="#o-nas"]'),600);req()}},true);
addEventListener('touchstart',function(){jt=0;kb=false},{passive:true});
d.addEventListener('keydown',function(e){if(e.key==='Tab')kb=true},true);
function look(solid,hide){var c=hd.classList;
  /* вид меняем, пока шапка за краем, потом выпускаем */
  if(c.contains('hide')&&!hide){c.add('nt');c.toggle('solid',solid);hd.offsetWidth;c.remove('nt')}
  c.toggle('solid',solid);c.toggle('hide',hide)}
function st(){tk=false;if(mq.matches)return phone();var y=Math.max(0,scrollY),top=y<=30,past=y>hr.offsetHeight-90,c=hd.classList;
  if(Math.abs(y-y0)>6){dir=y>y0?1:-1;y0=y}
  if(!us.hidden&&Math.abs(y-y1)>120)drop(false);
  var hide=!top&&!past&&dir>0&&us.hidden,solid=top?false:hide?c.contains('solid'):true;
  look(solid,hide)}
hd.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible')){if(mq.matches)st();else hd.classList.remove('hide')}});
function req(){if(!tk){tk=true;requestAnimationFrame(st)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);requestAnimationFrame(function(){y0=y1=Math.max(0,scrollY);st()});
/* «Услуги»: список под шапкой */
function drop(on){us.hidden=!on;sh.hidden=!on;hd.classList.toggle('us',on);ub.setAttribute('aria-expanded',String(on));y1=scrollY}
ub.addEventListener('click',function(){drop(us.hidden)});
ub.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();drop(true);us.querySelector('a').focus({preventScroll:true})}});
hd.addEventListener('focusout',function(e){if(!us.hidden&&e.relatedTarget&&e.relatedTarget!==ub&&!us.contains(e.relatedTarget))drop(false)});
/* Меню */
var still=matchMedia('(prefers-reduced-motion:reduce)'),outT;
function menu(on,back){if(on===(!mn.hidden&&!mn.classList.contains('out')))return;if(on&&!us.hidden)drop(false);clearTimeout(outT);mn.classList.remove('out');sh.classList.remove('out');
  if(!on&&mq.matches&&!still.matches){mn.classList.add('out');sh.classList.add('out');outT=setTimeout(function(){mn.hidden=true;sh.hidden=true;mn.classList.remove('out');sh.classList.remove('out')},200)}else{mn.hidden=!on;sh.hidden=!on}
  root.classList.toggle('mn-open',on);d.body.style.overflow=on?'hidden':'';mb.setAttribute('aria-expanded',String(on));
  if(on){var sc=mn.querySelector('.mm-b');if(sc)sc.scrollTop=0;mn.querySelector('.mn-x').focus({preventScroll:true})}else if(back)mb.focus({preventScroll:true})}
/* Страница под меню не едет за пальцем: движение пропускаем только туда, где есть что прокручивать */
function hold(e){for(var n=e.target;n&&n!==mn.parentNode;n=n.parentElement){if(n.scrollHeight>n.clientHeight+1&&/auto|scroll/.test(getComputedStyle(n).overflowY)||n.scrollWidth>n.clientWidth+1&&/auto|scroll/.test(getComputedStyle(n).overflowX))return}if(e.cancelable)e.preventDefault()}
mn.addEventListener('touchmove',hold,{passive:false});sh.addEventListener('touchmove',function(e){if(!mn.hidden&&e.cancelable)e.preventDefault()},{passive:false});
mb.addEventListener('click',function(){menu(true)});
mn.addEventListener('click',function(e){if(e.target.closest('.mn-x'))menu(false,true);else if(e.target.closest('a[href^="#"]'))menu(false)});
mn.addEventListener('keydown',function(e){if(e.key!=='Tab')return;var f=[].filter.call(mn.querySelectorAll('a,button'),function(x){return x.getClientRects().length}),a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}});
sh.addEventListener('click',function(){drop(false);menu(false,true)});
us.addEventListener('click',function(e){if(e.target.closest('a'))drop(false)});
d.addEventListener('keydown',function(e){if(e.key!=='Escape')return;if(!us.hidden){drop(false);ub.focus({preventScroll:true})}else menu(false,true)});
addEventListener('resize',function(){if(!mn.hidden&&!mb.offsetParent)menu(false);if(!us.hidden&&!ub.offsetParent)drop(false)});
})();
/* фактура фона: Chrome считает шум заново при каждой перерисовке, поэтому один раз рисуем ту же плитку картинкой в точках этого экрана. Safari и Firefox остаются на исходной */
(function(){var R=document.documentElement;if(!navigator.userAgentData||!window.CSS||!CSS.supports('background-image','image-set(url("a") 2x)'))return;
var src={},urls=[],M=[];function mk(){var k=devicePixelRatio;M=[].slice.call(document.querySelectorAll('.ui,section.fr'));M.forEach(function(e){e.style.removeProperty('--grain');e.style.removeProperty('--speck')});document.body.style.backgroundImage='';urls.splice(0).forEach(function(u){URL.revokeObjectURL(u)});
  if(k>4||(240*k)%1||(300*k)%1)return;
  Promise.all(['grain','speck'].map(function(n){var t=src[n]||(src[n]=(/url\("(data:[^"]+)"\)/.exec(getComputedStyle(R).getPropertyValue('--'+n))||[])[1]);if(!t)throw 0;
    var w=+/width='(\d+)'/.exec(t)[1],px=w*k,im=new Image();im.src=t.replace("width='"+w+"' height='"+w+"'","width='"+px+"' height='"+px+"' viewBox='0 0 "+w+" "+w+"'");
    return im.decode().then(function(){var c=document.createElement('canvas'),g,N=8,h=Math.ceil(px/N);c.width=c.height=px;g=c.getContext('2d',{willReadFrequently:true});return new Promise(function(ok,no){(function part(i){if(i<N){g.save();g.beginPath();g.rect(0,i*h,px,h);g.clip();g.drawImage(im,0,0);g.restore();return later(function(){part(i+1)})}c.toBlob(function(b){if(!b)return no();var u=URL.createObjectURL(b),q=new Image();urls.push(u);q.src=u;q.decode().then(function(){ok([n,u])},no)})})(0)})})}))
  .then(function(a){var V=a.map(function(x){return 'image-set(url("'+x[1]+'") '+k+'x)'});if(getComputedStyle(document.body).backgroundImage!=='none')document.body.style.backgroundImage=V[0];
    /* по одному разделу за раз: замена сразу на всём документе пересчитывала все стили одной долгой задачей */
    (function put(i){if(k!==devicePixelRatio||!M[i])return;M[i].style.setProperty('--grain',V[0]);M[i].style.setProperty('--speck',V[1]);requestAnimationFrame(function(){later(function(){put(i+1)})})})(0)}).catch(function(){})}
/* рисуем полосами в свободные моменты, чтобы не задерживать касания */
function later(f){(window.requestIdleCallback||setTimeout)(f)}
function pusk(){window.__posle?window.__posle(function(){later(mk)}):later(mk)}
if(document.readyState==='complete')pusk();else addEventListener('load',pusk);
var z=0,was=devicePixelRatio;addEventListener('resize',function(){if(devicePixelRatio===was)return;was=devicePixelRatio;clearTimeout(z);z=setTimeout(mk,300)})})();
/* быстрые переходы: текст страницы приходит заранее, когда на ссылку навели или коснулись её. Саму страницу заранее не запускаем: счётчик посчитал бы визит, которого не было */
(function(){var d=document,c=navigator.connection,k=d.currentScript&&new URL('../',d.currentScript.src).href;if(!k||c&&(c.saveData||/2g/.test(c.effectiveType||'')))return;
var tut=location.href.split(/[?#]/)[0].replace(/index\.html$/,''),ne={not:{selector_matches:'[target=_blank],[download],[href^="#"],[aria-current]'}},put=new URL(k).pathname;
if(window.HTMLScriptElement&&HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules')){var s=d.createElement('script'),r={prefetch:[{where:{and:[{href_matches:put+'*'},ne]},eagerness:'moderate'}]};
  s.type='speculationrules';s.textContent=JSON.stringify(r);d.head.appendChild(s);return}
var est={};function zov(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank')return;var u=a.href.split('#')[0];if(u.indexOf(k)||u===tut||est[u]||/\.\w+$/.test(u))return;est[u]=1;fetch(u,{priority:'low',credentials:'same-origin'}).catch(function(){})}
d.addEventListener('touchstart',zov,{passive:true,capture:true});d.addEventListener('mouseover',zov,{passive:true})})();
/* бесконечные движения (лента отзывов, стрелка «листайте») стоят, пока их не видно */
addEventListener('load',function(){if(window.IntersectionObserver)setTimeout(function(){var o=new IntersectionObserver(function(e){e.forEach(function(x){x.target.classList.toggle('vne',!x.isIntersecting)})},{rootMargin:'100px'});
[].forEach.call(document.querySelectorAll('.n14d-marq,.mdots'),function(x){o.observe(x)})},1500)});
