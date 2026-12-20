/* ÉSTÉ: окно cookie, Метрика после согласия, версия для слабовидящих. Один файл на весь сайт.
   Источник — .bb/zakon/zakon.js в базе проекта; на сайт его кладёт .bb/zakon/zakon.py.
   ЗАПУСК МЕТРИКИ: впишите номер счётчика в METRIKA. Пока 0, счётчика нет и к Яндексу сайт не обращается.
   После смены номера окно спросит согласие заново. */
(function(){
'use strict';
var METRIKA=0;
var d=document,root=d.documentElement,src=d.currentScript&&d.currentScript.src;if(!src)return;
var baza=new URL('../',src).href,ver=src.split('?')[1]||'',KEY='este-cookie',SLAB='este-slab',GOD=365*864e5;
/* стили: на страницах документов уже стоят в <head>, на остальных грузятся после страницы */
var css=d.querySelector('link[href*="assets/zakon.css"]'),gotovo=!!css,potom=null;
if(!css){css=d.createElement('link');css.rel='stylesheet';css.href=baza+'assets/zakon.css'+(ver?'?'+ver:'');css.onload=function(){gotovo=true;if(potom)potom()};d.head.appendChild(css)}
var okno=null,kto=null,rabotaet=false,pamyat=null;

/* ---------- выбор посетителя: {a:1|0 аналитика, m:номер счётчика, t:когда} ---------- */
function vybor(){var v=pamyat;try{v=JSON.parse(localStorage.getItem(KEY))||v}catch(e){}
  return v&&v.m===METRIKA&&Date.now()-v.t<GOD?v:null}
function zapomnit(a){pamyat={a:a?1:0,m:METRIKA,t:Date.now()};try{localStorage.setItem(KEY,JSON.stringify(pamyat))}catch(e){}}

/* ---------- Метрика: только после «Принять» ---------- */
function cel(imya,p){if(rabotaet&&window.ym)window.ym(METRIKA,'reachGoal',imya,p)}
function start(){var v=vybor();if(rabotaet||!METRIKA||!v||!v.a)return;rabotaet=true;
  [].forEach.call(d.querySelectorAll('input,textarea'),function(n){n.classList.add('ym-disable-keys')});
  (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a)})(window,d,'script','https://mc.yandex.ru/metrika/tag.js?id='+METRIKA,'ym');
  window.ym(METRIKA,'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});
  if(/\/ceny\/(index\.html)?$/.test(location.pathname))cel('prices')}
function steret(){var h=location.hostname.split('.'),dom=[''];for(var i=0;i<h.length-1;i++)dom.push('; domain=.'+h.slice(i).join('.'));
  d.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^_ym|^yandexuid$|^yuidss$|^ymex$/.test(n))dom.forEach(function(x){d.cookie=n+'=; Max-Age=0; path=/'+x})});
  ['localStorage','sessionStorage'].forEach(function(s){try{Object.keys(window[s]).forEach(function(k){if(/^_ym/.test(k))window[s].removeItem(k)})}catch(e){}})}
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||!rabotaet)return;var h=a.getAttribute('href');
  if(/^tel:/.test(h))cel('phone');else if(/^https:\/\/(t\.me|wa\.me)\//.test(h))cel('messenger');else if(/yandex\.ru\/maps/.test(h))cel('route')});
/* форма заявки сообщает о шагах без имени, телефона и текста */
addEventListener('este:zapis',function(e){var x=e.detail||{};if(x.event)cel(x.event,{mesto:x.mesto,tema:x.tema,stranica:x.stranica})});

/* ---------- окно ---------- */
var LINK='<a href="'+baza+'privacy/#cookie">Подробнее</a>';
var VID={
 vopros:'<p>Счётчик посещений Яндекс&nbsp;Метрика включаем только с&nbsp;вашего согласия. '+LINK+' <button type="button" class="zk-t" data-ck="nastr">Настройки</button></p>'+
  '<div class="zk-b"><button type="button" data-ck="vse">Принять</button><button type="button" data-ck="min">Только необходимые</button></div>',
 nastr:'<p class="zk-h" id="zk-h">Настройки cookie</p>'+
  '<div class="zk-r"><div><b>Необходимые</b><span>Ваш выбор в этом окне и настройки версии для слабовидящих</span></div><em>Включены</em></div>'+
  '<label class="zk-r"><div><b>Аналитика</b><span>Яндекс&nbsp;Метрика: какие страницы смотрят и куда нажимают. '+LINK+'</span></div><input type="checkbox" role="switch"></label>'+
  '<div class="zk-b"><button type="button" data-ck="sohr">Сохранить</button><button type="button" data-ck="vse">Принять все</button></div>'};
function pokaz(vid,fokus){
  if(!gotovo){potom=function(){pokaz(vid,fokus)};return}
  if(!okno){okno=d.createElement('section');okno.className='zk-c';okno.setAttribute('aria-label','Выбор cookie');okno.tabIndex=-1;okno.addEventListener('click',nazhali);okno.addEventListener('keydown',function(e){if(e.key==='Escape'&&okno.dataset.vid==='nastr'){e.stopPropagation();if(vybor())skryt();else pokaz('vopros',true)}});d.body.appendChild(okno)}
  okno.dataset.vid=vid;okno.innerHTML=VID[vid];okno.hidden=false;okno.classList.remove('zk-off');
  /* место под окном внизу страницы, чтобы оно не закрыло конец подвала */
  root.classList.add('zk-on');root.style.setProperty('--zk',okno.offsetHeight+16+'px');
  if(vid==='nastr'){var v=vybor();okno.querySelector('input').checked=!!(v&&v.a)}
  if(fokus)okno.focus({preventScroll:true})}
function skryt(){if(!okno||okno.hidden)return;var vnutri=okno.contains(d.activeElement);okno.hidden=true;root.classList.remove('zk-on');if(vnutri&&kto&&kto.isConnected)kto.focus({preventScroll:true});kto=null}
function nazhali(e){var b=e.target.closest('[data-ck]');if(!b)return;var c=b.dataset.ck;if(c==='nastr')return pokaz('nastr',true);
  var a=c==='vse'||c==='sohr'&&okno.querySelector('input').checked;zapomnit(a);skryt();
  if(a)start();else{steret();if(rabotaet)location.reload()}}

/* Вопрос появляется, когда человек начал листать, и уступает место кнопке записи, если она остановилась под окном.
   Под меню, панелью услуг, окном записи и при вводе в форму его прячет zakon.css */
var MESTA='.js-zapis,a[href$="#zapis-k-vrachu"],form button',T=0;
function sverit(){if(vybor())return;var dalee=scrollY>40;
  if(dalee&&(!okno||okno.hidden)&&gotovo)pokaz('vopros');
  if(!okno||okno.hidden||okno.dataset.vid!=='vopros'||okno.contains(d.activeElement))return;
  var o=okno.getBoundingClientRect();
  okno.classList.toggle('zk-off',!dalee||[].some.call(d.querySelectorAll(MESTA),function(n){var q=n.getBoundingClientRect();return q.width>0&&q.bottom>o.top-8&&q.top<o.bottom+8&&q.right>o.left&&q.left<o.right&&!n.closest('.hd')}))}
function listaet(){clearTimeout(T);T=setTimeout(sverit,140)}

/* ---------- версия для слабовидящих: отдельный файл, грузится только тем, кто её включил ---------- */
function slab(){var s=d.createElement('script');s.src=baza+'assets/slab.js'+(ver?'?'+ver:'');d.head.appendChild(s)}
d.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-cookie],[data-slab]');if(!t)return;e.preventDefault();
  if(t.hasAttribute('data-cookie')){kto=t;pokaz('nastr',true)}
  else{try{localStorage.setItem(SLAB,'{"f":2,"c":"bw","i":1}')}catch(x){}scrollTo(0,0);slab()}});
addEventListener('storage',function(e){if(e.key!==KEY)return;var v=vybor();if(v){if(okno)skryt();if(v.a)start();else if(rabotaet)location.reload()}});

try{if(localStorage.getItem(SLAB))slab()}catch(e){}
if(vybor())start();
else{steret();addEventListener('scroll',listaet,{passive:true});addEventListener('resize',listaet);listaet()}
})();
