// Djakout — lang: Kreyòl pa defo, Français disponib
function setLang(l){
  document.querySelectorAll('[data-kr]').forEach(function(el){
    var v = (l==='fr') ? el.getAttribute('data-fr') : el.getAttribute('data-kr');
    if(v !== null) el.innerHTML = v;
  });
  document.querySelectorAll('[data-kr-ph]').forEach(function(el){
    el.placeholder = (l==='fr') ? el.getAttribute('data-fr-ph') : el.getAttribute('data-kr-ph');
  });
  var bk = document.getElementById('btn-kr'), bf = document.getElementById('btn-fr');
  if(bk) bk.classList.toggle('active', l==='kr');
  if(bf) bf.classList.toggle('active', l==='fr');
  document.documentElement.lang = (l==='fr') ? 'fr' : 'ht';
  try { localStorage.setItem('djakout-lang', l); } catch(e) {}
}
(function(){
  var p = new URLSearchParams(location.search);
  var l = p.get('lang');
  if(l !== 'fr' && l !== 'kr'){
    try { l = localStorage.getItem('djakout-lang'); } catch(e) { l = null; }
  }
  if(l === 'fr') setLang('fr');
})();
