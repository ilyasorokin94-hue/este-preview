/* ÉSTÉ: страницы документов. Подсветка раздела в меню, раскрытие длинных текстов по ссылке, при поиске в браузере и печати.
   Источник — .bb/zakon/zakon.dok.js в базе проекта */
(function(){
'use strict';
var d=document,M=d.querySelector('.zk-s');if(!M)return;
var X=[].slice.call(d.querySelectorAll('.zk-x')),tut=M.querySelector('summary b'),tel=matchMedia('(max-width:820px)');
/* ссылка на раздел раскрывает его текст */
function raskryt(h){var e=h&&h.length>1&&d.getElementById(decodeURIComponent(h.slice(1)));if(!e)return null;
  var x=e.closest('.zk-x')||e.querySelector('.zk-x');if(x)x.open=true;return e}
d.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(a){raskryt(a.getAttribute('href'));if(tel.matches&&M.contains(a))M.open=false;return}
  var s=e.target.closest('.zk-sv');if(s){var x=s.closest('.zk-x');x.open=false;x.parentNode.scrollIntoView();x.querySelector('summary').focus({preventScroll:true})}},true);
/* прямая ссылка: сразу на место, без долгой прокрутки; после загрузки шрифтов место уточняем, если человек ещё не листал */
function poAdresu(){var e=raskryt(location.hash),svoya=true;if(!e)return;function tuda(){if(svoya)e.scrollIntoView({behavior:'instant'})}
  ['wheel','touchstart','keydown','pointerdown'].forEach(function(t){addEventListener(t,function(){svoya=false},{once:true,passive:true})});
  requestAnimationFrame(tuda);addEventListener('load',function(){setTimeout(tuda,60)});if(d.fonts)d.fonts.ready.then(tuda);setTimeout(function(){svoya=false},2500)}
addEventListener('hashchange',function(){raskryt(location.hash)});if(location.hash)poAdresu();
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&tel.matches&&M.open){M.open=false;M.querySelector('summary').focus()}});
d.addEventListener('click',function(e){if(tel.matches&&M.open&&!M.contains(e.target))M.open=false});
tel.addEventListener('change',function(){M.open=!tel.matches});
/* браузер, который сам не раскрывает текст при поиске по странице, получает его открытым */
if(!('onbeforematch' in d.body))X.forEach(function(x){x.open=true});
var B=[];addEventListener('beforeprint',function(){B=X.filter(function(x){return!x.open});B.forEach(function(x){x.open=true})});
addEventListener('afterprint',function(){B.forEach(function(x){x.open=false});B=[]});
/* текущий раздел */
var L={},C=[],vid=new Set(),cur;
[].forEach.call(M.querySelectorAll('a[href^="#"]'),function(a){var id=a.getAttribute('href').slice(1),e=d.getElementById(id);if(e){L[id]=a;C.push(e)}});
if(!C.length||!window.IntersectionObserver)return;
var O=new IntersectionObserver(function(E){E.forEach(function(e){if(e.isIntersecting)vid.add(e.target);else vid.delete(e.target)});
  var t=C.filter(function(e){return vid.has(e)}).pop();if(!t||t===cur)return;cur=t;
  for(var k in L)if(k===t.id)L[k].setAttribute('aria-current','true');else L[k].removeAttribute('aria-current');
  var a=L[t.id];if(tut)tut.textContent=a.textContent;
  if(!tel.matches&&M.scrollHeight>M.clientHeight){var r=a.getBoundingClientRect(),m=M.getBoundingClientRect();if(r.top<m.top+20||r.bottom>m.bottom-20)M.scrollTop+=r.top-m.top-m.height/2}
},{rootMargin:'-22% 0px -70% 0px'});C.forEach(function(e){O.observe(e)});
})();
