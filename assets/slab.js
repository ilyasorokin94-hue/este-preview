/* ÉSTÉ: версия для слабовидящих. Собирает из текущей страницы один столбец крупного текста: заголовки, текст, ссылки, картинки.
   Не зависит от вёрстки секций, поэтому новые страницы работают сами. Источник — .bb/zakon/slab.js */
(function(){
'use strict';
if(window.esteSlab)return;window.esteSlab=1;
var d=document,root=d.documentElement,KEY='este-slab',baza=new URL('../',d.currentScript.src).href,main=d.querySelector('main')||d.body,N;
try{N=JSON.parse(localStorage.getItem(KEY))}catch(e){}N=N||{f:2,c:'bw',i:1};
function el(t,a,x){var n=d.createElement(t);for(var k in a||{})n.setAttribute(k,a[k]);if(x!=null)n.textContent=x;return n}
var st=el('style');st.textContent='html.slab{scroll-behavior:auto;scroll-padding-top:0;background:var(--sb)}html.slab body{display:block;background:var(--sb);overflow:auto!important}html.slab body>*:not(#slab):not(.zk-c){display:none!important}'+
'#slab,#slab *{box-sizing:border-box}html.slab{--sf:24px;--sb:#fff;--st:#000;--sa:#00308f}html.slab[data-f="1"]{--sf:20px}html.slab[data-f="3"]{--sf:30px}html.slab[data-c=wb]{--sb:#000;--st:#fff;--sa:#ffe14d}html.slab[data-c=bl]{--sb:#cfe6ff;--st:#06254d;--sa:#06254d}'+
'#slab{max-width:46em;margin:0 auto;padding:16px 20px 60px;background:var(--sb);color:var(--st);font:400 var(--sf)/1.55 Arial,Helvetica,sans-serif;letter-spacing:.03em;overflow-wrap:break-word}#slab a{color:var(--sa);text-decoration:underline;text-underline-offset:.15em}#slab a[href^=tel]{white-space:nowrap}#slab h1{font-size:1.6em}#slab h2{font-size:1.35em}#slab h3,#slab h4{font-size:1.12em}#slab :is(h1,h2,h3,h4){margin:1.1em 0 .4em;line-height:1.25;font-weight:700}#slab p{margin:.55em 0}#slab .l{padding-left:1em;border-left:3px solid var(--st)}#slab img{display:block;max-width:100%;height:auto;margin:.8em 0}html.slab[data-i="0"] #slab img{display:none}'+
'#slab .b{display:flex;flex-wrap:wrap;gap:10px 22px;padding:12px 0;border-bottom:3px solid var(--st);font-size:18px}#slab .b div{display:flex;flex-wrap:wrap;align-items:center;gap:8px}#slab button{min-width:46px;min-height:46px;padding:6px 14px;border:2px solid var(--st);border-radius:0;background:var(--sb);color:var(--st);font:inherit;cursor:pointer}#slab button[aria-pressed=true]{background:var(--st);color:var(--sb)}#slab .m{display:flex;flex-wrap:wrap;gap:8px 24px;padding:14px 0;border-bottom:1px solid var(--st)}#slab :focus-visible,html.slab .zk-c :focus-visible{outline:4px solid var(--sa);outline-offset:3px}'+
'html.slab .zk-c{left:10px;right:10px;top:auto;bottom:10px;width:auto;max-width:900px;margin:auto;border:3px solid var(--st);border-radius:0;background:var(--sb);color:var(--st);font:400 20px/1.45 Arial,sans-serif}html.slab .zk-c :is(span,em){color:inherit;font-size:18px}html.slab .zk-b button{font-size:19px;background:var(--st);color:var(--sb)}';
d.head.appendChild(st);
var S=el('main',{id:'slab'});
/* ---------- панель ---------- */
function panel(){var b=el('section',{class:'b','aria-label':'Настройки версии для слабовидящих'});
  function gr(t,k,v){var g=el('div',{role:'group','aria-label':t});g.appendChild(el('span',{'aria-hidden':'true'},t));v.forEach(function(x){var n=el('button',{type:'button','aria-label':t+': '+x[2],'aria-pressed':String(String(N[k])===String(x[0]))},x[1]);n.onclick=function(){N[k]=x[0];[].forEach.call(g.querySelectorAll('button'),function(y){y.setAttribute('aria-pressed',String(y===n))});save()};g.appendChild(n)});b.appendChild(g)}
  gr('Шрифт','f',[[1,'А','обычный'],[2,'А+','крупный'],[3,'А++','очень крупный']]);
  gr('Цвет','c',[['bw','Чёрный','чёрным по белому'],['wb','Белый','белым по чёрному'],['bl','Синий','тёмно-синим по голубому']]);
  gr('Картинки','i',[[1,'Есть','показывать'],[0,'Нет','скрыть']]);
  var x=el('button',{type:'button'},'Обычная версия');x.onclick=function(){try{localStorage.removeItem(KEY)}catch(e){}location.reload()};b.appendChild(x);return b}
function save(){root.dataset.f=N.f;root.dataset.c=N.c;root.dataset.i=N.i;try{localStorage.setItem(KEY,JSON.stringify(N))}catch(e){}}
/* ---------- текст страницы ---------- */
var NO='script,style,noscript,template,button,select,textarea,form,dialog,[hidden],[aria-hidden=true],.zk-c,.zk-s,.zk-x>summary,#zapis',BL='h1,h2,h3,h4,p,summary,dt,dd,tr,figcaption,blockquote';
function blok(n){var e=n.parentElement,b=e.closest(BL);if(b&&main.contains(b))return b;b=e.closest('li');if(b&&main.contains(b)&&!b.querySelector('h1,h2,h3,h4,p,ul'))return b;
  while(e!==main&&/^(inline|contents)$/.test(getComputedStyle(e).display))e=e.parentElement;return e}
/* слова из соседних блоков внутри одной строки не слипаются */
function korob(n){var e=n.parentElement;while(e!==main&&/^(inline|contents)$/.test(getComputedStyle(e).display))e=e.parentElement;return e}
function ssylka(a){var h=a.getAttribute('href');return h&&h!=='#'&&!a.classList.contains('js-zapis')&&!/^javascript/.test(h)?a.href:''}
function tekst(){var w=d.createTreeWalker(main,5,{acceptNode:function(n){if(n.nodeType===3)return /\S/.test(n.data)?1:3;if(n.matches(NO)||n.localName==='svg')return 2;return n.id||n.localName==='img'?1:3}}),n,last=null,kor=null,p=null,a0=null,a1=null,out=d.createDocumentFragment(),metki=[],bylo={};
  while(n=w.nextNode()){
    if(n.nodeType===1){if(n.id)metki.push(n.id);
      if(n.localName==='img'&&n.alt&&(+n.getAttribute('width')||n.width)>200&&!bylo[n.alt]){bylo[n.alt]=1;var im=el('img',{alt:n.alt,loading:'lazy',src:n.currentSrc||n.src});if(n.width){im.width=+n.getAttribute('width')||n.width;im.height=+n.getAttribute('height')||n.height}out.appendChild(im);last=null}
      continue}
    var b=blok(n);if(b!==last){var h=b.closest('h1,h2,h3,h4'),t=h?h.localName:'p';p=el(t,b.closest('li')&&!h?{class:'l'}:b.localName==='summary'?{class:'q'}:{});if(b.localName==='summary')p.style.fontWeight='700';metki.forEach(function(m){p.appendChild(el('span',{'data-m':m}))});metki=[];out.appendChild(p);last=b;a0=null}
    var kr=korob(n),razn=kr!==kor;kor=kr;if(razn&&p.childNodes.length)p.appendChild(d.createTextNode(' '));
    var s=n.parentElement.closest('a[href]'),u=s&&ssylka(s),x=n.data.replace(/\s+/g,' ');
    if(u){if(a0===s&&razn)a1.appendChild(d.createTextNode(' '));if(a0!==s){a1=el('a',{href:u});if(s.target)a1.target='_blank',a1.rel='noopener';p.appendChild(a1);a0=s}a1.appendChild(d.createTextNode(x))}else{a0=null;p.appendChild(d.createTextNode(x))}
  }
  [].forEach.call(out.querySelectorAll('p,h1,h2,h3,h4'),function(q){for(var i=0;i<q.childNodes.length;i++){var c=q.childNodes[i];if(c.nodeType===3&&c.data===' '&&c.nextSibling&&/^\s*[.,:;!?»)]/.test(c.nextSibling.textContent))c.data=''}});return out}
function kMetke(h){if(h.length<2)return;var m=S.querySelector('[data-m="'+CSS.escape(decodeURIComponent(h.slice(1)))+'"]');if(m)m.parentNode.scrollIntoView()}
S.appendChild(panel());
var m=el('nav',{class:'m','aria-label':'Разделы сайта'});[['','Главная'],['uslugi/','Услуги'],['ceny/','Цены'],['vrachi/','Врачи'],['o-nas/','О нас'],['#kontakty','Контакты'],['karta/','Карта сайта'],['poisk/','Поиск'],['dokumenty/','Все документы']].forEach(function(x){m.appendChild(el('a',{href:baza+x[0]},x[1]))});
var tl=el('a',{href:'tel:+79060758938',style:'white-space:normal'},'Записаться: ');tl.appendChild(el('span',{style:'white-space:nowrap'},'+7 (906) 075-89-38'));m.appendChild(tl);S.appendChild(m);
S.appendChild(tekst());
var ck=el('button',{type:'button','data-cookie':''},'Настройки cookie');S.appendChild(ck);
var q=main.querySelector('.zk-q');if(q){S.insertBefore(q,S.children[2]);var f=main.querySelector('.zk-f');if(f)S.insertBefore(f,S.children[3])}
main.removeAttribute('id');d.body.insertBefore(S,d.body.firstChild);root.classList.add('slab');save();kMetke(location.hash);
addEventListener('hashchange',function(){kMetke(location.hash)});
S.addEventListener('click',function(e){var a=e.target.closest('a[href*="#"]');if(a&&a.href.split('#')[0]===location.href.split('#')[0]){e.preventDefault();kMetke('#'+a.href.split('#')[1])}});
})();
