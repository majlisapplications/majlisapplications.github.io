(function(){var L=['en','ar','es','fr'],R={ar:1},h=document.documentElement,s;
function pick(){var q=(location.search.match(/[?&]lang=(\w\w)/)||[])[1];if(L.indexOf(q)>-1)return q;
try{s=localStorage.getItem('majlis-lang');if(L.indexOf(s)>-1)return s}catch(e){}
var n=(navigator.languages||[navigator.language||'en']);for(var i=0;i<n.length;i++){var c=String(n[i]).slice(0,2).toLowerCase();if(L.indexOf(c)>-1)return c}return 'en'}
function set(l){h.setAttribute('data-lang',l);h.lang=l;h.dir=R[l]?'rtl':'ltr';try{localStorage.setItem('majlis-lang',l)}catch(e){}
var t=document.querySelector('title[data-'+l+']');document.querySelectorAll('[data-t-'+l+']').forEach(function(e){document.title=e.getAttribute('data-t-'+l)});
document.querySelectorAll('.langs button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.set===l)});
document.querySelectorAll('a[data-keep]').forEach(function(a){a.href=a.getAttribute('data-keep')+(l==='en'?'':'?lang='+l)})}
set(pick());document.addEventListener('click',function(e){var b=e.target.closest('.langs button');if(b)set(b.dataset.set)})})();
