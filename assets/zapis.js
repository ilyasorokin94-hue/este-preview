/* Форма заявки ÉSTÉ: одна на весь сайт. Два поля: «Имя и фамилия» и «Телефон». Окно по кнопкам .js-zapis и такой же блок в контактах,
   на компьютере ещё карточка у круглой кнопки в углу (#fl-tg). Окно и карточка — одна и та же форма, она переезжает между ними.
   ЗАПУСК: впишите в ADRES адрес приёмника заявок. Пока строка пустая, форма ничего не отправляет и честно об этом пишет.
   Приёмник получает POST (multipart/form-data) и отвечает JSON {"ok":true}. Поля и проверки описаны в документе о форме.
   Врача или услугу форма узнаёт сама: по странице, по ссылке «О враче» рядом с кнопкой или по data-zapis="vrachi/kurya". */
(function(){
'use strict';
var ADRES='';
var ZHDAT=20000; /* сколько ждём ответа, мс */
var TEL='+79060758938',TEL_V='+7 (906) 075-89-38';
var VRACHI={'vrachi/kurya':['Ольга Куря','Ольге Аркадьевне'],'vrachi/saitgareeva':['Алия Саитгареева','Алие Зуфаровне'],'vrachi/mosesova':['Галина Мосесова','Галине Дмитриевне'],'vrachi/tiunova':['Валерия Тиунова','Валерии Андреевне']};

var d=document,okno=d.getElementById('zapis'),src=d.currentScript&&d.currentScript.src;if(!src)return;
var baza=new URL('../',src).href,ver=(src.split('?')[1]||'');
function adres(u){return u.split(/[?#]/)[0].replace(/(index\.html|\/)+$/,'').replace(baza,'').replace(baza.slice(0,-1),'')}
var put=adres(location.href);
var css=d.createElement('link');css.rel='stylesheet';css.href=baza+'assets/zapis.css'+(ver?'?'+ver:'');d.head.appendChild(css);

/* тема страницы: врач или услуга. Человеку её не показываем, уходит вместе с номером */
var svoya='',usluga='';
if(VRACHI[put])svoya=put;
else if(put&&d.getElementById('vidy-i-ceny')){var h1=d.querySelector('h1');svoya=put;usluga=h1?h1.textContent.replace(/\s+/g,' ').trim():put}

/* ---------- события для счётчика: без имени и телефона ---------- */
var ochered=window.esteZapis=window.esteZapis||[];
function sobytie(imya,f,bolshe){
  var x={event:imya,mesto:f.mesto,stranica:'/'+put,tema:f.tema};for(var k in bolshe||{})x[k]=bolshe[k];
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
function bystro(){
  return'<div class="zf-q"><a href="tel:'+TEL+'" aria-label="Позвонить: '+TEL_V+'">'+ik('tel')+'<span class="d">'+TEL_V+'</span><span class="m">Позвонить</span></a>'+
    '<a href="https://wa.me/'+TEL.slice(1)+'" target="_blank" rel="noopener" aria-label="Написать в WhatsApp">'+ik('wa')+'<span>WhatsApp</span></a>'+
    '<a href="https://t.me/'+TEL+'" target="_blank" rel="noopener" aria-label="Написать в Telegram">'+ik('tg')+'<span>Telegram</span></a></div>';
}
var nomer=0;
function Forma(mesto,temnaya){
  var i='zf'+(++nomer)+'-',f=this,el=d.createElement('div');el.className='zf'+(temnaya?' tm':'');
  el.innerHTML='<form novalidate aria-label="Заявка">'+
    '<div class="zf-1"><div><label class="zf-v" for="'+i+'imya">Имя и фамилия</label><input class="ym-disable-keys" type="text" id="'+i+'imya" name="imya" autocomplete="name" autocapitalize="words" spellcheck="false" enterkeyhint="next" maxlength="100" placeholder="Имя и фамилия" required aria-describedby="'+i+'imya-e"><p class="zf-e" id="'+i+'imya-e"></p></div>'+
    '<div><label class="zf-v" for="'+i+'tel">Телефон</label><input class="ym-disable-keys" type="tel" id="'+i+'tel" name="telefon" inputmode="tel" autocomplete="tel" enterkeyhint="send" maxlength="80" placeholder="Телефон" required aria-describedby="'+i+'tel-e"><p class="zf-e" id="'+i+'tel-e"></p></div></div>'+
    '<div class="zf-g"><input type="checkbox" id="'+i+'sog" name="soglasie" value="da" required aria-describedby="'+i+'sog-e"><label for="'+i+'sog">Даю <a class="zf-a" href="'+baza+'soglasie/" target="_blank" rel="noopener">согласие</a> на обработку данных</label><a class="zf-a" href="'+baza+'privacy/" target="_blank" rel="noopener">Политика</a></div><p class="zf-e" id="'+i+'sog-e"></p>'+
    '<div class="zf-x" aria-hidden="true"><label>Не заполняйте<input type="text" name="zf_pole" tabindex="-1" autocomplete="off"></label></div>'+
    '<div class="zf-n" role="alert"></div><button class="zf-b" type="submit">Отправить заявку</button></form>'+
    '<div class="zf-r" hidden></div><p class="zf-v" role="status"></p>'+bystro();
  f.el=el;f.mesto=mesto;f.form=el.querySelector('form');f.itog=el.querySelector('.zf-r');f.beda=el.querySelector('.zf-n');f.stat=el.querySelector('[role=status]');f.kn=el.querySelector('.zf-b');
  f.rodilas=Date.now();f.nachato=false;f.id='';f.tema=svoya;f.vopros=false;f.gotovo=false;
  f.form.addEventListener('input',function(e){var t=e.target;if(!f.nachato){f.nachato=true;sobytie('zapis_start',f)}
    if(t.name==='telefon')maska(t,e);if(t.getAttribute('aria-invalid'))f.oshibka(t,f.proverka(t));f.id=''});
  /* автозаполнение некоторых браузеров присылает только change */
  f.form.addEventListener('change',function(e){if(e.target.name==='telefon')maska(e.target,e)});
  /* Enter: из имени — к телефону, если он пуст, иначе отправка */
  f.form.elements.imya.addEventListener('keydown',function(e){if(e.key==='Enter'&&!f.form.elements.telefon.value){e.preventDefault();f.form.elements.telefon.focus()}});
  f.form.addEventListener('submit',function(e){e.preventDefault();f.otpravit()});
}
var P=Forma.prototype;
P.nastroit=function(tema,vopros){this.tema=tema||svoya;this.vopros=vopros;this.knopka()};
P.knopka=function(){this.kn.textContent=this.beda.textContent?'Отправить ещё раз':'Отправить заявку'};
P.proverka=function(t){return t.name==='imya'?(t.value.trim()?'':'Напишите имя'):t.name==='telefon'?oshTel(t.value):t.checked?'':'Отметьте согласие, чтобы отправить заявку'};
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
  /* робот: заполнена скрытая строка или заявка отправлена мгновенно */
  if(E.zf_pole.value||Date.now()-f.rodilas<2000){f.neUshlo('robot');return}
  var t=razbor(E.telefon.value),v=VRACHI[f.tema],D=new FormData();
  f.id=f.id||Date.now().toString(36)+Math.random().toString(36).slice(2,10);
  var pola={id:f.id,imya:E.imya.value.trim(),telefon:(t.ru?'+7':'+')+t.n,vid:f.vopros?'vopros':'zapis',
    tema_tip:v?'vrach':f.tema?'usluga':'',tema:v?v[0]:f.tema?usluga:'',stranica:'/'+put,mesto:f.mesto,
    soglasie:'da',soglasie_vremya:new Date().toISOString(),sekund:Math.round((Date.now()-f.rodilas)/1000),zf_pole:E.zf_pole.value};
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
  this.beda.innerHTML='<b>Заявка не отправилась.</b> '+(prichina==='net-seti'?'Похоже, пропал интернет.':'Попробуйте ещё раз или позвоните.');
  this.knopka();this.beda.scrollIntoView({block:'nearest'});sobytie('zapis_error',this,{prichina:prichina});
};
P.pokazat=function(chto){
  var f=this,E=f.form.elements,ok=chto==='prinyato';
  f.itog.innerHTML=ok?'<h3 tabindex="-1">Заявка принята</h3><p>Спасибо! Администратор позвонит на <b style="white-space:nowrap"></b>. Клиника работает ежедневно с 9:00 до 21:00.</p><button class="zf-k" type="button">Исправить номер</button>'
    :'<h3 tabindex="-1">Заявка не отправлена</h3><p>Это версия сайта для проверки: имя и телефон никуда не ушли и нигде не сохранились. Чтобы записаться, позвоните или напишите.</p><button class="zf-k" type="button">Вернуться к форме</button>';
  if(ok)f.itog.querySelector('b').textContent=E.telefon.value;
  f.form.hidden=true;f.itog.hidden=false;f.shapka(false);
  f.itog.querySelector('.zf-k').addEventListener('click',function(){f.obratno();E.telefon.focus()});
  f.itog.querySelector('h3').focus({preventScroll:true});
  if(f.mesto!=='blok')f.el.parentNode.scrollTop=0;else{var r=f.el.getBoundingClientRect();if(r.top<90||r.top>innerHeight*.7)f.el.scrollIntoView({block:'center'})}
};
P.obratno=function(){this.itog.hidden=true;this.form.hidden=false;this.gotovo=false;this.id='';this.shapka(true);this.knopka()};
P.shapka=function(){};
P.zanovo=function(){this.form.reset();this.nachato=false;this.obratno()};

/* ---------- окно и карточка в углу ---------- */
var blokViden=function(){},vUglu=function(){};
if(okno){(function(){
  var c=okno.querySelector('.zp-c'),h=c.querySelector('h2'),x=c.querySelector('.zp-x'),f=new Forma('okno',false),last=null,vv=window.visualViewport,p=d.createElement('p'),R=d.documentElement;
  [].slice.call(c.children).forEach(function(e){if(e!==h&&e!==x)e.remove()});
  c.appendChild(p);
  var O={imya:'okno',k:okno,c:c,h:h,p:p},U=null,M=O;
  f.shapka=function(on){M.h.hidden=M.p.hidden=!on;if(!on)f.itog.querySelector('h3').id='zf-itog';M.k.setAttribute('aria-labelledby',on?M.h.id:'zf-itog')};
  /* поставить форму в окно или в карточку: введённое остаётся */
  function v(m,tema,vopros){
    M=m;f.mesto=m.imya;m.c.appendChild(f.el);f.nastroit(tema,vopros);var w=VRACHI[f.tema];
    m.h.textContent=vopros?'Задать вопрос':w?'Запись к\u00a0'+w[1]:'Запись на\u00a0консультацию';
    m.p.textContent=vopros?'Ответим по телефону':'Первая консультация бесплатная';
    f.shapka(f.itog.hidden);
  }
  function kursor(){(f.form.hidden?f.itog.querySelector('h3'):f.form.elements.imya).focus({preventScroll:true})}
  function ubrat(){if(f.gotovo)f.zanovo();else if(!f.itog.hidden)f.obratno()}
  function ekran(){ /* клавиатура телефона: окно встаёт над ней */
    var kb=!okno.hidden&&vv&&vv.scale<1.05&&R.clientHeight-vv.height>120&&innerWidth<=820;
    okno.classList.toggle('kb',!!kb);okno.style.top=kb?vv.offsetTop+'px':'';okno.style.height=kb?vv.height+'px':'';
    var a=d.activeElement;if(kb&&c.contains(a)&&c.scrollHeight>c.clientHeight+1)a.scrollIntoView({block:'nearest'});
  }
  /* в карточке врача рядом с «Записаться» стоит ссылка на его страницу: по ней и узнаём врача */
  function ryadom(t){
    var r='';if(t.closest('.hd,.mn'))return r;
    [].forEach.call(t.parentNode.querySelectorAll('a[href]'),function(a){var s=adres(a.href);if(VRACHI[s])r=s});
    return r;
  }
  function open(t){
    if(U)zakryt(false);last=t;v(O,t.getAttribute('data-zapis')||ryadom(t),!!t.closest('.q19a-t'));
    okno.hidden=false;d.body.style.overflow='hidden';c.scrollTop=0;sobytie('zapis_open',f);
    /* курсор сразу в поле: лишнего касания нет */
    kursor();
  }
  function close(){
    if(okno.hidden)return;okno.hidden=true;ekran();d.body.style.overflow='';ubrat();
    var b=last&&last.getClientRects().length?last:[].filter.call(d.querySelectorAll('.js-menu,.hd-z'),function(e){return e.getClientRects().length})[0];if(b)b.focus({preventScroll:true});
  }
  d.addEventListener('click',function(e){var t=e.target.closest('.js-zapis');if(t&&!e.ctrlKey&&!e.metaKey){e.preventDefault();open(t)}});
  okno.addEventListener('mousedown',function(e){okno._f=e.target===okno});
  okno.addEventListener('click',function(e){if(e.target===okno&&okno._f||e.target.closest('.zp-x'))close()});
  d.addEventListener('keydown',function(e){
    if(okno.hidden)return;if(e.key==='Escape'){close();return}if(e.key!=='Tab')return;
    var m=[].filter.call(okno.querySelectorAll('a[href],button,input'),function(n){return n.tabIndex>=0&&n.getClientRects().length}),a=m[0],z=m[m.length-1],s=d.activeElement;
    if(e.shiftKey&&(s===a||!okno.contains(s))){e.preventDefault();z.focus()}else if(!e.shiftKey&&(s===z||!okno.contains(s))){e.preventDefault();a.focus()}
  });
  if(vv){vv.addEventListener('resize',ekran);vv.addEventListener('scroll',function(){if(okno.classList.contains('kb'))okno.style.top=vv.offsetTop+'px'})}

  /* Кнопка в углу, только компьютер. Узел #fl-tg прежний: скрипты страниц показывают его после первого экрана и прячут над текстом */
  var kn=d.getElementById('fl-tg');
  function zakryt(fokus){if(!U||U.k.hidden)return;U.k.hidden=true;R.classList.remove('fk-on');kn.classList.remove('on');kn.setAttribute('aria-expanded','false');ubrat();if(fokus)kn.focus({preventScroll:true})}
  function knopkaVUglu(){
    if(!kn)return;
    kn.removeAttribute('href');kn.classList.add('fk');kn.tabIndex=0;
    [['role','button'],['aria-expanded','false'],['aria-controls','fk-c'],['aria-label','Запись, 0 рублей: первая консультация бесплатная']].forEach(function(a){kn.setAttribute(a[0],a[1])});
    kn.innerHTML='<span class="fk-t"><b>Запись</b><em>0 ₽</em></span><svg class="fk-x" viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11"/></svg>';
    var k=d.createElement('div');k.className='fk-c';k.id='fk-c';k.hidden=true;k.setAttribute('role','dialog');
    k.innerHTML='<button class="fk-z" type="button" aria-label="Закрыть"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11"/></svg></button><h2 id="fk-h"></h2><p></p>';
    kn.after(k);U={imya:'ugol',k:k,c:k,h:k.querySelector('h2'),p:k.querySelector('p')};
    function nazhali(){
      if(!k.hidden){zakryt(true);return}
      v(U,'',false);k.hidden=false;k.scrollTop=0;R.classList.add('fk-on');kn.classList.add('on');kn.setAttribute('aria-expanded','true');sobytie('zapis_open',f);kursor();
    }
    kn.addEventListener('click',function(e){e.preventDefault();nazhali()});
    kn.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();nazhali()}});
    k.querySelector('.fk-z').addEventListener('click',function(){zakryt(true)});
    d.addEventListener('keydown',function(e){var a=d.activeElement;if(e.key==='Escape'&&!k.hidden&&okno.hidden&&(a===d.body||a===kn||k.contains(a)))zakryt(true)});
    /* не стоим на лице и на снимке работы; у блока записи кнопка не нужна */
    var LICA=/\/(case-|dr-tiunova-elajnery3)/,viden=false,q=false;
    function mesto(){q=false;if(innerWidth<=820)return;var r=kn.getBoundingClientRect();
      kn.classList.toggle('net',viden||d.elementsFromPoint(r.left+r.width/2,r.top+r.height/2).some(function(e){return e.tagName==='IMG'&&LICA.test(e.currentSrc||e.src)}))}
    function req(){if(!q){q=true;requestAnimationFrame(mesto)}}
    addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
    blokViden=function(b){if(!('IntersectionObserver' in window))return;new IntersectionObserver(function(E){viden=E[E.length-1].isIntersecting;req();
      if(viden&&!k.hidden&&!f.form.elements.imya.value&&!f.form.elements.telefon.value&&f.itog.hidden)zakryt(false)}).observe(b)};
  }
  c.appendChild(f.el);vUglu=knopkaVUglu;
})()}

/* ---------- такой же блок в контактах: на внутренних страницах вместо трёх кнопок, на главной под «Как нас найти» ---------- */
css.onload=function(){
  vUglu();
  var k=d.querySelector('#zapis-k-vrachu .dr-z-b'),n=d.querySelector('#kontakty .n19b'),f;
  if(k){f=new Forma('blok',true);k.replaceWith(f.el)}
  else if(n){f=new Forma('blok',true);var m=d.createElement('div');m.className='zf-m';m.innerHTML='<div><h2 class="h2">Запись на\u00a0консультацию</h2><p class="txt">Первая консультация бесплатная</p></div>';m.appendChild(f.el);n.after(m)}
  if(f)blokViden(f.el);
};
})();
