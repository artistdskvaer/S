(function(){
var root=document.documentElement,titles={ru:'Мария курс Удачи — пиратское приключение для Android',en:'Maria: Route of Fortune — a pirate adventure for Android'};
function lang(){return root.classList.contains('l-en')?'en':'ru'}
function apply(l){root.className='l-'+l;root.lang=l;document.title=titles[l];
 document.querySelectorAll('[data-alt-en]').forEach(function(i){if(!i.dataset.altRu)i.dataset.altRu=i.alt;i.alt=l==='en'?i.dataset.altEn:i.dataset.altRu})}
apply(lang());
document.getElementById('lang').onclick=function(){var l=lang()==='ru'?'en':'ru';apply(l);try{localStorage.setItem('lang',l)}catch(e){}};
var day=document.getElementById('day');
day.querySelectorAll('button').forEach(function(b){b.onclick=function(){day.dataset.t=b.dataset.t;day.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)})}});
day.querySelectorAll('img').forEach(function(i){i.loading='eager'});
var box=document.getElementById('box'),s=[].slice.call(document.querySelectorAll('.shot')),n=0;
function show(i){n=(i+s.length)%s.length;var im=s[n].querySelector('img'),b=box.querySelector('img');b.src=im.src;b.alt=im.alt;box.querySelector('p').textContent=im.alt}
s.forEach(function(b,i){b.onclick=function(){show(i);box.showModal()}});
box.querySelector('.prev').onclick=function(){show(n-1)};box.querySelector('.next').onclick=function(){show(n+1)};box.querySelector('.close').onclick=function(){box.close()};
box.onclick=function(e){if(e.target===box)box.close()};
box.onkeydown=function(e){if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1)};
document.getElementById('copy').onclick=function(){var c=document.getElementById('copied'),m='artist.dskvaer@gmail.com';function ok(t){c.textContent=t;setTimeout(function(){c.textContent=''},2500)}
 navigator.clipboard.writeText(m).then(function(){ok(lang()==='ru'?'Адрес скопирован':'Address copied')},function(){ok(m)})};
})();
