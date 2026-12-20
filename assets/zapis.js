/* Форма заявки ÉSTÉ: одна на весь сайт. Окно по кнопкам .js-zapis и такой же блок в контактах.
   ЗАПУСК: впишите в ADRES адрес приёмника заявок. Пока строка пустая, форма ничего не отправляет и честно об этом пишет.
   Приёмник получает POST (multipart/form-data) и отвечает JSON {"ok":true}. Поля и проверки описаны в документе о форме.
   Новая услуга: добавьте строку в USLUGI. Кнопка с особой темой: data-zapis="vrachi/kurya" или data-zapis="viniry". */
(function(){
'use strict';
var ADRES='';
var ZHDAT=20000; /* сколько ждём ответа, мс */
var TEL='+79060758938',TEL_V='+7 (906) 075-89-38';
var VRACHI=[['vrachi/kurya','Ольга Куря, стоматолог-ортопед'],['vrachi/saitgareeva','Алия Саитгареева, стоматолог-терапевт'],['vrachi/mosesova','Галина Мосесова, стоматолог-хирург-имплантолог'],['vrachi/tiunova','Валерия Тиунова, стоматолог-ортодонт']];
var USLUGI=[
  ['Виниры и эстетика', [['esteticheskaya-stomatologiya', 'Эстетическая стоматология'], ['viniry', 'Виниры'], ['viniry/e-max', 'Виниры E.max'], ['viniry/gollivudskaya-ulybka', 'Голливудская улыбка'], ['restavraciya', 'Художественная реставрация']]],
  ['Коронки и протезы', [['protezirovanie', 'Протезирование зубов'], ['koronki', 'Коронки на зуб'], ['koronki/cirkonievye', 'Циркониевые коронки'], ['koronki/keramicheskie', 'Керамические коронки E.max'], ['koronki/na-implant', 'Коронка на имплант'], ['koronki/vremennye', 'Временная коронка'], ['nakladki-i-vkladki', 'Керамические накладки']]],
  ['Брекеты и элайнеры', [['ortodontiya', 'Исправление прикуса'], ['brekety', 'Брекеты'], ['elajnery', 'Элайнеры'], ['detskaya-ortodontiya', 'Детский ортодонт'], ['elajnery/detskie', 'Детские элайнеры'], ['brekety/snyatie', 'Снятие брекетов'], ['retejnery', 'Ретейнеры'], ['ortodonticheskie-mini-vinty', 'Ортодонтические мини-винты']]],
  ['Лечение зубов', [['lechenie-kariesa', 'Лечение кариеса'], ['lechenie-kariesa/plomba', 'Пломба на зуб'], ['lechenie-kariesa/prisheechnyj', 'Пришеечный кариес'], ['lechenie-pulpita', 'Лечение пульпита'], ['lechenie-periodontita', 'Лечение периодонтита'], ['lechenie-kanalov', 'Лечение каналов зуба'], ['lechenie-pod-mikroskopom', 'Лечение зубов под микроскопом'], ['restavraciya/steklovolokonnyj-shtift', 'Стекловолоконный штифт']]],
  ['Имплантация', [['implantaciya', 'Имплантация зубов'], ['implantaciya/straumann', 'Импланты Straumann'], ['implantaciya/dentium', 'Импланты Dentium'], ['all-on-4', 'All-on-4'], ['sinus-lifting', 'Синус-лифтинг']]],
  ['Удаление и дёсны', [['hirurgiya', 'Удаление зубов'], ['udalenie-zuba-mudrosti', 'Удаление зуба мудрости'], ['retsessiya-desny', 'Лечение рецессии десны'], ['plastika-desny', 'Пластика десны']]],
  ['Чистка и отбеливание', [['gigiena', 'Профессиональная чистка зубов'], ['gigiena/ultrazvukovaya-chistka', 'Ультразвуковая чистка зубов'], ['otbelivanie', 'Отбеливание зубов'], ['otbelivanie/zoom', 'Отбеливание Zoom 4']]],
  ['Консультация и снимки', [['diagnostika', 'КТ зубов и 3D-сканирование'], ['konsultaciya', 'Консультация стоматолога'], ['panoramnyj-snimok', 'Панорамный снимок зубов'], ['pricelnyj-snimok', 'Прицельный снимок зуба']]],
  ['Сустав и мышцы', [['vnchs', 'Лечение ВНЧС'], ['splint-terapiya', 'Сплинт-терапия']]]
];

var d=document,okno=d.getElementById('zapis'),src=d.currentScript&&d.currentScript.src;if(!src)return;
var baza=new URL('../',src).href,ver=(src.split('?')[1]||'');
var put=location.href.split(/[?#]/)[0].replace(/index\.html$/,'').replace(baza,'').replace(/\/$/,'');
var css=d.createElement('link');css.rel='stylesheet';css.href=baza+'assets/zapis.css'+(ver?'?'+ver:'');d.head.appendChild(css);

/* ---------- события для счётчика: без имён, телефонов и текста ---------- */
var ochered=window.esteZapis=window.esteZapis||[];
function sobytie(imya,f,bolshe){
  var x={event:imya,mesto:f.mesto,stranica:'/'+put,tema:f.tema.value};for(var k in bolshe||{})x[k]=bolshe[k];
  ochered.push(x);try{window.dispatchEvent(new CustomEvent('este:zapis',{detail:x}))}catch(e){}
}

/* ---------- телефон ---------- */
function razbor(v){
  var c=v.replace(/\D/g,'');
  if(/^\s*\+/.test(v)&&c&&c[0]!=='7'&&!/^89/.test(c))return{ru:false,n:c.slice(0,15)};
  var kod=/^[78]/.test(c),n=kod?c.slice(1):c;
  if(n.length>10&&/^[78]/.test(n))n=n.slice(1);
  return{ru:true,n:n.slice(0,10),kod:kod};
}
function vid(t){
  if(!t.ru)return'+'+t.n;var n=t.n;if(!n)return t.kod?'+7 ':'';
  return'+7 ('+n.slice(0,3)+(n.length>3?') '+n.slice(3,6):'')+(n.length>6?'-'+n.slice(6,8):'')+(n.length>8?'-'+n.slice(8):'');
}
function maska(el,e){
  var v=el.value,t=razbor(v),sprava=v.slice(el.selectionStart).replace(/\D/g,'').length;
  if(!t.n&&(!t.kod||/^delete/.test(e.inputType||''))&&t.ru){if(!/^\s*\+$/.test(v))el.value='';return}
  var s=vid(t);if(s===v)return;el.value=s;
  var p=s.length;while(sprava>0&&p>0){p--;if(/\d/.test(s[p]))sprava--}
  el.setSelectionRange(p,p);
}
function oshTel(v){
  var t=razbor(v);if(!t.n)return'Введите номер телефона';
  if(!t.ru)return t.n.length<8?'Проверьте номер: похоже, он введён не до конца':'';
  var k=10-t.n.length;
  if(k)return'Номер неполный: не\u00a0хватает '+k+(k===1?'\u00a0цифры':'\u00a0цифр');
  return/^[3-9]/.test(t.n)?'':'Проверьте номер: такого кода в России нет';
}

/* ---------- разметка ---------- */
var IK={tel:'M5.2 3.5h3c.5 0 .9.3 1 .8l.9 3.3c.1.4 0 .8-.3 1.1L8.3 10.2a11 11 0 0 0 5.5 5.5l1.5-1.5c.3-.3.7-.4 1.1-.3l3.3.9c.5.1.8.5.8 1v3c0 .9-.8 1.7-1.7 1.7C10.6 20.5 3.5 13.4 3.5 5.2c0-.9.8-1.7 1.7-1.7Z',
 tg:'M21.6 4.2 2.9 11.4c-1 .4-1 1.1-.1 1.4l4.7 1.5 1.8 5.5c.2.7.7.8 1.2.3l2.6-2.4 4.6 3.4c.8.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.3-1.5ZM9 14.1l8.4-5.3c.4-.2.7 0 .4.3l-6.9 6.3-.3 3-1.6-4.3Z',
 wa:'M12 2.6a9.4 9.4 0 0 0-8.1 14.1L2.6 21.4l4.8-1.3A9.4 9.4 0 1 0 12 2.6ZM12 4.3a7.7 7.7 0 1 1-3.9 14.3l-.3-.2-2.8.8.8-2.7-.2-.3A7.7 7.7 0 0 1 12 4.3ZM9.2 7.4c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4.9 2.9.8 3.4.7.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4l-.5-.3-1.9-.9c-.3-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.6.1-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.5-1.4-1.8-.2-.3 0-.4.1-.5l.4-.5.3-.5v-.5l-.9-2.1c-.2-.5-.4-.5-.6-.5h-.3Z'};
function ik(k){return'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="'+IK[k]+'"/></svg>'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function op(p){return'<option value="'+p[0]+'">'+esc(p[1])+'</option>'}
/* новая страница услуги, которой ещё нет в USLUGI: название берём из заголовка */
var svoya='';
(function(){
  var est=VRACHI.concat.apply(VRACHI,USLUGI.map(function(g){return g[1]})).some(function(p){return p[0]===put});
  if(est){svoya=put;return}
  var h=d.getElementById('vidy-i-ceny')&&d.querySelector('h1');
  if(h&&put){USLUGI.push(['Эта страница',[[put,(h.querySelector('.dr-fam')||h).textContent.replace(/\s+/g,' ').trim()]]]);svoya=put}
})();
var SPISOK='<option value="">Консультация, врача подберём</option><optgroup label="Врачи">'+VRACHI.map(op).join('')+'</optgroup>'+USLUGI.map(function(g){return'<optgroup label="'+esc(g[0])+'">'+g[1].map(op).join('')+'</optgroup>'}).join('');
function bystro(tekst){
  return'<div class="zf-q"><p>'+tekst+'</p><div><a href="tel:'+TEL+'" aria-label="Позвонить: '+TEL_V+'">'+ik('tel')+'<span class="d">'+TEL_V+'</span><span class="m">Позвонить</span></a>'+
    '<a href="https://wa.me/'+TEL.slice(1)+'" target="_blank" rel="noopener" aria-label="Написать в WhatsApp">'+ik('wa')+'<span>WhatsApp</span></a>'+
    '<a href="https://t.me/'+TEL+'" target="_blank" rel="noopener" aria-label="Написать в Telegram">'+ik('tg')+'<span>Telegram</span></a></div></div>';
}
var nomer=0,BEZ='Или свяжитесь сами, без формы';
function Forma(mesto,temnaya){
  var i='zf'+(++nomer)+'-',f=this,el=d.createElement('div');el.className='zf'+(temnaya?' tm':'');
  el.innerHTML='<form novalidate autocomplete="on" aria-label="Заявка на запись">'+
    '<div class="zf-p"><label class="zf-l" for="'+i+'tema">Врач или услуга</label><select id="'+i+'tema" name="tema">'+SPISOK+'</select></div>'+
    '<div class="zf-2"><div class="zf-p"><label class="zf-l" for="'+i+'imya">Имя</label><input class="ym-disable-keys" type="text" id="'+i+'imya" name="imya" autocomplete="given-name" autocapitalize="words" enterkeyhint="next" maxlength="60" required aria-describedby="'+i+'imya-e"><p class="zf-e" id="'+i+'imya-e"></p></div>'+
    '<div class="zf-p"><label class="zf-l" for="'+i+'tel">Телефон</label><input class="ym-disable-keys" type="tel" id="'+i+'tel" name="telefon" inputmode="tel" autocomplete="tel" enterkeyhint="send" maxlength="30" placeholder="+7" required aria-describedby="'+i+'tel-e"><p class="zf-e" id="'+i+'tel-e"></p></div></div>'+
    '<fieldset class="zf-p"><legend class="zf-l">Как удобнее связаться</legend><div class="zf-s">'+['Звонок','WhatsApp','Telegram'].map(function(x,n){return'<label><input type="radio" name="svyaz" value="'+x+'"'+(n?'':' checked')+'><span>'+x+'</span></label>'}).join('')+'</div></fieldset>'+
    '<button class="zf-k" type="button" aria-expanded="false" aria-controls="'+i+'kom-p">Добавить комментарий</button>'+
    '<div class="zf-p" id="'+i+'kom-p" hidden><label class="zf-l" for="'+i+'kom">Комментарий</label><textarea class="ym-disable-keys" id="'+i+'kom" name="kommentarij" rows="3" maxlength="600" aria-describedby="'+i+'kom-h"></textarea><p class="zf-h" id="'+i+'kom-h">Например, удобный день. О диагнозах и снимках лучше рассказать врачу на приёме.</p></div>'+
    '<div class="zf-x" aria-hidden="true"><label>Не заполняйте<input type="text" name="zf_pole" tabindex="-1" autocomplete="off"></label></div>'+
    '<div class="zf-p"><label class="zf-g"><input type="checkbox" name="soglasie" value="da" required aria-describedby="'+i+'sog-e"><span>Даю <a class="zf-a" href="'+baza+'soglasie/" target="_blank" rel="noopener">согласие на обработку персональных данных</a></span></label><p class="zf-e" id="'+i+'sog-e"></p><p class="zf-pd">Как мы храним данные, написано в <a class="zf-a" href="'+baza+'privacy/" target="_blank" rel="noopener">политике</a></p></div>'+
    '<div class="zf-n" role="alert"></div>'+
    '<div class="zf-o"><button class="zf-b" type="submit">Отправить заявку</button></div></form>'+
    '<div class="zf-r" hidden></div><p class="zf-v" role="status"></p>'+bystro(BEZ);
  f.el=el;f.mesto=mesto;f.form=el.querySelector('form');f.tema=f.form.elements.tema;f.itog=el.querySelector('.zf-r');f.beda=el.querySelector('.zf-n');f.stat=el.querySelector('.zf-v');f.kn=el.querySelector('.zf-b');f.kk=el.querySelector('.zf-k');f.kp=d.getElementById?el.querySelector('#'+i+'kom-p'):null;
  f.rodilas=Date.now();f.nachato=0;f.id='';f.sama=true;f.vopros=false;f.gotovo=false;
  f.tema.value=svoya;
  f.form.addEventListener('input',function(e){var t=e.target;if(!f.nachato){f.nachato=Date.now();sobytie('zapis_start',f)}
    if(t.name==='telefon')maska(t,e);if(t.name==='tema')f.sama=false;if(t.getAttribute('aria-invalid'))f.oshibka(t,f.proverka(t));f.id=''});
  f.form.addEventListener('focusout',function(e){var t=e.target;if((t.name==='telefon')&&t.value)f.oshibka(t,f.proverka(t))});
  f.form.elements.imya.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();f.form.elements.telefon.focus()}});
  f.kk.addEventListener('click',function(){f.komment(true);f.form.elements.kommentarij.focus()});
  f.form.addEventListener('submit',function(e){e.preventDefault();f.otpravit()});
}
var P=Forma.prototype;
P.komment=function(on){this.kp.hidden=!on;this.kk.hidden=on;this.kk.setAttribute('aria-expanded',String(on))};
/* окно открыли: подставляем тему кнопки или страницы, если человек сам ещё не выбрал */
P.nastroit=function(tema,vopros){
  if(tema||this.sama){this.tema.value=tema||svoya;if(this.tema.selectedIndex<0)this.tema.value=''}
  this.vopros=vopros;if(vopros)this.komment(true);
  this.kp.querySelector('label').textContent=vopros?'Ваш вопрос':'Комментарий';this.kp.querySelector('.zf-h').textContent=(vopros?'':'Например, удобный день. ')+'О диагнозах и снимках лучше рассказать врачу на приёме.';this.knopka();
};
P.knopka=function(){this.kn.textContent=this.beda.textContent?'Отправить ещё раз':this.vopros?'Отправить вопрос':'Отправить заявку'};
P.proverka=function(t){
  if(t.name==='imya')return t.value.trim()?'':'Напишите, как к вам обращаться';
  if(t.name==='telefon')return oshTel(t.value);
  if(t.name==='soglasie')return t.checked?'':'Отметьте согласие, без него заявку не отправить';
  return'';
};
P.oshibka=function(t,tekst){
  var p=this.el.querySelector('#'+t.getAttribute('aria-describedby'));if(p.textContent!==tekst)p.textContent=tekst;
  if(tekst)t.setAttribute('aria-invalid','true');else t.removeAttribute('aria-invalid');
};
P.otpravit=function(){
  var f=this,E=f.form.elements;if(f.form.getAttribute('aria-busy')==='true')return;
  var plohie=[E.imya,E.telefon,E.soglasie].filter(function(t){var x=f.proverka(t);f.oshibka(t,x);return x});
  if(plohie.length){plohie[0].focus();sobytie('zapis_error',f,{prichina:'polya',polya:plohie.map(function(t){return t.name}).join(',')});return}
  f.beda.textContent='';
  if(!ADRES){f.pokazat('proverka');sobytie('zapis_test',f);return}
  /* робот: заполнена скрытая строка или форма отправлена мгновенно */
  if(E.zf_pole.value||Date.now()-f.rodilas<2000){f.neUshlo('robot');return}
  var t=razbor(E.telefon.value),v=f.tema.options[f.tema.selectedIndex],D=new FormData();
  f.id=f.id||Date.now().toString(36)+Math.random().toString(36).slice(2,10);
  var pola={id:f.id,imya:E.imya.value.trim(),telefon:(t.ru?'+7':'+')+t.n,svyaz:f.form.querySelector('[name=svyaz]:checked').value,
    tema_tip:/^vrachi\//.test(v.value)?'vrach':v.value?'usluga':'konsultaciya',tema:v.text,tema_stranica:v.value,
    vid:f.vopros?'vopros':'zapis',kommentarij:f.kp.hidden?'':E.kommentarij.value.trim(),
    soglasie:'da',soglasie_vremya:new Date().toISOString(),stranica:'/'+put,mesto:f.mesto,
    sekund:Math.round((Date.now()-(f.nachato||f.rodilas))/1000),zf_pole:E.zf_pole.value};
  for(var k in pola)D.append(k,pola[k]);
  f.form.setAttribute('aria-busy','true');f.kn.textContent='Отправляем…';f.stat.textContent='Отправляем заявку';
  var stop=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(stop)stop.abort()},ZHDAT);
  fetch(ADRES,{method:'POST',body:D,credentials:'omit',referrerPolicy:'origin',signal:stop?stop.signal:undefined})
    .then(function(r){if(!r.ok)throw new Error('kod'+r.status);return r.json()})
    .then(function(j){if(!j||j.ok!==true)throw new Error('otkaz');clearTimeout(tm);f.svoboden();f.gotovo=true;f.pokazat('prinyato');sobytie('zapis_sent',f)})
    .catch(function(e){clearTimeout(tm);f.svoboden();f.neUshlo(navigator.onLine===false?'net-seti':e.name==='AbortError'?'dolgo':/^(kod|otkaz)/.test(e.message)?e.message:'svyaz')});
};
P.svoboden=function(){this.form.removeAttribute('aria-busy');this.stat.textContent='';this.knopka()};
P.neUshlo=function(prichina){
  this.beda.innerHTML='<b>Заявка не отправилась.</b> '+(prichina==='net-seti'?'Похоже, пропал интернет. ':'')+'Всё, что вы написали, осталось в форме. Попробуйте ещё раз или позвоните: <a class="zf-a" style="white-space:nowrap" href="tel:'+TEL+'">'+TEL_V+'</a>';
  this.knopka();this.beda.scrollIntoView({block:'nearest'});sobytie('zapis_error',this,{prichina:prichina});
};
P.pokazat=function(chto){
  var f=this,E=f.form.elements,sv=f.form.querySelector('[name=svyaz]:checked').value,h;
  if(chto==='prinyato')h='<h3 tabindex="-1">'+(f.vopros?'Вопрос принят':'Заявка принята')+'</h3><p>'+esc(E.imya.value.trim())+', спасибо. Администратор '+(sv==='Звонок'?'позвонит':'напишет в '+sv)+' на номер <b style="white-space:nowrap">'+esc(E.telefon.value)+'</b>.</p><p>Клиника работает ежедневно с 9:00 до 21:00.</p><button class="zf-k" type="button">Ошиблись в номере? Исправить</button>';
  else h='<h3 tabindex="-1">Заявка не отправлена</h3><p>Это версия сайта для проверки, форма ещё не подключена. Имя и телефон никуда не ушли и нигде не сохранились.</p><p>Чтобы записаться, позвоните или напишите в клинику.</p><button class="zf-k" type="button">Вернуться к форме</button>';
  f.itog.innerHTML=h;f.form.hidden=true;f.itog.hidden=false;f.podpis('Телефон и мессенджеры клиники');f.shapka(false);
  f.itog.querySelector('.zf-k').addEventListener('click',function(){f.obratno();E.telefon.focus()});
  var z=f.itog.querySelector('h3');z.focus({preventScroll:true});
  if(f.mesto==='okno')okno.firstElementChild.scrollTop=0;else{var r=f.el.getBoundingClientRect();if(r.top<90||r.top>innerHeight*.7)f.el.scrollIntoView({block:'center'})}
};
P.podpis=function(s){this.el.querySelector('.zf-q p').textContent=s};
P.obratno=function(){this.podpis(BEZ);this.itog.hidden=true;this.form.hidden=false;this.gotovo=false;this.id='';this.shapka(true);this.knopka()};
P.shapka=function(){};
P.zanovo=function(){this.form.reset();this.sama=true;this.nachato=0;this.komment(false);this.obratno()};

/* ---------- окно ---------- */
if(okno){(function(){
  var c=okno.querySelector('.zp-c'),h=c.querySelector('h2'),x=c.querySelector('.zp-x'),f=new Forma('okno',false),last=null,vv=window.visualViewport,p=d.createElement('p');
  [].slice.call(c.children).forEach(function(e){if(e!==h&&e!==x)e.remove()});h.tabIndex=-1;
  p.textContent='Первая консультация с планом лечения бесплатная. Администратор свяжется с вами и подберёт время.';
  c.appendChild(p);c.appendChild(f.el);
  f.shapka=function(on){h.hidden=p.hidden=!on;if(on)okno.setAttribute('aria-labelledby',h.id);else{f.itog.querySelector('h3').id='zf-itog';okno.setAttribute('aria-labelledby','zf-itog')}};
  function ekran(){ /* клавиатура телефона: окно занимает только видимую часть */
    var kb=!okno.hidden&&vv&&vv.scale<1.05&&d.documentElement.clientHeight-vv.height>120&&innerWidth<=820;
    okno.classList.toggle('kb',!!kb);okno.style.top=kb?vv.offsetTop+'px':'';okno.style.height=kb?vv.height+'px':'';
    var a=d.activeElement;if(kb&&c.contains(a)&&a!==h)a.scrollIntoView({block:'center'});
  }
  /* в карточке врача рядом с «Записаться» стоит ссылка на его страницу: по ней и узнаём врача */
  function ryadom(t){
    var r='';if(t.closest('.hd,.mn'))return r;
    [].forEach.call(t.parentNode.querySelectorAll('a[href]'),function(a){var h=a.href.split(/[?#]/)[0].replace(/(index\.html|\/)+$/,'').replace(baza,'');if(VRACHI.some(function(v){return v[0]===h}))r=h});
    return r;
  }
  function open(t){
    var vopros=!!t.closest('.q19a-t');last=t;f.nastroit(t.getAttribute('data-zapis')||ryadom(t),vopros);
    h.textContent=vopros?'Задать вопрос':'Запись на консультацию';p.hidden=vopros||!f.itog.hidden;
    okno.hidden=false;d.body.style.overflow='hidden';c.scrollTop=0;sobytie('zapis_open',f);
    /* на телефоне клавиатура сама не выскакивает */
    setTimeout(function(){(f.form.hidden?f.itog.querySelector('h3'):matchMedia('(hover:hover) and (pointer:fine)').matches?f.form.elements.imya:h).focus({preventScroll:true})},30);
  }
  function close(){
    if(okno.hidden)return;okno.hidden=true;ekran();d.body.style.overflow='';
    if(f.gotovo)f.zanovo();else if(!f.itog.hidden)f.obratno();
    var b=last&&last.getClientRects().length?last:[].filter.call(d.querySelectorAll('.js-menu,.hd-z'),function(e){return e.getClientRects().length})[0];if(b)b.focus({preventScroll:true});
  }
  d.addEventListener('click',function(e){var t=e.target.closest('.js-zapis');if(t&&!e.ctrlKey&&!e.metaKey){e.preventDefault();open(t)}});
  okno.addEventListener('mousedown',function(e){okno._f=e.target===okno});
  okno.addEventListener('click',function(e){if(e.target===okno&&okno._f||e.target.closest('.zp-x'))close()});
  d.addEventListener('keydown',function(e){
    if(okno.hidden)return;if(e.key==='Escape'){close();return}if(e.key!=='Tab')return;
    var m=[].filter.call(okno.querySelectorAll('a[href],button,input,select,textarea'),function(n){return n.tabIndex>=0&&n.getClientRects().length&&(n.type!=='radio'||n.checked)}),a=m[0],z=m[m.length-1],s=d.activeElement;
    if(e.shiftKey&&(s===a||s===h||!okno.contains(s))){e.preventDefault();z.focus()}else if(!e.shiftKey&&(s===z||!okno.contains(s))){e.preventDefault();a.focus()}
  });
  if(vv){vv.addEventListener('resize',ekran);vv.addEventListener('scroll',function(){if(okno.classList.contains('kb'))okno.style.top=vv.offsetTop+'px'})}
})()}

/* ---------- такой же блок в контактах: на внутренних страницах вместо трёх кнопок, на главной под «Как нас найти» ---------- */
function blok(){
  var k=d.querySelector('#zapis-k-vrachu .dr-z-b'),n=d.querySelector('#kontakty .n19b'),f;
  if(k){f=new Forma('blok',true);k.replaceWith(f.el)}
  else if(n){f=new Forma('blok',true);var m=d.createElement('div');m.className='zf-m';m.innerHTML='<div><h2 class="h2">Запись на консультацию</h2><p class="txt">Первая консультация с планом лечения бесплатная. Администратор свяжется с вами и подберёт время.</p></div>';m.appendChild(f.el);n.after(m)}
}
css.onload=blok;
})();
