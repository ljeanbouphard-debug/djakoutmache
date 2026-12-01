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
  if (typeof refreshCartUI === 'function') refreshCartUI();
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
  document.getElementById('p-seller-line').textContent = (L==='fr' ? 'Vendeur à ' : 'Vandè nan ') + djT(P.loc) + (L==='fr' ? ' · vérifié en ligne par Djakout Mache' : ' · verifye sou entènèt pa Djakout Mache');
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
function selectMode(m){
  DJ_MODE = m;
  if (m === 'home' && typeof DJ_PAY !== 'undefined' && DJ_PAY === 'kach') selectPay('moncash');
  renderProduct();
}
function chQty(d){
  if (!DJ_P) return;
  DJ_QTY = Math.min(DJ_P.stock, Math.max(1, DJ_QTY + d));
  renderProduct();
}
if (document.getElementById('p-name')) renderProduct();


// ---------- Entèaktif: panye, kòmand, kont, rechèch, enskripsyon ----------
var DJ_S = {
  kr: { cart:'Panye mwen', empty:'Panye w vid kounya a.', emptySub:'Ajoute pwodwi nan paj pwodwi a, epi w ap jwenn yo isit la.',
        total:'TOTAL', orderBtn:'Voye kòmand la', contBtn:'Kontinye achte', delivHome:'Livrezon lakay ou', pickup:'Vin pran l nan boutik',
        phoneLab:'Nimewo telefòn ou (pou kòd livrezon an pa SMS):', phoneBad:'Tanpri antre yon nimewo telefòn ki valab (8 chif pou pi piti).',
        addrLab:'Adrès livrezon ou (zòn + repè):', addrPh:'Egzanp: Ri Pwovidans, anfas famasi a, Okay', addrBad:'Tanpri ekri adrès livrezon an (zòn ou a + yon repè) — kourye a bezwen l pou l pote pakè a.', addrNote:'Kourye a ap rele w sou telefòn ou lè l rive nan zòn ou a.',
        okTitle:'Kòmand ou a anrejistre!', okText:'Mèsi! Ekip Djakout Mache ap kontakte w sou nimewo w la pou konfime peman MonCash la ak livrezon an. Kenbe kòd kòmand ou a:',
        acctTitle:'Kont mwen', acctText:'Ou pa bezwen kont pou w achte sou Djakout Mache: ou kòmande, ou peye pa MonCash, epi w resevwa yon kòd livrezon pa SMS — vandè a touche sèlman lè w bay kòd la apre w fin wè pwodwi a.',
        acctSeller:'M vle vann sou Djakout', acctMail:'Ekri nou: kontak@djakoutmache.com', close:'Fèmen',
        buyTitle:'Rezime kòmand ou a', qty:'Kantite', pay:'Peman', moncash:'MonCash', kach:'Kach (nan boutik)',
        confirm:'Konfime kòmand la', added:'Ajoute nan panye a ✓' },
  fr: { cart:'Mon panier', empty:'Votre panier est vide.', emptySub:'Ajoutez des produits depuis leur page, vous les retrouverez ici.',
        total:'TOTAL', orderBtn:'Envoyer la commande', contBtn:'Continuer mes achats', delivHome:'Livraison à domicile', pickup:'Retrait en boutique',
        phoneLab:'Votre numéro de téléphone (pour le code de livraison par SMS) :', phoneBad:'Veuillez entrer un numéro de téléphone valide (8 chiffres minimum).',
        addrLab:'Votre adresse de livraison (zone + repère) :', addrPh:'Exemple : Rue Providence, en face de la pharmacie, Les Cayes', addrBad:"Veuillez écrire l'adresse de livraison (votre zone + un repère) — le coursier en a besoin pour livrer le colis.", addrNote:"Le coursier vous appellera sur votre numéro quand il arrivera dans votre zone.",
        okTitle:'Votre commande est enregistrée !', okText:"Merci ! L'équipe Djakout vous contactera sur votre numéro pour confirmer le paiement MonCash et la livraison. Gardez votre code de commande :",
        acctTitle:'Mon compte', acctText:"Vous n'avez pas besoin de compte pour acheter sur Djakout Mache : vous commandez, vous payez par MonCash, et vous recevez un code de livraison par SMS — le vendeur n'est payé que lorsque vous donnez le code après avoir vu le produit.",
        acctSeller:'Je veux vendre sur Djakout', acctMail:'Écrivez-nous : kontak@djakoutmache.com', close:'Fermer',
        buyTitle:'Résumé de votre commande', qty:'Quantité', pay:'Paiement', moncash:'MonCash', kach:'Espèces (en boutique)',
        confirm:'Confirmer la commande', added:'Ajouté au panier ✓' }
};
function djStr(k){ var L = DJ_S[window.DJ_LANG] || DJ_S.kr; return L[k] || k; }
function djGet(k, d){ try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } }
function djSet(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
function getCart(){ return djGet('djakout-cart', []); }
function setCart(c){ djSet('djakout-cart', c); refreshCartUI(); }
function cartQty(){ return getCart().reduce(function(a,i){ return a + i.qty; }, 0); }
function lineTotal(i){ var P = PRODUCTS[i.slug]; return P.price * i.qty + (i.mode === 'home' ? P.fee : 0); }
function refreshCartUI(){
  var b = document.getElementById('cart-btn');
  if (b) b.textContent = (window.DJ_LANG === 'fr' ? 'Panier' : 'Panyen') + ' (' + cartQty() + ')';
}
function openOverlay(html){
  var o = document.getElementById('dj-overlay'); if (!o) return;
  document.getElementById('dj-panel').innerHTML = html;
  o.style.display = 'flex';
}
function closeOverlay(){ var o = document.getElementById('dj-overlay'); if (o) o.style.display = 'none'; }
function djHead(t){ return '<button class="x" onclick="closeOverlay()" aria-label="×">×</button><h3>' + t + '</h3>'; }
function openCart(){
  var c = getCart(), h = djHead(djStr('cart'));
  if (!c.length) {
    h += '<p style="font-size:16px">' + djStr('empty') + '</p><p class="dj-note">' + djStr('emptySub') + '</p>' +
         '<button class="dj-sec" onclick="closeOverlay()">' + djStr('contBtn') + '</button>';
  } else {
    var tot = 0;
    c.forEach(function(i, idx){
      var P = PRODUCTS[i.slug], lt = lineTotal(i); tot += lt;
      h += '<div class="dj-item"><img src="' + P.img + '" alt="">' +
        '<div><div class="nm">' + (P.card[window.DJ_LANG] || P.card.kr) + '</div>' +
        '<div class="md">' + (i.mode === 'home' ? djStr('delivHome') : djStr('pickup')) + ' · ' + djStr('qty') + ' ' + i.qty + '</div></div>' +
        '<div class="pr">' + djFmt(lt) + ' G</div>' +
        '<button class="rm" onclick="cartRemove(' + idx + ')" aria-label="×">✕</button></div>';
    });
    var needAddr = c.some(function(i){ return i.mode === 'home'; });
    h += '<div class="dj-total"><span>' + djStr('total') + '</span><span>' + djFmt(tot) + ' G</span></div>' +
      '<label style="font-weight:700;font-size:14px">' + djStr('phoneLab') + '</label>' +
      '<input class="dj-phone" id="dj-phone" inputmode="tel" placeholder="Eg: 34 00 00 00">' +
      (needAddr ? '<label style="font-weight:700;font-size:14px">' + djStr('addrLab') + '</label>' +
      '<input class="dj-phone" id="dj-address" placeholder="' + djStr('addrPh') + '">' +
      '<p class="dj-note">' + djStr('addrNote') + '</p>' : '') +
      '<p class="form-err" id="dj-err"></p>' +
      '<button class="dj-act" onclick="confirmOrder(\'cart\')">' + djStr('orderBtn') + ' — ' + djFmt(tot) + ' G</button>' +
      '<button class="dj-sec" onclick="closeOverlay()">' + djStr('contBtn') + '</button>';
  }
  openOverlay(h);
}
function cartRemove(idx){ var c = getCart(); c.splice(idx, 1); setCart(c); openCart(); }
function addToCart(slug, qty, mode){
  var c = getCart(), found = false;
  c.forEach(function(i){ if (i.slug === slug && i.mode === mode) { i.qty = Math.min(PRODUCTS[slug].stock, i.qty + qty); found = true; } });
  if (!found) c.push({ slug: slug, qty: qty, mode: mode });
  setCart(c);
}
function orderCode(){ return 'DJK-' + Math.floor(100000 + Math.random() * 900000); }
function validPhone(v){ return (v || '').replace(/\D/g, '').length >= 8; }
function confirmOrder(src){
  var ph = document.getElementById('dj-phone'), err = document.getElementById('dj-err');
  if (!ph || !validPhone(ph.value)) { if (err) { err.textContent = djStr('phoneBad'); err.style.display = 'block'; } if (ph) ph.classList.add('bad'); return; }
  var items = [], tot = 0;
  if (src === 'cart') { items = getCart(); items.forEach(function(i){ tot += lineTotal(i); }); }
  else { items = [{ slug: DJ_P ? djSlug() : 'soulye', qty: DJ_QTY, mode: DJ_MODE }]; tot = lineTotal(items[0]); }
  var needAddr = items.some(function(i){ return i.mode === 'home'; });
  var addrEl = document.getElementById('dj-address'), addr = addrEl ? addrEl.value.trim() : '';
  if (needAddr && addr.length < 6) { if (err) { err.textContent = djStr('addrBad'); err.style.display = 'block'; } if (addrEl) addrEl.classList.add('bad'); return; }
  var code = orderCode();
  var orders = djGet('djakout-orders', []); orders.push({ code: code, items: items, total: tot, phone: ph.value, address: addr, when: Date.now() });
  djSet('djakout-orders', orders);
  if (src === 'cart') setCart([]);
  openOverlay(djHead(djStr('okTitle')) + '<div class="dj-ok"><div class="big">✅</div>' +
    '<p style="font-size:15.5px;margin:8px 0">' + djStr('okText') + '</p><div class="dj-code">' + code + '</div>' +
    '<div class="dj-total"><span>' + djStr('total') + '</span><span>' + djFmt(tot) + ' G</span></div>' +
    '<button class="dj-sec" onclick="closeOverlay()">' + djStr('close') + '</button></div>');
}
function openAccount(){
  openOverlay(djHead(djStr('acctTitle')) + '<p style="font-size:15.5px;line-height:1.55">' + djStr('acctText') + '</p>' +
    '<a class="dj-act" style="display:block;text-align:center;text-decoration:none" href="enskri.html">' + djStr('acctSeller') + '</a>' +
    '<a class="dj-sec" style="display:block;text-align:center;text-decoration:none" href="mailto:kontak@djakoutmache.com">' + djStr('acctMail') + '</a>');
}
// Paj pwodwi: peman + achte
var DJ_PAY = 'moncash';
function selectPay(p){
  DJ_PAY = p;
  var m = document.getElementById('pay-moncash'), k = document.getElementById('pay-kach');
  if (m) m.classList.toggle('sel', p === 'moncash');
  if (k) k.classList.toggle('sel', p === 'kach');
  if (p === 'kach' && DJ_MODE === 'home') selectMode('pickup');
}
function buyNow(){
  if (!DJ_P) return;
  var P = DJ_P, tot = lineTotal({ slug: djSlug(), qty: DJ_QTY, mode: DJ_MODE });
  var h = djHead(djStr('buyTitle')) +
    '<div class="dj-item"><img src="' + P.img + '" alt=""><div><div class="nm">' + (P.name[window.DJ_LANG] || P.name.kr) + '</div>' +
    '<div class="md">' + (DJ_MODE === 'home' ? djStr('delivHome') : djStr('pickup')) + ' · ' + djStr('qty') + ' ' + DJ_QTY + ' · ' + djStr('pay') + ': ' + (DJ_PAY === 'kach' ? djStr('kach') : djStr('moncash')) + '</div></div>' +
    '<div class="pr">' + djFmt(tot) + ' G</div></div>' +
    '<label style="font-weight:700;font-size:14px">' + djStr('phoneLab') + '</label>' +
    '<input class="dj-phone" id="dj-phone" inputmode="tel" placeholder="Eg: 34 00 00 00">' +
    (DJ_MODE === 'home' ? '<label style="font-weight:700;font-size:14px">' + djStr('addrLab') + '</label>' +
    '<input class="dj-phone" id="dj-address" placeholder="' + djStr('addrPh') + '">' +
    '<p class="dj-note">' + djStr('addrNote') + '</p>' : '') +
    '<p class="form-err" id="dj-err"></p>' +
    '<button class="dj-act" onclick="confirmOrder(\'buy\')">' + djStr('confirm') + ' — ' + djFmt(tot) + ' G</button>';
  openOverlay(h);
}
function addToCartBtn(){ addToCart(djSlug(), DJ_QTY, DJ_MODE); openCart(); }
// Akèy: rechèch + kategori
var DJ_CAT = 'tout', DJ_Q = '';
function djNorm(t){ return (t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
function applyFilters(){
  var n = 0;
  document.querySelectorAll('.card[data-cat]').forEach(function(card){
    var okCat = (DJ_CAT === 'tout' || card.getAttribute('data-cat') === DJ_CAT);
    var okQ = (!DJ_Q || djNorm(card.getAttribute('data-search')).indexOf(DJ_Q) !== -1);
    var show = okCat && okQ;
    card.style.display = show ? '' : 'none';
    if (show) n++;
  });
  var nr = document.getElementById('no-result'); if (nr) nr.style.display = n ? 'none' : 'block';
}
function filterCat(el, key){
  DJ_CAT = key;
  document.querySelectorAll('.cats a').forEach(function(a){ a.classList.toggle('on', a === el); });
  applyFilters();
  return false;
}
function doSearch(){
  var b = document.getElementById('searchbox');
  DJ_Q = djNorm(b ? b.value : '').trim();
  applyFilters();
}
function resetFilters(){
  DJ_CAT = 'tout'; DJ_Q = '';
  var b = document.getElementById('searchbox'); if (b) b.value = '';
  document.querySelectorAll('.cats a').forEach(function(a, i){ a.classList.toggle('on', i === 0); });
  applyFilters();
}
// Enskripsyon vandè / kourye
function djWelcome(kind, name, L){
  var first = name.split(' ')[0];
  if (kind === 'seller') {
    return (L === 'fr')
      ? "Bienvenue chez Djakout Mache, " + first + " ! 🎉<br>Votre compte vendeur est créé — vous faites partie des premiers vendeurs du Marché d'Haïti dans le Grand Sud.<br>Nous avons reçu la photo de votre pièce d'identité et celle de votre boutique — notre équipe les valide en ligne sous 48 h ; dès la validation, vous recevez le badge Vérifié et vous pouvez commencer à lister vos produits.<br>Vos avantages : vous gardez 90 % de chaque vente · commission de 10 % sur le prix du produit seulement · zéro frais de mise en vente · zéro frais mensuel.<br>Une question ? kontak@djakoutmache.com<br>— L'équipe Djakout Mache"
      : "Byenveni nan Djakout Mache, " + first + "! 🎉<br>Kont vandè ou a kreye — ou fè pati premye vandè Mache Ayiti a nan Gran Sid la.<br>Nou resevwa foto pyès idantite w ak foto boutik ou a — ekip nou an ap valide yo sou entènèt nan 48 è; depi w valide, ou resevwa badj Verifye a epi w ka kòmanse liste pwodwi w yo.<br>Avantaj ou yo: ou kenbe 90% sou chak vant · komisyon 10% sou pri pwodwi a sèlman · zewo frè pou liste · zewo frè chak mwa.<br>Kesyon? kontak@djakoutmache.com<br>— Ekip Djakout Mache";
  }
  return (L === 'fr')
    ? "Bienvenue chez Djakout Mache, " + first + " ! 🎉<br>Votre compte coursier est créé.<br>Nous avons reçu la photo de votre pièce d'identité et celle de votre véhicule — notre équipe les valide en ligne sous 48 h ; dès la validation, vous commencez à recevoir des livraisons dans votre zone.<br>Vos avantages : vous recevez l'intégralité des frais de livraison (200–350 G par livraison) · paiement par MonCash chaque semaine · bonnes notes = plus de livraisons.<br>Une question ? kontak@djakoutmache.com<br>— L'équipe Djakout Mache"
    : "Byenveni nan Djakout Mache, " + first + "! 🎉<br>Kont kourye ou a kreye.<br>Nou resevwa foto pyès idantite w ak foto veyikil ou a — ekip nou an ap valide yo sou entènèt nan 48 è; depi w valide, w ap kòmanse resevwa livrezon nan zòn ou a.<br>Avantaj ou yo: ou resevwa frè livrezon an antye (200–350 G pa livrezon) · peman pa MonCash chak semèn · bon nòt = plis livrezon.<br>Kesyon? kontak@djakoutmache.com<br>— Ekip Djakout Mache";
}
function submitSignup(kind){
  var pre = (kind === 'seller') ? 'f-s-' : 'f-c-';
  function val(id){ var e = document.getElementById(id); return e ? e.value.trim() : ''; }
  function hasFile(id){ var e = document.getElementById(id); return !!(e && e.files && e.files.length > 0); }
  var name = val(pre + 'name'), phone = val(pre + 'phone'), agree = document.getElementById(pre + 'agree');
  var extra = (kind === 'seller') ? val('f-s-sells') : val('f-c-plate');
  var address = (kind === 'seller') ? val('f-s-address') : '';
  var f1 = pre + 'idphoto', f2 = (kind === 'seller') ? 'f-s-shopphoto' : 'f-c-vehphoto';
  var bad = [];
  if (!name) bad.push(pre + 'name');
  if (!validPhone(phone)) bad.push(pre + 'phone');
  if (!extra) bad.push((kind === 'seller') ? 'f-s-sells' : 'f-c-plate');
  if (kind === 'seller' && !address) bad.push('f-s-address');
  if (!hasFile(f1)) bad.push(f1);
  if (!hasFile(f2)) bad.push(f2);
  [pre + 'name', pre + 'phone', 'f-s-sells', 'f-c-plate', 'f-s-address', f1, f2].forEach(function(id){ var e = document.getElementById(id); if (e) e.classList.remove('bad'); });
  bad.forEach(function(id){ var e = document.getElementById(id); if (e) e.classList.add('bad'); });
  var err = document.getElementById(pre + 'err');
  var L = window.DJ_LANG;
  if (bad.length || !(agree && agree.checked)) {
    if (err) { err.style.display = 'block'; err.textContent = (L === 'fr')
      ? "Veuillez remplir les champs entourés en rouge et joindre les deux photos demandées" + ((agree && agree.checked) ? "." : " et cocher la case d'accord pour la vérification en ligne.")
      : "Tanpri ranpli chan ki antoure an wouj yo epi mete de foto yo mande yo" + ((agree && agree.checked) ? "." : " epi koche kaz akò pou verifikasyon sou entènèt la."); }
    return;
  }
  var list = djGet('djakout-signups', []); list.push({ kind: kind, name: name, phone: phone, address: address, when: Date.now() }); djSet('djakout-signups', list);
  var box = document.getElementById(pre + 'form');
  box.innerHTML = '<div class="success-box"><div class="big">🎉</div>' +
    '<div style="text-align:left;font-size:15.5px;line-height:1.6;max-width:520px;margin:0 auto">' + djWelcome(kind, name, 'kr') + '</div>' +
    '<hr style="border:none;border-top:1.5px solid var(--line);margin:18px auto;max-width:520px">' +
    '<div style="text-align:left;font-size:15.5px;line-height:1.6;max-width:520px;margin:0 auto">' + djWelcome(kind, name, 'fr') + '</div>' +
    '<a class="dj-sec" style="display:inline-block;text-decoration:none;margin-top:16px" href="index.html">' + ((L === 'fr') ? '← Retour au marché' : '← Retounen nan mache a') + '</a></div>';
}
// Inisyalizasyon paj
(function(){
  refreshCartUI();
  var params = new URLSearchParams(location.search);
  var cat = params.get('cat'), q = params.get('q');
  if (q) { var b = document.getElementById('searchbox'); if (b) { b.value = q; DJ_Q = djNorm(q).trim(); } }
  if (cat) {
    DJ_CAT = cat;
    document.querySelectorAll('.cats a').forEach(function(a){ a.classList.toggle('on', a.getAttribute('data-catkey') === cat); });
  }
  if (document.querySelector('.card[data-cat]')) applyFilters();
  if (location.hash === '#panye' && typeof openCart === 'function') openCart();
})();
