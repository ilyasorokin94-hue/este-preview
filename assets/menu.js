(function(){
var d=document,R=new URL('../',d.currentScript.src).href,D=[["estetika","Виниры и эстетика",[["esteticheskaya-stomatologiya","Эстетическая стоматология"],["viniry","Виниры"],["viniry/e-max","Виниры E.max"],["viniry/gollivudskaya-ulybka","Голливудская улыбка"],["restavraciya","Художественная реставрация"]]],["koronki-i-protezy","Коронки и протезы",[["protezirovanie","Протезирование зубов"],["koronki","Коронки на зуб"],["koronki/cirkonievye","Циркониевые коронки"],["koronki/keramicheskie","Керамические коронки E.max"],["koronki/na-implant","Коронка на имплант"],["koronki/vremennye","Временная коронка"],["nakladki-i-vkladki","Керамические накладки"]]],["brekety-i-elajnery","Брекеты и элайнеры",[["ortodontiya","Исправление прикуса"],["brekety","Брекеты"],["elajnery","Элайнеры"],["detskaya-ortodontiya","Детский ортодонт"],["elajnery/detskie","Детские элайнеры"],["brekety/snyatie","Снятие брекетов"],["retejnery","Ретейнеры"],["ortodonticheskie-mini-vinty","Ортодонтические мини-винты"]]],["lechenie","Лечение зубов",[["lechenie-kariesa","Лечение кариеса"],["lechenie-kariesa/plomba","Пломба на зуб"],["lechenie-kariesa/prisheechnyj","Пришеечный кариес"],["lechenie-pulpita","Лечение пульпита"],["lechenie-periodontita","Лечение периодонтита"],["lechenie-kanalov","Лечение каналов зуба"],["lechenie-pod-mikroskopom","Лечение зубов под микроскопом"],["restavraciya/steklovolokonnyj-shtift","Стекловолоконный штифт"]]],["implanty","Имплантация",[["implantaciya","Имплантация зубов"],["implantaciya/straumann","Импланты Straumann"],["implantaciya/dentium","Импланты Dentium"],["all-on-4","All-on-4"],["sinus-lifting","Синус-лифтинг"]]],["udalenie-i-desny","Удаление и дёсны",[["hirurgiya","Удаление зубов"],["udalenie-zuba-mudrosti","Удаление зуба мудрости"],["retsessiya-desny","Лечение рецессии десны"],["plastika-desny","Пластика десны"]]],["chistka-i-otbelivanie","Чистка и отбеливание",[["gigiena","Профессиональная чистка зубов"],["gigiena/ultrazvukovaya-chistka","Ультразвуковая чистка зубов"],["otbelivanie","Отбеливание зубов"],["otbelivanie/zoom","Отбеливание Zoom 4"]]],["snimki","Консультация и снимки",[["diagnostika","КТ зубов и 3D-сканирование"],["konsultaciya","Консультация стоматолога"],["panoramnyj-snimok","Панорамный снимок зубов"],["pricelnyj-snimok","Прицельный снимок зуба"]]],["sustav","Сустав и мышцы",[["vnchs","Лечение ВНЧС"],["splint-terapiya","Сплинт-терапия"]]]],K=[['estetika','koronki-i-protezy'],['brekety-i-elajnery','sustav'],['lechenie','udalenie-i-desny'],['implanty','chistka-i-otbelivanie','snimki']],
hd=d.getElementById('hd'),mn=d.getElementById('mn'),us=d.getElementById('hd-u'),ub=d.querySelector('.js-us'),mo=d.querySelector('.js-mu'),mb=d.querySelector('.mm-b'),mu=d.getElementById('mm-u');
if(!us||!ub)return;
var tut=location.href.split(/[?#]/)[0].replace(/index\.html$/,'');
function a(p,n,c){var h=R+p;return '<a'+(c?' class="'+c+'"':'')+(h===tut?' aria-current="page"':' href="'+h+'"')+'>'+n+'</a>'}
function li(r){return r[2].map(function(x){return '<li>'+a(x[0]+'/',x[1])+'</li>'}).join('')}
function svoj(r){return r[2].some(function(x){return R+x[0]+'/'===tut})}
var st=d.createElement('style');st.textContent=
'.ui .hd-u.pn{overflow:visible;max-height:none;padding:0;font-size:17px}.ui .js-us:focus-visible{outline-offset:-7px}'+
'.hd-u.pn::before{content:"";position:absolute;left:0;right:0;bottom:100%;height:14px}'+
'.pn-s{display:flex;flex-direction:column;max-height:calc(100vh - 104px);max-height:calc(100svh - 104px);padding:clamp(18px,3.2vh,32px) var(--px) clamp(16px,2.6vh,26px)}'+
'.hd.solid .pn-s{padding-inline:clamp(24px,2.6vw,44px)}'+
'.pn-g{flex:0 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:rgba(235,224,208,.4) transparent;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0 clamp(22px,2.8vw,56px)}'+
'.pn-g section+section{margin-top:clamp(14px,2.4vh,26px)}'+
'.pn-g p{margin:0 0 6px;font:italic 400 22px/1.15 var(--serif);color:var(--glow)}'+
'.ui .hd-u.pn ul{display:block}'+
'.ui .hd-u.pn li a{display:block;padding:clamp(4px,.72vh,7px) 0;border:0;font-size:17px;line-height:1.28;color:#F6F0E6;text-wrap:balance}'+
'.ui .hd-u.pn li a[href]:hover{color:var(--glow);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px}'+
'.ui .hd-u.pn li a[aria-current],.ui .mm-u a[aria-current]{color:var(--glow)}'+
'.pn-f{flex:none;display:flex;gap:12px;margin-top:clamp(12px,2.2vh,24px);padding-top:clamp(14px,2.2vh,22px);border-top:1px solid rgba(235,224,208,.2)}'+
'.ui .pn-f a{display:inline-flex;align-items:center;justify-content:center;min-width:190px;height:48px;padding:0 26px;border:1px solid rgba(246,240,230,.5);border-radius:99px;font-size:17px}'+
'.ui .pn-f a[href]:first-child{background:#F6F0E6;border-color:#F6F0E6;color:#2A211C}.ui .pn-f a[href]:hover{background:var(--glow);border-color:var(--glow);color:#2A211C}.ui .pn-f a:not([href]){opacity:.55}'+
'@media (min-width:821px){.hd-u.pn:not([hidden]){animation:pn .22s ease-out}}@keyframes pn{from{opacity:0;translate:0 -6px}}'+
'@media (max-width:1100px){.pn-g{grid-template-columns:repeat(3,minmax(0,1fr))}.pn-g>div:last-child{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 clamp(22px,2.8vw,56px);margin-top:20px}.pn-g>div:last-child section{margin-top:0!important}}'+
'@media (max-height:800px){.pn-g section+section{margin-top:12px}.pn-g p{margin-bottom:3px}.ui .hd-u.pn li a{padding:3.5px 0}.ui .pn-f a{height:44px}}'+
'@media (prefers-reduced-motion:reduce){.hd-u.pn,.mm-u *{animation:none!important;transition:none!important}}'+
'@media (max-width:820px){.mm-u{flex:1 1 auto;min-height:0;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding:0 var(--mx) 14px}'+
'.ui .js-mb{display:flex;align-items:center;gap:12px;min-height:48px;padding-right:24px;font:italic 400 21px/1 var(--serif);color:var(--glow)}'+
'.js-mb svg,.mu-r svg{flex:none;width:14px;height:9px;fill:none;stroke:var(--glow);stroke-width:1.2}.js-mb svg{transform:rotate(90deg)}'+
'.mu-v{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:4px 0 14px}'+
'.ui .mu-v a{display:grid;place-items:center;min-height:50px;border:1px solid rgba(246,240,230,.42);border-radius:99px;font-size:18px}.ui .mu-v a:not([href]){opacity:.6}'+
'.ui .mu-r{display:flex;justify-content:space-between;align-items:center;gap:14px;width:100%;min-height:56px;padding:0 4px 0 0;border-top:1px solid rgba(235,224,208,.2);font:300 22px/1.15 var(--sans);text-align:left}'+
'.mu-r svg{transition:transform .25s}.ui .mu-r[aria-expanded=true]{color:var(--glow)}.mu-r[aria-expanded=true] svg{transform:rotate(180deg)}'+
'.mm .mm-u ul{display:block;max-height:none;margin:0;padding:0 0 12px}.mm .mm-u ul[hidden]{display:none}.mm-1 .mm-u ul+ul{padding-left:0!important;border:0}'+
'.ui .mm-u li a{display:flex;align-items:center;min-height:48px;padding:6px 0 6px 18px;font:400 18px/1.2 var(--sans);color:#F6F0E6}}';
d.head.appendChild(st);
var gotovo=false;
function panel(){if(gotovo)return;gotovo=true;us.classList.add('pn');
us.innerHTML='<div class="pn-s"><div class="pn-g">'+K.map(function(c){return '<div>'+c.map(function(i){var r=D.filter(function(x){return x[0]===i})[0];return '<section aria-label="'+r[1]+'"><p>'+r[1]+'</p><ul>'+li(r)+'</ul></section>'}).join('')+'</div>'}).join('')+'</div><div class="pn-f">'+a('uslugi/','Все услуги')+a('ceny/','Цены')+'</div></div>'}
var ua=d.querySelector('.us-a'),T=0,sam=false,kogda=0,kl=false;
function shchelk(){kl=true;ub.click();kl=false}
function vhod(e){if(e.pointerType!=='mouse')return;clearTimeout(T);panel();if(us.hidden)T=setTimeout(function(){if(us.hidden){sam=true;kogda=performance.now();shchelk()}},110)}
function vyhod(e){if(e.pointerType!=='mouse')return;clearTimeout(T);T=setTimeout(function(){if(!us.hidden&&sam&&!us.contains(d.activeElement)){sam=false;shchelk()}},380)}
[ua,ub,us].forEach(function(x){if(!x)return;x.addEventListener('pointerenter',vhod);x.addEventListener('pointerleave',vyhod)});
ub.addEventListener('click',function(e){panel();if(kl)return;clearTimeout(T);if(sam&&!us.hidden&&performance.now()-kogda<900){e.stopImmediatePropagation();sam=false;return}sam=false},true);
ub.addEventListener('keydown',panel,true);ub.addEventListener('focus',panel);
if(!us.hidden)panel();
if(!mo||!mb||!mu)return;
var S='<svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"/></svg>',est=false;
function spisok(){if(est)return;est=true;
mu.innerHTML='<button class="js-mb" type="button">'+S+'Меню</button><div class="mu-v">'+a('uslugi/','Все услуги')+a('ceny/','Цены')+'</div>'+D.map(function(r){var o=svoj(r);return '<button class="mu-r" type="button" aria-expanded="'+o+'" aria-controls="mu-'+r[0]+'">'+r[1]+S+'</button><ul id="mu-'+r[0]+'"'+(o?'':' hidden')+'>'+li(r)+'</ul>'}).join('')}
function ekran(on,fok){spisok();mu.hidden=!on;mb.hidden=on;mu.scrollTop=0;mo.setAttribute('aria-expanded',String(on));if(fok)(on?mu.querySelector('.js-mb'):mo).focus({preventScroll:true})}
mo.addEventListener('click',function(){ekran(true,1)});
mu.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.matches('.js-mb'))return ekran(false,1);
var on=b.getAttribute('aria-expanded')!=='true';mu.querySelectorAll('.mu-r').forEach(function(x){var y=x===b&&on;x.setAttribute('aria-expanded',String(y));x.nextElementSibling.hidden=!y});
if(on){var z=b.getBoundingClientRect(),m=mu.getBoundingClientRect(),n=b.nextElementSibling.getBoundingClientRect();if(z.top<m.top||n.bottom>m.bottom)mu.scrollTop+=z.top-m.top}});
new MutationObserver(function(){if(mn.hidden&&est)ekran(false)}).observe(mn,{attributes:true,attributeFilter:['hidden']});
})();
