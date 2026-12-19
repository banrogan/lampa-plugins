
(function(){
'use strict';
var ID='graphite-x', key='graphite-x-settings', defaults={theme:'graphite',focus:true,turbo:true,shield:true,strict:true,ukr:true,original:true,country:true};
if(document.getElementById(ID))return;
var cfg=Object.assign({},defaults);
try{Object.assign(cfg,JSON.parse(localStorage.getItem(key)||'{}'));}catch(e){}
var style=document.createElement('style');
style.id=ID;
document.head.appendChild(style);
function css(){
var bg=cfg.theme==='carbon'?'#101112':cfg.theme==='titanium'?'#383a3d':'#242527';
style.textContent='body{background:'+bg+'!important;color:#eee!important}.menu,.settings,.modal__content{background-color:#191a1c!important}.card__view,.card__img,.selector,.menu__item{border-radius:6px!important}.selector.focus,.menu__item.focus,.settings-param.focus{outline:2px solid #e2e2e2!important;outline-offset:-2px}.card.focus .card__view{box-shadow:0 0 0 3px #e2e2e2!important}.gx-hidden{display:none!important}'+(cfg.focus?'.card:not(.focus){opacity:.82}.card.focus{opacity:1}':'')+(cfg.turbo?'.card,.card__view,.menu__item,.selector{transition:none!important;animation:none!important}':'');
}
var ua=/(?:^|[^a-zа-яіїєґ0-9])(?:ukr|ukrainian|ua|укр|українськ[а-яіїєґ]*)(?=$|[^a-zа-яіїєґ0-9])/i;
var ru=/(?:^|[^a-zа-яіїєґ0-9])(?:rus|russian|ru|рус|русск[а-я]*|російськ[а-яіїєґ]*)(?=$|[^a-zа-яіїєґ0-9])/i;
function reject(text){
return (cfg.strict&&ru.test(text))||(cfg.ukr&&!ua.test(text));
}
function scan(){
document.querySelectorAll('.torrent-item,.torrent__item').forEach(function(el){
var hide=cfg.shield&&reject(el.textContent||'');
el.classList.toggle('gx-hidden',hide);
});
}
function save(){
try{localStorage.setItem(key,JSON.stringify(cfg));}catch(e){}
css();scan();
}
css();
var pending=false;
new MutationObserver(function(){
if(!pending){
pending=true;
setTimeout(function(){pending=false;scan();},150);
}
}).observe(document.body,{childList:true,subtree:true,characterData:true});
function init(){
if(!window.Lampa||!Lampa.SettingsApi)return;
var api=Lampa.SettingsApi;
api.addComponent({
component:'graphite_x',
name:'GRAPHITE X / UA Shield',
icon:'<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6z"/></svg>'
});
function toggle(k,name){
api.addParam({
component:'graphite_x',
param:{name:'gx_'+k,type:'trigger',default:cfg[k]},
field:{name:name},
onChange:function(v){
cfg[k]=v===true||v==='true'||v===1||v==='1';
save();
}
});
}
api.addParam({
component:'graphite_x',
param:{name:'gx_theme',type:'select',values:{graphite:'Graphite',carbon:'Carbon',titanium:'Titanium'},default:cfg.theme},
field:{name:'Тема'},
onChange:function(v){cfg.theme=v;save();}
});
toggle('focus','Smart Focus');
toggle('turbo','Turbo Mode');
toggle('shield','UA Shield — фільтр роздач');
toggle('strict','Приховувати позначення російської мови');
toggle('ukr','Лише роздачі з позначенням української');
}
if(window.Lampa&&Lampa.SettingsApi)init();
else{
var n=0,t=setInterval(function(){
if(window.Lampa&&Lampa.SettingsApi){
clearInterval(t);init();
}else if(++n>120)clearInterval(t);
},500);
}
scan();
})();
