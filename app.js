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
  window.DJ_LANG = l;
  if (typeof renderProduct === 'function') renderProduct();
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


// ---------- Katalòg pwodwi yo + paj pwodwi dinamik ----------
window.DJ_LANG = window.DJ_LANG || 'kr';
function djFmt(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
var DJ_P = null, DJ_MODE = 'home', DJ_QTY = 1;
function djSlug(){
  var b = document.body && document.body.getAttribute('data-slug');
  if (b && PRODUCTS[b]) return b;
  var p = new URLSearchParams(location.search).get('p');
  return (p && PRODUCTS[p]) ? p : 'soulye';
}
function djT(o){ return o[window.DJ_LANG] || o.kr; }
function renderProduct(){
  var nameEl = document.getElementById('p-name');
  if (!nameEl) return;
  if (!DJ_P) { DJ_P = PRODUCTS[djSlug()]; DJ_MODE = DJ_P.mode; DJ_QTY = 1; }
  var P = DJ_P, L = window.DJ_LANG;
  document.title = djT(P.card) + ' — Djakout';
  var ogT = document.querySelector('meta[property="og:title"]'); if (ogT) ogT.setAttribute('content', djT(P.card) + ' — Djakout');
  var ogI = document.querySelector('meta[property="og:image"]'); if (ogI) ogI.setAttribute('content', 'https://djakoutmache.com/' + P.img);
  document.getElementById('p-crumb').innerHTML = (L==='fr' ? 'Accueil' : 'Akèy') + ' › ' + djT(P.cat) + ' › <b>' + djT(P.card) + '</b>';
  var img = document.getElementById('p-img'); img.src = P.img; img.alt = djT(P.card);
  document.getElementById('p-cond').textContent = (L==='fr' ? 'ÉTAT : ' : 'KONDISYON: ') + djT(P.cond);
  nameEl.textContent = djT(P.name);
  document.getElementById('p-price').textContent = djFmt(P.price) + ' G';
  document.getElementById('p-usd').textContent = '≈ ' + P.usd + ' US';
  document.getElementById('p-stars').textContent = '★ ' + P.stars;
  document.getElementById('p-sales').textContent = '· ' + P.sales + (L==='fr' ? ' ventes confirmées' : ' vant konfime');
  document.getElementById('p-stock').textContent = '✓ ' + P.stock + (L==='fr' ? ' en stock — ' : ' an stock — ') + djT(P.loc);
  document.getElementById('p-av').textContent = P.seller.charAt(0);
  document.getElementById('p-seller').textContent = P.seller;
  document.getElementById('p-seller-line').textContent = (L==='fr' ? 'Vendeur à ' : 'Vandè nan ') + djT(P.loc) + (L==='fr' ? ' · vérifié en personne par Djakout' : ' · verifye an pèsòn pa Djakout');
  document.getElementById('opt-home-label').textContent = (L==='fr' ? 'Livraison à domicile (' + (P.veh==='machin' ? 'voiture' : 'moto') + ') — ' : 'Livrezon lakay ou (' + P.veh + ') — ') + djT(P.time);
  document.getElementById('opt-home-fee').textContent = djFmt(P.fee) + ' G';
  document.getElementById('opt-pick-label').textContent = (L==='fr' ? 'Retrait en boutique — ' : 'Vin pran l nan boutik — ') + djT(P.point);
  document.getElementById('opt-home').classList.toggle('sel', DJ_MODE==='home');
  document.getElementById('opt-pick').classList.toggle('sel', DJ_MODE==='pickup');
  var prodTotal = P.price * DJ_QTY, fee = (DJ_MODE==='home') ? P.fee : 0, grand = prodTotal + fee;
  document.getElementById('qty-val').textContent = DJ_QTY;
  document.getElementById('row-prod').textContent = djFmt(prodTotal) + ' G';
  document.getElementById('row-deliv-label').textContent = (DJ_MODE==='home') ? (L==='fr' ? 'Livraison à domicile' : 'Livrezon lakay ou') : (L==='fr' ? 'Retrait en boutique' : 'Ranmasaj nan boutik');
  document.getElementById('row-deliv-fee').textContent = fee ? (djFmt(fee) + ' G') : (L==='fr' ? 'GRATUIT' : 'GRATIS');
  document.getElementById('row-total').textContent = djFmt(grand) + ' G';
  document.getElementById('buy-btn').textContent = (L==='fr' ? 'Acheter maintenant — ' : 'Achte kounya — ') + djFmt(grand) + ' G';
  document.getElementById('p-escrow').innerHTML = (L==='fr'
    ? "<strong>Comment votre paiement est protégé :</strong> quand vous payez, les " + djFmt(grand) + " G restent bloqués chez Djakout. Le vendeur n'est payé que lorsque vous donnez le code de livraison — après avoir vu le produit. Si le produit n'arrive pas ou ne correspond pas, ne donnez pas le code et Djakout vous rembourse 100 % sous 24–48 h."
    : "<strong>Kijan peman w pwoteje:</strong> lè w peye, " + djFmt(grand) + " G yo rete bloke kay Djakout. Vandè a touche sèlman lè w bay kòd livrezon an — apre w fin wè pwodwi a. Si pwodwi a pa rive oswa li pa koresponn, ou pa bay kòd la epi Djakout remèt ou 100% lajan w nan 24–48 è.");
  document.getElementById('p-desc').textContent = djT(P.desc);
  var specs = P.specs.map(function(sp){ return '<li>' + djT(sp) + '</li>'; }).join('');
  specs += '<li>' + (L==='fr' ? 'Retour : si le produit ne correspond pas à la description, refusez-le à la livraison — vous ne payez rien' : 'Retou: si pwodwi a pa koresponn ak deskripsyon an, ou refize l nan livrezon an — ou pa peye anyen') + '</li>';
  document.getElementById('p-specs').innerHTML = specs;
}
function selectMode(m){ DJ_MODE = m; renderProduct(); }
function chQty(d){
  if (!DJ_P) return;
  DJ_QTY = Math.min(DJ_P.stock, Math.max(1, DJ_QTY + d));
  renderProduct();
}
if (document.getElementById('p-name')) renderProduct();
