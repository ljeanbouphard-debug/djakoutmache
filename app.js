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
var DJ_P = null, DJ_MODE = 'home', DJ_QTY = 1, DJ_SLUG_OVERRIDE = null;
function djSlug(){
  if (DJ_SLUG_OVERRIDE && PRODUCTS[DJ_SLUG_OVERRIDE]) return DJ_SLUG_OVERRIDE;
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
  var ogI = document.querySelector('meta[property="og:image"]'); if (ogI) ogI.setAttribute('content', P.img.indexOf('http') === 0 ? P.img : 'https://djakoutmache.com/' + P.img);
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
  specs += '<li>' + (L==='fr' ? 'Retour : si le produit ne correspond pas à la description, refusez-le à la livraison — vous êtes intégralement remboursé' : 'Retou: si pwodwi a pa koresponn ak deskripsyon an, ou refize l nan livrezon an — lajan w remèt ou nèt') + '</li>';
  document.getElementById('p-specs').innerHTML = specs;
}
function selectMode(m){
  DJ_MODE = m;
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
        okRealTitle:'Kòmand ou yo anrejistre!', okRealText:'Mèsi! Men kòmand ou yo. Apre peman an konfime, w ap resevwa kòd livrezon w la pa SMS — bay li SÈLMAN lè pwodwi a nan men w, se li k libere lajan vandè a.',
        payBtn:'Peye ak MonCash', payManualNote:'Ekip la ap kontakte w sou nimewo w pou peman MonCash la.', payFailNote:'Peman an poko ka lanse sou entènèt — ekip la ap kontakte w pou finalize l.',
        exNote:'Pwodwi egzanp sa yo poko ka kòmande sou entènèt — yo rete nan panye w.',
        loginTitle:'Konekte pou w finalize kòmand la', loginText:'Kòmand ou yo anrejistre sou kont ou ak nimewo telefòn ou — se konsa w resevwa kòd livrezon w la epi w ka swiv kòmand ou yo. Antre nimewo w, n ap voye yon kòd ba ou pa SMS.',
        sendCodeBtn:'Voye kòd la', codeLab:'Kòd ou resevwa pa SMS la:', codeBtn:'Konfime epi voye kòmand la', waitNote:'Premye koneksyon an ka pran yon ti moman si sèvis la ap dòmi — mèsi pou pasyans ou.',
        myOrders:'Wè kòmand mwen yo', partFail:'Kèk kòmand pa t pase: ',
        acctTitle:'Kont mwen', acctText:'Pou w achte, ou konekte ak nimewo telefòn ou + yon kòd SMS — se konsa w resevwa kòd livrezon w la epi w ka swiv kòmand ou yo. Vandè a touche sèlman lè w bay kòd la apre w fin wè pwodwi a.',
        acctSeller:'M vle vann sou Djakout', acctMail:'Ekri nou: kontak@djakoutmache.com', close:'Fèmen',
        buyTitle:'Rezime kòmand ou a', qty:'Kantite', pay:'Peman', moncash:'MonCash',
        confirm:'Konfime kòmand la', added:'Ajoute nan panye a ✓' },
  fr: { cart:'Mon panier', empty:'Votre panier est vide.', emptySub:'Ajoutez des produits depuis leur page, vous les retrouverez ici.',
        total:'TOTAL', orderBtn:'Envoyer la commande', contBtn:'Continuer mes achats', delivHome:'Livraison à domicile', pickup:'Retrait en boutique',
        phoneLab:'Votre numéro de téléphone (pour le code de livraison par SMS) :', phoneBad:'Veuillez entrer un numéro de téléphone valide (8 chiffres minimum).',
        addrLab:'Votre adresse de livraison (zone + repère) :', addrPh:'Exemple : Rue Providence, en face de la pharmacie, Les Cayes', addrBad:"Veuillez écrire l'adresse de livraison (votre zone + un repère) — le coursier en a besoin pour livrer le colis.", addrNote:"Le coursier vous appellera sur votre numéro quand il arrivera dans votre zone.",
        okTitle:'Votre commande est enregistrée !', okText:"Merci ! L'équipe Djakout vous contactera sur votre numéro pour confirmer le paiement MonCash et la livraison. Gardez votre code de commande :",
        okRealTitle:'Vos commandes sont enregistrées !', okRealText:'Merci ! Voici vos commandes. Après la confirmation du paiement, vous recevrez votre code de livraison par SMS — donnez-le UNIQUEMENT quand le produit est entre vos mains, c\u2019est lui qui libère l\u2019argent du vendeur.',
        payBtn:'Payer avec MonCash', payManualNote:'L\u2019équipe vous contactera sur votre numéro pour le paiement MonCash.', payFailNote:'Le paiement ne peut pas encore être lancé en ligne — l\u2019équipe vous contactera pour le finaliser.',
        exNote:'Ces produits d\u2019exemple ne peuvent pas encore être commandés en ligne — ils restent dans votre panier.',
        loginTitle:'Connectez-vous pour finaliser la commande', loginText:'Vos commandes sont enregistrées sur votre compte avec votre numéro de téléphone — c\u2019est ainsi que vous recevez votre code de livraison et suivez vos commandes. Entrez votre numéro, nous vous enverrons un code par SMS.',
        sendCodeBtn:'Envoyer le code', codeLab:'Le code reçu par SMS :', codeBtn:'Confirmer et envoyer la commande', waitNote:'La première connexion peut prendre un moment si le service est en veille — merci de votre patience.',
        myOrders:'Voir mes commandes', partFail:'Certaines commandes ne sont pas passées : ',
        acctTitle:'Mon compte', acctText:"Pour acheter, vous vous connectez avec votre numéro de téléphone + un code SMS — c'est ainsi que vous recevez votre code de livraison et suivez vos commandes. Le vendeur n'est payé que lorsque vous donnez le code après avoir vu le produit.",
        acctSeller:'Je veux vendre sur Djakout', acctMail:'Écrivez-nous : kontak@djakoutmache.com', close:'Fermer',
        buyTitle:'Résumé de votre commande', qty:'Quantité', pay:'Paiement', moncash:'MonCash',
        confirm:'Confirmer la commande', added:'Ajouté au panier ✓' }
};
function djStr(k){ var L = DJ_S[window.DJ_LANG] || DJ_S.kr; return L[k] || k; }
function djGet(k, d){ try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } }
function djSet(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
function getCart(){ return djGet('djakout-cart', []); }
function setCart(c){ djSet('djakout-cart', c); refreshCartUI(); }
function cartQty(){ return getCart().reduce(function(a,i){ return a + i.qty; }, 0); }
function lineTotal(i){ var P = PRODUCTS[i.slug]; if (!P) return 0; return P.price * i.qty + (i.mode === 'home' ? P.fee : 0); }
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
      if (!P) {
        h += '<div class="dj-item"><div><div class="nm">' + (window.DJ_LANG === 'fr' ? 'Produit indisponible' : 'Pwodwi a pa disponib') + '</div></div>' +
          '<button class="rm" onclick="cartRemove(' + idx + ')" aria-label="×">✕</button></div>';
        return;
      }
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
  // Pwodwi ki soti nan backend la (vandè verifye) -> kòmand reyèl nan sistèm nan.
  // Pwodwi egzanp yo rete sou ansyen wout lokal la (ekip la konfime pa telefòn).
  var apiItems = items.filter(function(i){ var P = PRODUCTS[i.slug]; return P && P.apiId; });
  if (!apiItems.length) { djLocalOrder(src, items, tot, ph.value, addr); return; }
  var sampleItems = items.filter(function(i){ var P = PRODUCTS[i.slug]; return !(P && P.apiId); });
  DJ_PENDING = { src: src, apiItems: apiItems, sampleItems: sampleItems, phone: ph.value, addr: addr };
  if (djGet('djakout-token', null)) {
    djApi('/api/me', { timeout: 60000 })
      .then(function(){ djSubmitApiOrders(); })
      .catch(function(){ try { localStorage.removeItem('djakout-token'); } catch(e){} djCheckoutLogin(); });
  } else {
    djCheckoutLogin();
  }
}
function djLocalOrder(src, items, tot, phone, addr){
  var code = orderCode();
  var orders = djGet('djakout-orders', []); orders.push({ code: code, items: items, total: tot, phone: phone, address: addr, when: Date.now() });
  djSet('djakout-orders', orders);
  if (src === 'cart') setCart([]);
  openOverlay(djHead(djStr('okTitle')) + '<div class="dj-ok"><div class="big">✅</div>' +
    '<p style="font-size:15.5px;margin:8px 0">' + djStr('okText') + '</p><div class="dj-code">' + code + '</div>' +
    '<div class="dj-total"><span>' + djStr('total') + '</span><span>' + djFmt(tot) + ' G</span></div>' +
    '<button class="dj-sec" onclick="closeOverlay()">' + djStr('close') + '</button></div>');
}
// ---------- Checkout reyèl: koneksyon achtè a (telefòn + kòd SMS) ----------
var DJ_PENDING = null;
function djCheckoutLogin(){
  var h = djHead(djStr('loginTitle')) +
    '<p style="font-size:15.5px;line-height:1.55">' + djStr('loginText') + '</p>' +
    '<label style="font-weight:700;font-size:14px">' + djStr('phoneLab') + '</label>' +
    '<input class="dj-phone" id="dj-co-phone" inputmode="tel" placeholder="Eg: 34 00 00 00" value="' + (DJ_PENDING ? DJ_PENDING.phone : '') + '">' +
    '<div id="dj-co-step2" style="display:none">' +
    '<label style="font-weight:700;font-size:14px">' + djStr('codeLab') + '</label>' +
    '<input class="dj-phone" id="dj-co-code" inputmode="numeric" placeholder="123456">' +
    '<p class="dj-note" id="dj-co-dev"></p></div>' +
    '<p class="dj-note">' + djStr('waitNote') + '</p>' +
    '<p class="form-err" id="dj-co-err"></p>' +
    '<button class="dj-act" id="dj-co-send" onclick="djCheckoutSendCode()">' + djStr('sendCodeBtn') + '</button>' +
    '<button class="dj-act" id="dj-co-go" style="display:none" onclick="djCheckoutVerify()">' + djStr('codeBtn') + '</button>' +
    '<button class="dj-sec" onclick="closeOverlay()">' + djStr('close') + '</button>';
  openOverlay(h);
}
function djCoErr(msg){
  var e = document.getElementById('dj-co-err');
  if (e) { e.textContent = msg || ''; e.style.display = msg ? 'block' : 'none'; }
}
function djCheckoutSendCode(){
  var ph = document.getElementById('dj-co-phone');
  var phone = ph ? ph.value.trim() : '';
  if (!validPhone(phone)) { djCoErr(djStr('phoneBad')); if (ph) ph.classList.add('bad'); return; }
  djCoErr('');
  if (DJ_PENDING) DJ_PENDING.phone = phone;
  var btn = document.getElementById('dj-co-send');
  if (btn) btn.disabled = true;
  djApi('/api/auth/request-code', { method: 'POST', timeout: 60000, body: { phone: phone } })
    .then(function(r){
      document.getElementById('dj-co-step2').style.display = '';
      document.getElementById('dj-co-send').style.display = 'none';
      document.getElementById('dj-co-go').style.display = '';
      var d = document.getElementById('dj-co-dev');
      if (d) d.textContent = r.devCode ? ((window.DJ_LANG === 'fr') ? 'Version test — votre code : ' : 'Vèsyon tès — kòd ou a: ') + r.devCode : '';
    })
    .catch(function(e){ if (btn) btn.disabled = false; djCoErr(e.message); });
}
function djCheckoutVerify(){
  var ph = document.getElementById('dj-co-phone'), cd = document.getElementById('dj-co-code');
  var phone = ph ? ph.value.trim() : '', code = cd ? cd.value.trim() : '';
  if (!code) { djCoErr(djStr('codeLab')); return; }
  djCoErr('');
  var btn = document.getElementById('dj-co-go');
  if (btn) btn.disabled = true;
  djApi('/api/auth/verify', { method: 'POST', timeout: 60000, body: { phone: phone, code: code } })
    .then(function(v){ djSet('djakout-token', v.token); djSubmitApiOrders(); })
    .catch(function(e){ if (btn) btn.disabled = false; djCoErr(e.message); });
}
// ---------- Checkout reyèl: kreye kòmand yo nan backend la ----------
// Yon kòmand backend = yon vandè + yon mòd (+ yon zòn si livrezon).
function djOrderGroups(apiItems){
  var groups = [], byKey = {};
  apiItems.forEach(function(i){
    var P = PRODUCTS[i.slug];
    var mode = (i.mode === 'home') ? 'livrezon' : 'ranmasaj';
    var key = P.sellerId + '|' + mode + '|' + (mode === 'livrezon' ? (P.zone || '') : '');
    if (!byKey[key]) { byKey[key] = { sellerId: P.sellerId, mode: mode, zone: P.zone, items: [] }; groups.push(byKey[key]); }
    byKey[key].items.push({ productId: P.apiId, qty: i.qty, slug: i.slug });
  });
  return groups;
}
function djSubmitApiOrders(){
  var P0 = DJ_PENDING;
  if (!P0) return;
  openOverlay(djHead(djStr('loginTitle')) + '<p style="font-size:16px;text-align:center;padding:18px 0">⏳ ' +
    ((window.DJ_LANG === 'fr') ? 'Envoi de vos commandes…' : 'N ap voye kòmand ou yo…') + '</p>');
  var groups = djOrderGroups(P0.apiItems);
  var created = [], failed = [], doneKeys = {};
  var chain = Promise.resolve();
  groups.forEach(function(g){
    chain = chain.then(function(){
      var body = { items: g.items.map(function(x){ return { productId: x.productId, qty: x.qty }; }), mode: g.mode };
      if (g.mode === 'livrezon') { body.zone = g.zone; body.deliveryAddress = P0.addr; }
      return djApi('/api/orders', { method: 'POST', timeout: 60000, body: body })
        .then(function(r){
          g.items.forEach(function(x){ doneKeys[x.slug + '|' + (g.mode === 'livrezon' ? 'home' : 'pickup')] = true; });
          var o = r.order;
          return djApi('/api/orders/' + o.id + '/pay', { method: 'POST', timeout: 60000, body: {} })
            .then(function(pay){ created.push({ code: o.code, total: o.total_g, redirectUrl: pay.redirectUrl || null, provider: pay.provider || null }); })
            .catch(function(){ created.push({ code: o.code, total: o.total_g, redirectUrl: null, provider: null, payFailed: true }); });
        })
        .catch(function(e){ failed.push(e.message); });
    });
  });
  chain.then(function(){
    // Retire nan panye a sèlman liy API ki reyisi yo; liy egzanp yo rete.
    if (P0.src === 'cart') {
      setCart(getCart().filter(function(i){ return !doneKeys[i.slug + '|' + i.mode]; }));
    }
    DJ_PENDING = null;
    if (!created.length) {
      openOverlay(djHead(djStr('okRealTitle')) + '<p class="form-err" style="display:block">' + (failed[0] || '') + '</p>' +
        '<button class="dj-act" onclick="openCart()">' + djStr('cart') + '</button>' +
        '<button class="dj-sec" onclick="closeOverlay()">' + djStr('close') + '</button>');
      return;
    }
    var h = djHead(djStr('okRealTitle')) + '<div class="dj-ok"><div class="big">✅</div>' +
      '<p style="font-size:15.5px;margin:8px 0">' + djStr('okRealText') + '</p>';
    created.forEach(function(o){
      h += '<div class="dj-code">' + o.code + '</div>' +
        '<div class="dj-total"><span>' + djStr('total') + '</span><span>' + djFmt(o.total) + ' G</span></div>' +
        (o.redirectUrl
          ? '<a class="dj-act" style="display:block;text-align:center;text-decoration:none;margin:10px 0" href="' + o.redirectUrl + '" target="_blank" rel="noopener">' + djStr('payBtn') + ' — ' + djFmt(o.total) + ' G</a>'
          : '<p class="dj-note">' + (o.payFailed ? djStr('payFailNote') : djStr('payManualNote')) + '</p>');
    });
    if (failed.length) h += '<p class="form-err" style="display:block">' + djStr('partFail') + failed.join(' · ') + '</p>';
    if (P0.src === 'cart' && P0.sampleItems.length) h += '<p class="dj-note">' + djStr('exNote') + '</p>';
    h += '<a class="dj-sec" style="display:block;text-align:center;text-decoration:none" href="dashboard.html">' + djStr('myOrders') + '</a>' +
      '<button class="dj-sec" onclick="closeOverlay()">' + djStr('close') + '</button></div>';
    openOverlay(h);
  });
}
function openAccount(){
  openOverlay(djHead(djStr('acctTitle')) + '<p style="font-size:15.5px;line-height:1.55">' + djStr('acctText') + '</p>' +
    '<a class="dj-act" style="display:block;text-align:center;text-decoration:none" href="dashboard.html">' + djStr('myOrders') + '</a>' +
    '<a class="dj-sec" style="display:block;text-align:center;text-decoration:none" href="enskri.html">' + djStr('acctSeller') + '</a>' +
    '<a class="dj-sec" style="display:block;text-align:center;text-decoration:none" href="mailto:kontak@djakoutmache.com">' + djStr('acctMail') + '</a>');
}
// Paj pwodwi: peman + achte
var DJ_PAY = 'moncash';
function selectPay(p){
  DJ_PAY = 'moncash';
  var m = document.getElementById('pay-moncash');
  if (m) m.classList.add('sel');
}
function buyNow(){
  if (!DJ_P) return;
  var P = DJ_P, tot = lineTotal({ slug: djSlug(), qty: DJ_QTY, mode: DJ_MODE });
  var h = djHead(djStr('buyTitle')) +
    '<div class="dj-item"><img src="' + P.img + '" alt=""><div><div class="nm">' + (P.name[window.DJ_LANG] || P.name.kr) + '</div>' +
    '<div class="md">' + (DJ_MODE === 'home' ? djStr('delivHome') : djStr('pickup')) + ' · ' + djStr('qty') + ' ' + DJ_QTY + ' · ' + djStr('pay') + ': ' + djStr('moncash') + '</div></div>' +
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
  djSignupStart(kind, { name: name, phone: phone, address: address });
}
function djSignupDone(kind, name, welcome){
  var pre = (kind === 'seller') ? 'f-s-' : 'f-c-';
  var L = window.DJ_LANG;
  var wKr = (welcome && welcome.kr) ? welcome.kr.replace(/\n/g, '<br>') : djWelcome(kind, name, 'kr');
  var wFr = (welcome && welcome.fr) ? welcome.fr.replace(/\n/g, '<br>') : djWelcome(kind, name, 'fr');
  var box = document.getElementById(pre + 'form');
  box.innerHTML = '<div class="success-box"><div class="big">🎉</div>' +
    '<div style="text-align:left;font-size:15.5px;line-height:1.6;max-width:520px;margin:0 auto">' + wKr + '</div>' +
    '<hr style="border:none;border-top:1.5px solid var(--line);margin:18px auto;max-width:520px">' +
    '<div style="text-align:left;font-size:15.5px;line-height:1.6;max-width:520px;margin:0 auto">' + wFr + '</div>' +
    '<a class="dj-sec" style="display:inline-block;text-decoration:none;margin-top:16px" href="index.html">' + ((L === 'fr') ? '← Retour au marché' : '← Retounen nan mache a') + '</a></div>';
}
// ---------- Koneksyon ak backend la (API Djakout Mache) ----------
var DJ_API = 'https://djakout-backend.onrender.com';
var DJ_ZONES = null;
var DJ_ZONE_FEE = { 'okay-torbek': 200, 'kanperen-chantal': 350 };
var DJ_ZONE_TIME = {
  'okay-torbek': { kr: 'menm jou, anvan 3è PM', fr: 'jour même, avant 15h' },
  'kanperen-chantal': { kr: '24 è', fr: '24 h' }
};
function djApi(path, opts){
  opts = opts || {};
  var ctrl = ('AbortController' in window) ? new AbortController() : null;
  var to = setTimeout(function(){ if (ctrl) ctrl.abort(); }, opts.timeout || 20000);
  var headers = {};
  if (!opts.form) headers['Content-Type'] = 'application/json';
  var tok = djGet('djakout-token', null);
  if (tok) headers['Authorization'] = 'Bearer ' + tok;
  return fetch(DJ_API + path, {
    method: opts.method || 'GET', headers: headers,
    body: opts.form ? opts.form : (opts.body ? JSON.stringify(opts.body) : undefined),
    signal: ctrl ? ctrl.signal : undefined
  }).then(function(r){
    clearTimeout(to);
    return r.json().catch(function(){ return {}; }).then(function(j){
      if (!r.ok) throw new Error(j.error || ('HTTP ' + r.status));
      return j;
    });
  }).catch(function(e){ clearTimeout(to); throw e; });
}
function djLoadZones(){
  if (DJ_ZONES) return Promise.resolve(DJ_ZONES);
  return djApi('/api/zones', { timeout: 15000 }).then(function(zs){
    DJ_ZONES = {};
    zs.forEach(function(z){ DJ_ZONES[z.key] = z; DJ_ZONE_FEE[z.key] = z.fee; });
    return DJ_ZONES;
  }).catch(function(){ DJ_ZONES = {}; return DJ_ZONES; });
}
function djCatKey(cat){
  var t = djNorm(cat || '');
  if (/telefon|elektwonik|elektronik|televizyon|mont/.test(t)) return 'telefon';
  if (/soulye/.test(t)) return 'soulye';
  if (/bote|parfen|pafen|swen|cheve/.test(t)) return 'bote';
  if (/manje|diri|epis|agro/.test(t)) return 'manje';
  if (/zouti|materyo|pesez/.test(t)) return 'zouti';
  if (/wob|fanm/.test(t)) return 'rad-fanm';
  if (/gason/.test(t)) return 'rad-gason';
  if (/kay|kwizin|meb/.test(t)) return 'kay';
  if (/atizana/.test(t)) return 'atizana';
  if (/timoun|bebe/.test(t)) return 'timoun';
  if (/espo|sport/.test(t)) return 'espo';
  return 'lot';
}
function djMapApiProduct(p){
  var key = 'api-' + p.id;
  var fee = (DJ_ZONES && DJ_ZONES[p.zone] && DJ_ZONES[p.zone].fee) || DJ_ZONE_FEE[p.zone] || 200;
  var tm = DJ_ZONE_TIME[p.zone] || { kr: '24 è', fr: '24 h' };
  var prod = {
    apiId: p.id, sellerId: p.seller_id, zone: p.zone,
    img: p.photo_url ? (DJ_API + p.photo_url) : 'assets/djakout-badge.png',
    price: p.price_g,
    usd: '$' + Math.max(1, Math.round(p.price_g / 132)),
    stars: p.seller_rating ? String(p.seller_rating) : '—',
    sales: 0,
    stock: p.stock,
    fee: fee,
    veh: 'moto',
    mode: 'home',
    name: { kr: p.name, fr: p.name },
    card: { kr: p.name, fr: p.name },
    cat: { kr: p.category || 'Lòt', fr: p.category || 'Autre' },
    cond: p.condition === 'okazyon' ? { kr: 'OKAZYON', fr: 'OCCASION' } : { kr: 'NÈF', fr: 'NEUF' },
    seller: p.shop_name,
    loc: { kr: p.city, fr: p.city },
    time: tm,
    point: { kr: 'Boutik ' + p.shop_name + ' — ' + p.city, fr: 'Boutique ' + p.shop_name + ' — ' + p.city },
    desc: { kr: p.description || p.name, fr: p.description || p.name },
    specs: []
  };
  PRODUCTS[key] = prod;
  return prod;
}
function djRenderLive(products){
  var sec = document.getElementById('dj-live-sec'), grid = document.getElementById('dj-live-grid');
  if (!sec || !grid) return;
  grid.innerHTML = products.map(function(p){
    var P = djMapApiProduct(p), L = window.DJ_LANG;
    var href = 'produit.html?id=' + p.id;
    var stars = p.seller_rating
      ? '★ ' + p.seller_rating + ' <span class="n">(' + (p.seller_rating_count || 0) + ')</span>'
      : '★ <span class="n" data-kr="Nouvo vandè" data-fr="Nouveau vendeur">Nouvo vandè</span>';
    return '<div class="card" data-cat="' + djCatKey(p.category) + '" data-search="' + djNorm(p.name + ' ' + (p.category || '') + ' ' + p.shop_name).replace(/"/g, '') + '">' +
      '<div class="img"><span class="cond" data-kr="' + P.cond.kr + '" data-fr="' + P.cond.fr + '">' + P.cond.kr + '</span><a href="' + href + '"></a><img class="cover" src="' + P.img + '" alt=""></div>' +
      '<div class="body"><h3><a class="cardtitle" href="' + href + '">' + p.name + '</a></h3>' +
      '<div class="price">' + djFmt(p.price_g) + ' G <span class="usd">≈ ' + P.usd + '</span></div>' +
      '<div class="seller">' + p.shop_name + ' — ' + p.city + ' <span class="badge" data-kr="✓ Verifye" data-fr="✓ Vérifié">✓ Verifye</span></div>' +
      '<div class="stars">' + stars + '</div>' +
      '<div class="stock" data-kr="' + p.stock + ' an stock" data-fr="' + p.stock + ' en stock">' + p.stock + ' an stock</div>' +
      '<div class="ship" data-kr="Livrezon lakay ou: ' + djFmt(P.fee) + ' G" data-fr="Livraison à domicile : ' + djFmt(P.fee) + ' G">Livrezon lakay ou: ' + djFmt(P.fee) + ' G</div>' +
      '<a class="detail" href="' + href + '" data-kr="Wè detay →" data-fr="Voir le détail →">Wè detay →</a></div></div>';
  }).join('');
  sec.style.display = '';
  if (typeof applyFilters === 'function') applyFilters();
}
// ---------- Enskripsyon reyèl (API): kòd SMS, apre kont la kreye ----------
var DJ_PENDING_SIGNUP = null;
function djSignupErr(pre, msg){
  var err = document.getElementById(pre + 'err');
  if (err) { err.style.display = 'block'; err.textContent = msg; }
}
function djCourierZoneKey(){
  var sel = document.getElementById('f-c-zone');
  if (!sel) return null;
  var t = djNorm(sel.options[sel.selectedIndex].text).trim();
  if (t.indexOf('kanperen') === 0) return 'kanperen-chantal';
  if (t.indexOf('okay') === 0 || t.indexOf('tobek') === 0) return 'okay-torbek';
  return null;
}
function djSignupStart(kind, info){
  var pre = (kind === 'seller') ? 'f-s-' : 'f-c-';
  var L = window.DJ_LANG;
  var box = document.getElementById(pre + 'codebox');
  if (kind === 'seller') {
    var shop = document.getElementById('f-s-shop');
    if (!shop || !shop.value.trim()) {
      if (shop) shop.classList.add('bad');
      djSignupErr(pre, L === 'fr' ? "Veuillez écrire le nom de votre boutique." : "Tanpri ekri non boutik ou a.");
      return;
    }
  }
  if (kind === 'courier' && !djCourierZoneKey()) {
    var list = djGet('djakout-signups', []);
    list.push({ kind: kind, name: info.name, phone: info.phone, address: info.address, waitlist: true, when: Date.now() });
    djSet('djakout-signups', list);
    if (box) box.innerHTML = '<p class="dj-note" style="margin-top:12px">' + ((L === 'fr')
      ? "Votre zone n'est pas encore desservie — votre inscription est sur la liste d'attente. Djakout Mache vous contactera dès l'ouverture de votre zone."
      : "Zòn ou a poko nan sèvis la — enskripsyon w sou lis datant la. Djakout Mache ap kontakte w depi zòn ou a louvri.") + '</p>';
    return;
  }
  DJ_PENDING_SIGNUP = { kind: kind, info: info };
  if (box) box.innerHTML = '<p class="dj-note" style="margin-top:12px">' + ((L === 'fr') ? "Envoi du code par SMS…" : "Nap voye kòd la pa SMS…") + '</p>';
  djApi('/api/auth/request-code', { method: 'POST', timeout: 45000, body: { phone: info.phone, name: info.name } })
    .then(function(r){
      if (!box) return;
      box.innerHTML = '<div style="margin-top:14px"><label style="font-weight:700;font-size:14px">' +
        ((L === 'fr') ? "Code reçu par SMS :" : "Kòd ou resevwa pa SMS la:") + '</label>' +
        '<input class="dj-phone" id="' + pre + 'code" inputmode="numeric" placeholder="Eg: 123456" style="margin-top:6px">' +
        (r.devCode ? '<p class="dj-note">' + ((L === 'fr') ? "Version test — votre code : " : "Vèsyon tès — kòd ou a: ") + '<strong>' + r.devCode + '</strong></p>' : '') +
        '<button class="submit ' + (kind === 'seller' ? 'red' : 'blue') + '" style="margin-top:10px" onclick="djSignupConfirm()">' +
        ((L === 'fr') ? "Confirmer et créer mon compte" : "Konfime epi kreye kont mwen") + '</button></div>';
    })
    .catch(function(e){
      if (box) box.innerHTML = '';
      djSignupErr(pre, (L === 'fr') ? ("La connexion a échoué (" + e.message + "). Vérifiez votre connexion et réessayez.") : ("Koneksyon an echwe (" + e.message + "). Verifye koneksyon w epi reeseye."));
    });
}
function djSignupConfirm(){
  if (!DJ_PENDING_SIGNUP) return;
  var kind = DJ_PENDING_SIGNUP.kind, info = DJ_PENDING_SIGNUP.info;
  var pre = (kind === 'seller') ? 'f-s-' : 'f-c-';
  var L = window.DJ_LANG;
  var codeEl = document.getElementById(pre + 'code');
  var code = codeEl ? codeEl.value.trim() : '';
  if (!code) { djSignupErr(pre, L === 'fr' ? "Entrez le code reçu par SMS." : "Antre kòd ou resevwa pa SMS la."); return; }
  djApi('/api/auth/verify', { method: 'POST', timeout: 45000, body: { phone: info.phone, code: code } })
    .then(function(v){
      djSet('djakout-token', v.token);
      var fd = new FormData();
      function file(id, field){ var e = document.getElementById(id); if (e && e.files && e.files[0]) fd.append(field, e.files[0]); }
      function val(id){ var e = document.getElementById(id); return e ? e.value.trim() : ''; }
      if (kind === 'seller') {
        fd.append('shopName', val('f-s-shop'));
        fd.append('city', val('f-s-city'));
        fd.append('shopAddress', val('f-s-address'));
        if (val('f-s-email')) fd.append('email', val('f-s-email'));
        file('f-s-idphoto', 'idPhoto'); file('f-s-shopphoto', 'shopPhoto');
        return djApi('/api/sellers/signup', { method: 'POST', timeout: 60000, form: fd });
      }
      var veh = document.getElementById('f-c-veh');
      fd.append('vehicleType', veh ? veh.options[veh.selectedIndex].text.toLowerCase() : 'moto');
      fd.append('plate', val('f-c-plate'));
      fd.append('zone', djCourierZoneKey());
      if (val('f-c-email')) fd.append('email', val('f-c-email'));
      file('f-c-idphoto', 'idPhoto'); file('f-c-vehphoto', 'vehiclePhoto');
      return djApi('/api/couriers/signup', { method: 'POST', timeout: 60000, form: fd });
    })
    .then(function(r){
      var list = djGet('djakout-signups', []);
      list.push({ kind: kind, name: info.name, phone: info.phone, address: info.address, when: Date.now() });
      djSet('djakout-signups', list);
      DJ_PENDING_SIGNUP = null;
      djSignupDone(kind, info.name, r.welcome);
    })
    .catch(function(e){
      djSignupErr(pre, e.message || (L === 'fr' ? "Une erreur est survenue. Réessayez." : "Gen yon erè. Reeseye."));
    });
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
  // Katalòg reyèl la: si backend la gen pwodwi vandè verifye, yo parèt nan seksyon pa yo
  if (document.getElementById('dj-live-grid')) {
    djLoadZones().then(function(){ return djApi('/api/products', { timeout: 25000 }); })
      .then(function(ps){ if (ps && ps.length) djRenderLive(ps); })
      .catch(function(){});
  }
  // Paj pwodwi dinamik pou pwodwi API yo (produit.html?id=...)
  var djId = params.get('id');
  if (djId && document.getElementById('p-name')) {
    djLoadZones().then(function(){ return djApi('/api/products/' + encodeURIComponent(djId), { timeout: 30000 }); })
      .then(function(p){
        DJ_P = djMapApiProduct(p); DJ_SLUG_OVERRIDE = 'api-' + p.id; DJ_MODE = 'home'; DJ_QTY = 1;
        renderProduct();
      })
      .catch(function(){});
  }
})();
