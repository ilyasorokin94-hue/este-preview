/* ÉSTÉ: поиск по сайту. Список страниц — assets/poisk.json, его собирает .bb/zakon/zakon.py */
(function(){
var d=document,f=d.querySelector('.zk-q'),o=d.querySelector('.zk-f'),s=d.querySelector('.zk-st'),i=f.querySelector('input'),base=new URL('../',d.currentScript.src).href,P;
function norm(x){return x.toLowerCase().replace(/ё/g,'е')}
function osn(w){return w.length>4?w.slice(0,Math.max(4,w.length-2)):w}
function ishi(){var w=norm(i.value).match(/[a-zа-я0-9.]+/g)||[];o.textContent='';if(!w.length){s.textContent='';return}
  w=w.filter(function(x){return x.length>1||w.length===1}).map(osn);
  var r=P.map(function(p){var b=0,n=0;w.forEach(function(x){var re=new RegExp('(^|[^a-zа-я0-9])'+x.replace(/\./g,'\\.')),k=re.test(p.n)?6:0;if(re.test(p.k))k+=2;if(k)n++;b+=k});return{p:p,b:b,n:n}}).filter(function(x){return x.n===w.length});
  r.sort(function(a,b){return b.b-a.b});r=r.slice(0,20);
  s.textContent=r.length?'Найдено: '+r.length:'Ничего не нашлось. Попробуйте одно слово, например «коронка», или откройте карту сайта.';
  r.forEach(function(x){var l=d.createElement('li'),a=d.createElement('a'),t=d.createElement('span');a.href=base+x.p.u;a.textContent=x.p.t;t.textContent=x.p.d;l.appendChild(a);l.appendChild(t);o.appendChild(l)})}
f.addEventListener('submit',function(e){e.preventDefault();history.replaceState(null,'','?q='+encodeURIComponent(i.value));ishi()});
i.value=new URLSearchParams(location.search).get('q')||'';
fetch(f.dataset.json).then(function(r){return r.json()}).then(function(j){P=j.map(function(p){p.n=norm(p.t);p.k=norm(p.d+' '+p.k);return p});i.addEventListener('input',ishi);ishi()}).catch(function(){s.textContent='Поиск не загрузился. Откройте карту сайта.'});
})();
