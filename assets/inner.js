/* Внутренние страницы ÉSTÉ Glow: окно записи, меню, индикатор прокрутки */
(function(){
  var d=document,root=d.documentElement,last=null;
  function lock(on){d.body.style.overflow=on?'hidden':''}
  function opener(id,cls){
    var el=d.getElementById(id);
    return {
      open:function(t){last=t;el.hidden=false;if(cls)root.classList.add(cls);lock(true);var x=el.querySelector('[data-x]');if(x)setTimeout(function(){x.focus({preventScroll:true})},30)},
      close:function(){if(el.hidden)return;el.hidden=true;if(cls)root.classList.remove(cls);lock(false);if(last&&last.focus)last.focus({preventScroll:true})},
      el:el
    };
  }
  var zp=opener('zapis'),im=opener('menu','im-open');
  d.addEventListener('click',function(e){
    var t=e.target.closest('.js-zapis');if(t){e.preventDefault();im.close();zp.open(t);return}
    t=e.target.closest('.js-menu');if(t){e.preventDefault();im.open(t);return}
  });
  [zp,im].forEach(function(o){o.el.addEventListener('click',function(e){
    if(e.target===o.el||e.target.closest('[data-x]'))o.close();
    else if(e.target.closest('a'))setTimeout(o.close,300);
  })});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'){zp.close();im.close()}});
  var f=d.querySelector('.sc i'),tick=false;
  function upd(){tick=false;var m=Math.max(1,root.scrollHeight-innerHeight);f.style.transform='scaleY('+Math.min(1,scrollY/m)+')'}
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
  addEventListener('resize',upd);upd();
})();
