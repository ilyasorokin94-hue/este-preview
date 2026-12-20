/* Общие страницы «Услуги» и «Цены»: липкая строка разделов и поиск по прайсу */
(function(){
var d=document,R=d.documentElement,hd=d.getElementById('hd'),nav=d.querySelector('.us-n');if(!nav)return;
var box=nav.firstElementChild,L=[].slice.call(nav.querySelectorAll('a')),S=L.map(function(a){return d.getElementById(a.getAttribute('href').slice(1))}),cur=-1,tk=false,
 calm=matchMedia('(prefers-reduced-motion:reduce)');
/* строка стоит под шапкой, а когда шапка уезжает — у верхнего края */
function upd(){tk=false;var c=hd.classList,ph=innerWidth<=820,h=c.contains('hide')?0:hd.offsetHeight+hd.offsetTop;R.style.setProperty('--nt',(h?h+(ph?6:8):ph?0:10)+'px');
 var y=nav.getBoundingClientRect().bottom+Math.min(160,innerHeight*.22),k=-1;S.forEach(function(s,i){if(s.getClientRects().length&&s.getBoundingClientRect().top<=y)k=i});
 if(k===cur)return;if(L[cur])L[cur].removeAttribute('aria-current');cur=k;if(k<0)return;L[k].setAttribute('aria-current','true');
 var x=L[k].offsetLeft-(box.clientWidth-L[k].offsetWidth)/2;box.scrollTo({left:x,behavior:calm.matches?'auto':'smooth'})}
function req(){if(!tk){tk=true;requestAnimationFrame(upd)}}
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);new MutationObserver(req).observe(hd,{attributes:true,attributeFilter:['class']});upd();
/* поиск: каждое слово запроса ищем по началу, окончание не важно */
var q=d.getElementById('ce-q');if(!q)return;
var f=q.form,x=f.querySelector('button'),n=d.querySelector('.ce-n'),pusto=d.querySelector('.ce-0'),G=[].slice.call(d.querySelectorAll('.ce-g')),I=G.map(function(g){return [].slice.call(g.querySelectorAll('li'))}),vs=n.innerHTML;
function skl(k){var a=k%10,b=k%100;return k+(a===1&&b!==11?' позиция':a>1&&a<5&&(b<12||b>14)?' позиции':' позиций')}
function kor(w){return w.length>7?w.slice(0,-3):w.length>5?w.slice(0,-2):w.length>4?w.slice(0,-1):w}
function ishchi(){var W=q.value.toLowerCase().replace(/ё/g,'е').split(/[^a-zа-я0-9]+/).filter(function(w){return w.length>1||/\d/.test(w)}).map(kor),k=0;
 G.forEach(function(g,i){var m=0;I[i].forEach(function(li){var t=' '+li.getAttribute('data-q').replace(/[^a-zа-я0-9]+/g,' '),ok=W.every(function(w){return t.indexOf(' '+w)>=0});li.hidden=!ok;if(ok)m++});g.hidden=!m;L[i].hidden=!m;k+=m});
 x.hidden=!q.value;pusto.hidden=k>0;n.innerHTML=W.length?(k?'Нашлось: '+skl(k):''):vs;R.classList.toggle('ce-on',W.length>0);cur=-1;req()}
/* начали печатать — поле уходит наверх, найденное сразу под ним */
q.addEventListener('input',function(){var was=R.classList.contains('ce-on');ishchi();if(!was&&q.value){var t=q.getBoundingClientRect().top+scrollY-(innerWidth<=820?76:100);if(t>scrollY)scrollTo({top:t,behavior:calm.matches?'auto':'smooth'})}});x.addEventListener('click',function(){q.value='';ishchi();q.focus()});
f.addEventListener('submit',function(e){e.preventDefault();ishchi();q.blur()});
if(q.value)ishchi();
})();
