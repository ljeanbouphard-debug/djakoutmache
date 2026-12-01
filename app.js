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
var PRODUCTS = {
  soulye: { img:'assets/prod-shoe.jpg', price:4750, usd:'$36', stars:'4.8', sales:23, stock:5, fee:200, veh:'moto', mode:'home',
    name:{kr:'Soulye espò gason — nwa ak wouj', fr:'Chaussures de sport homme — noir et rouge'},
    card:{kr:'Soulye espò gason', fr:'Chaussures de sport homme'}, cat:{kr:'Soulye', fr:'Chaussures'},
    cond:{kr:'NÈF', fr:'NEUF'}, seller:'Stil Ak Gou', loc:{kr:'Tobèk', fr:'Torbeck'},
    time:{kr:'menm jou, anvan 3è PM', fr:'jour même, avant 15h'},
    point:{kr:'Boutik Marie, Mache Tobèk', fr:'Boutik Marie, Marché de Torbeck'},
    desc:{kr:'Soulye espò gason, nèf, nan bwat orijinal li. Semèl mou ki pa glise, bon pou kouri ak pou chak jou.', fr:"Chaussures de sport homme, neuves, dans leur boîte d'origine. Semelle souple antidérapante, adaptées à la course et au quotidien."},
    specs:[{kr:'Pwenti ki disponib: 40, 41, 42, 43, 44', fr:'Pointures disponibles : 40, 41, 42, 43, 44'},
           {kr:'Koulè: nwa ak wouj', fr:'Couleur : noir et rouge'},
           {kr:'Kondisyon: nèf, pa janm mete', fr:'État : neuf, jamais portées'}] },
  telefon: { img:'assets/prod-phone.jpg', price:24500, usd:'$185', stars:'4.9', sales:31, stock:8, fee:200, veh:'moto', mode:'home',
    name:{kr:'Telefòn Samsung Galaxy A15', fr:'Téléphone Samsung Galaxy A15'},
    card:{kr:'Telefòn Samsung Galaxy A15', fr:'Téléphone Samsung Galaxy A15'}, cat:{kr:'Telefòn & Elektwonik', fr:'Téléphones & Électronique'},
    cond:{kr:'NÈF', fr:'NEUF'}, seller:'TechKay', loc:{kr:'Okay', fr:'Les Cayes'},
    time:{kr:'menm jou, anvan 3è PM', fr:'jour même, avant 15h'},
    point:{kr:'Boutik Solèy, Santvil Okay', fr:'Boutik Solèy, Centre-ville, Les Cayes'},
    desc:{kr:'Telefòn Samsung Galaxy A15, nèf, nan bwat li ak tout akseswa li yo. Vandè a verifye an pèsòn pa Djakout.', fr:'Téléphone Samsung Galaxy A15, neuf, dans sa boîte avec tous ses accessoires. Vendeur vérifié en personne par Djakout.'},
    specs:[{kr:'Mak: Samsung Galaxy A15', fr:'Marque : Samsung Galaxy A15'},
           {kr:'Kondisyon: nèf, nan bwat', fr:'État : neuf, dans sa boîte'}] },
  pafen: { img:'assets/prod-perfume.jpg', price:3200, usd:'$24', stars:'5.0', sales:12, stock:10, fee:200, veh:'moto', mode:'pickup',
    name:{kr:"Pafen Nuit d'Or — 100 ml", fr:"Parfum Nuit d'Or — 100 ml"},
    card:{kr:"Pafen Nuit d'Or — 100 ml", fr:"Parfum Nuit d'Or — 100 ml"}, cat:{kr:'Bote', fr:'Beauté'},
    cond:{kr:'NÈF', fr:'NEUF'}, seller:'Bote Lakay', loc:{kr:'Okay', fr:'Les Cayes'},
    time:{kr:'menm jou, anvan 3è PM', fr:'jour même, avant 15h'},
    point:{kr:'Boutik Solèy, Santvil Okay', fr:'Boutik Solèy, Centre-ville, Les Cayes'},
    desc:{kr:"Pafen Nuit d'Or, boutèy 100 ml, nèf epi sele. Sant dous ki rete lontan sou ou.", fr:"Parfum Nuit d'Or, flacon de 100 ml, neuf et scellé. Une fragrance douce qui dure longtemps."},
    specs:[{kr:'Volim: 100 ml', fr:'Volume : 100 ml'},
           {kr:'Kondisyon: nèf, sele', fr:'État : neuf, scellé'}] },
  wob: { img:'assets/prod-dress.jpg', price:2400, usd:'$18', stars:'4.7', sales:9, stock:3, fee:200, veh:'moto', mode:'home',
    name:{kr:'Wòb ete fanm', fr:"Robe d'été femme"},
    card:{kr:'Wòb ete fanm', fr:"Robe d'été femme"}, cat:{kr:'Rad Fanm', fr:'Vêtements Femme'},
    cond:{kr:'NÈF', fr:'NEUF'}, seller:'Modèn Boutique', loc:{kr:'Okay', fr:'Les Cayes'},
    time:{kr:'menm jou, anvan 3è PM', fr:'jour même, avant 15h'},
    point:{kr:'Boutik Solèy, Santvil Okay', fr:'Boutik Solèy, Centre-ville, Les Cayes'},
    desc:{kr:'Wòb ete fanm, lejè epi konfòtab, bon pou chalè Sid la. Twal ki respire, koupe modèn.', fr:"Robe d'été femme, légère et confortable, adaptée à la chaleur du Sud. Tissu respirant, coupe moderne."},
    specs:[{kr:'Kondisyon: nèf', fr:'État : neuf'}] },
  mont: { img:'assets/prod-watch.jpg', price:5900, usd:'$45', stars:'4.9', sales:31, stock:6, fee:200, veh:'moto', mode:'home',
    name:{kr:'Mont entelijan', fr:'Montre intelligente'},
    card:{kr:'Mont entelijan', fr:'Montre intelligente'}, cat:{kr:'Telefòn & Elektwonik', fr:'Téléphones & Électronique'},
    cond:{kr:'NÈF', fr:'NEUF'}, seller:'TechKay', loc:{kr:'Okay', fr:'Les Cayes'},
    time:{kr:'menm jou, anvan 3è PM', fr:'jour même, avant 15h'},
    point:{kr:'Boutik Solèy, Santvil Okay', fr:'Boutik Solèy, Centre-ville, Les Cayes'},
    desc:{kr:'Mont entelijan, nèf, nan bwat li. Li konekte ak telefòn ou, li swiv aktivite w ak batman kè w.', fr:'Montre intelligente, neuve, dans sa boîte. Elle se connecte à votre téléphone et suit votre activité et votre rythme cardiaque.'},
    specs:[{kr:'Kondisyon: nèf, nan bwat', fr:'État : neuf, dans sa boîte'}] },
  diri: { img:'assets/prod-rice.jpg', price:1850, usd:'$14', stars:'4.8', sales:40, stock:25, fee:200, veh:'moto', mode:'pickup',
    name:{kr:'Sak diri lokal — 25 lb', fr:'Sac de riz local — 25 lb'},
    card:{kr:'Sak diri lokal — 25 lb', fr:'Sac de riz local — 25 lb'}, cat:{kr:'Manje & Pwovizyon', fr:'Alimentation'},
    cond:{kr:'NÈF', fr:'NEUF'}, seller:'Mache Lakay', loc:{kr:'Tobèk', fr:'Torbeck'},
    time:{kr:'menm jou, anvan 3è PM', fr:'jour même, avant 15h'},
    point:{kr:'Boutik Marie, Mache Tobèk', fr:'Boutik Marie, Marché de Torbeck'},
    desc:{kr:'Diri lokal nan sak 25 lb, rekòt nan Sid la. Bon gou, bon pri — achte dirèk nan men vandè lokal la.', fr:'Riz local en sac de 25 lb, récolté dans le Sud. Bon goût, bon prix — acheté directement auprès du vendeur local.'},
    specs:[{kr:'Pwa: 25 lb', fr:'Poids : 25 lb'},
           {kr:'Kondisyon: nèf, sak sele', fr:'État : neuf, sac scellé'}] },
  pesez: { img:'assets/prod-drill.jpg', price:6300, usd:'$48', stars:'4.6', sales:7, stock:2, fee:350, veh:'moto', mode:'home',
    name:{kr:'Pèsèz elektrik', fr:'Perceuse électrique'},
    card:{kr:'Pèsèz elektrik', fr:'Perceuse électrique'}, cat:{kr:'Zouti', fr:'Outils'},
    cond:{kr:'OKAZYON', fr:'OCCASION'}, seller:'Zouti Pro', loc:{kr:'Okay', fr:'Les Cayes'},
    time:{kr:'24 è', fr:'24 h'},
    point:{kr:'Boutik Solèy, Santvil Okay', fr:'Boutik Solèy, Centre-ville, Les Cayes'},
    desc:{kr:'Pèsèz elektrik okazyon, li mache byen — vandè a teste l anvan l poste l. Bon pou travay lakay ak sou chantye.', fr:"Perceuse électrique d'occasion, en bon état de marche — testée par le vendeur avant la mise en vente. Adaptée aux travaux à la maison et sur chantier."},
    specs:[{kr:'Kondisyon: okazyon, teste epi li mache', fr:"État : occasion, testée et fonctionnelle"}] },
  televizyon: { img:'assets/prod-tv.jpg', price:21000, usd:'$159', stars:'4.9', sales:15, stock:4, fee:350, veh:'machin', mode:'home',
    name:{kr:'Televizyon 32 pous', fr:'Télévision 32 pouces'},
    card:{kr:'Televizyon 32 pous', fr:'Télévision 32 pouces'}, cat:{kr:'Telefòn & Elektwonik', fr:'Téléphones & Électronique'},
    cond:{kr:'NÈF', fr:'NEUF'}, seller:'Elektwo Kay', loc:{kr:'Okay', fr:'Les Cayes'},
    time:{kr:'24 è', fr:'24 h'},
    point:{kr:'Boutik Solèy, Santvil Okay', fr:'Boutik Solèy, Centre-ville, Les Cayes'},
    desc:{kr:'Televizyon 32 pous, nèf, nan bwat li. Imaj klè, bon pou tout fanmi an.', fr:'Télévision 32 pouces, neuve, dans sa boîte. Image nette, idéale pour toute la famille.'},
    specs:[{kr:'Gwosè: 32 pous', fr:'Taille : 32 pouces'},
           {kr:'Kondisyon: nèf, nan bwat', fr:'État : neuf, dans sa boîte'}] }
};
var DJ_P = null, DJ_MODE = 'home', DJ_QTY = 1;
function djSlug(){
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
