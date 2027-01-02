// Djakout — lang: Kreyòl pa defo, English ak Français disponib
function setLang(l){
  document.querySelectorAll('[data-kr]').forEach(function(el){
    var v = el.getAttribute('data-' + l);
    if (v === null) v = el.getAttribute('data-kr');
    if (v === null) return;
    if (el.tagName === 'META') el.setAttribute('content', v);
    else if (el.tagName === 'TITLE') el.textContent = v;
    else el.innerHTML = v;
  });
  document.querySelectorAll('[data-kr-ph]').forEach(function(el){
    var v = el.getAttribute('data-' + l + '-ph');
    if (v === null) v = el.getAttribute('data-kr-ph');
    if (v !== null) el.placeholder = v;
  });
  var bk = document.getElementById('btn-kr'), be = document.getElementById('btn-en'), bf = document.getElementById('btn-fr');
  if(bk) bk.classList.toggle('active', l==='kr');
  if(be) be.classList.toggle('active', l==='en');
  if(bf) bf.classList.toggle('active', l==='fr');
  document.documentElement.lang = (l==='en') ? 'en' : (l==='fr') ? 'fr' : 'ht';
  window.DJ_LANG = l;
  if (typeof renderProduct === 'function') renderProduct();
  if (typeof refreshCartUI === 'function') refreshCartUI();
  try { localStorage.setItem('djakout-lang', l); } catch(e) {}
}
(function(){
  var p = new URLSearchParams(location.search);
  var l = p.get('lang');
  if(l !== 'en' && l !== 'kr' && l !== 'fr'){
    try { l = localStorage.getItem('djakout-lang'); } catch(e) { l = null; }
  }
  if(l === 'en' || l === 'fr') setLang(l);
})();
function djL3(kr, en, fr){ var L = window.DJ_LANG; return (L === 'en') ? en : ((L === 'fr') ? fr : kr); }


// ---------- Katalòg pwodwi yo + paj pwodwi dinamik ----------
window.DJ_LANG = window.DJ_LANG || 'kr';
function djFmt(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
function djUSD(n){ return '$' + Number(n || 0).toFixed(2); }
var DJ_P = null, DJ_MODE = 'home', DJ_QTY = 1, DJ_SLUG_OVERRIDE = null;
function djSlug(){
  if (DJ_SLUG_OVERRIDE && PRODUCTS[DJ_SLUG_OVERRIDE]) return DJ_SLUG_OVERRIDE;
  var b = document.body && document.body.getAttribute('data-slug');
  if (b && PRODUCTS[b]) return b;
  var p = new URLSearchParams(location.search).get('p');
  return (p && PRODUCTS[p]) ? p : 'manba';
}
function djT(o){ return o[window.DJ_LANG] || o.kr; }
function renderProduct(){
  var nameEl = document.getElementById('p-name');
  if (!nameEl) return;
  if (!DJ_P) { DJ_P = PRODUCTS[djSlug()]; DJ_QTY = 1; }
  var P = DJ_P, L = window.DJ_LANG;
  document.title = djT(P.card) + ' — Djakout Mache';
  var ogT = document.querySelector('meta[property="og:title"]'); if (ogT) ogT.setAttribute('content', djT(P.card) + ' — Djakout Mache');
  var ogI = document.querySelector('meta[property="og:image"]'); if (ogI) ogI.setAttribute('content', P.img.indexOf('http') === 0 ? P.img : 'https://djakoutmache.com/' + P.img);
  document.getElementById('p-crumb').innerHTML = djL3('Akèy', 'Home', 'Accueil') + ' › ' + djT(P.cat) + ' › <b>' + djT(P.card) + '</b>';
  var img = document.getElementById('p-img'); img.src = P.img; img.alt = djT(P.card);
  nameEl.textContent = djT(P.name);
  document.getElementById('p-price').textContent = djUSD(P.price);
  var ship = P.ship || 0;
  var shipFeeEl = document.getElementById('opt-ship-fee'); if (shipFeeEl) shipFeeEl.textContent = ship ? djUSD(ship) : djL3('GRATIS', 'FREE', 'GRATUIT');
  var prodTotal = P.price * DJ_QTY, grand = prodTotal + ship;
  document.getElementById('qty-val').textContent = DJ_QTY;
  document.getElementById('row-prod').textContent = djUSD(prodTotal);
  var rowFee = document.getElementById('row-deliv-fee'); if (rowFee) rowFee.textContent = ship ? djUSD(ship) : djL3('GRATIS', 'FREE', 'GRATUIT');
  document.getElementById('row-total').textContent = djUSD(grand);
  document.getElementById('buy-btn').textContent = djL3('Achte kounya — ', 'Buy now — ', 'Acheter — ') + djUSD(grand);
  document.getElementById('p-escrow').innerHTML = djL3(
    "<strong>Kijan acha w pwoteje:</strong> ou peye ak kat, an sekirite atravè Stripe. Vandè a voye pwodwi a nan 1 a 7 jou ouvrab. Si pwodwi a pa koresponn ak deskripsyon an, oswa w pa satisfè, ou gen 30 jou pou w retounen l epi w resevwa lajan w.",
    "<strong>How your purchase is protected:</strong> you pay by card, securely through Stripe. The seller ships within 1 to 7 business days. If the product does not match its description, or you are not satisfied, you have 30 days to return it and get your money back.",
    "<strong>Comment votre achat est protégé :</strong> vous payez par carte, en toute sécurité via Stripe. Le vendeur expédie le produit sous 1 à 7 jours ouvrables. Si le produit ne correspond pas à sa description, ou si vous n'êtes pas satisfait, vous avez 30 jours pour le retourner et être remboursé.");
  document.getElementById('p-desc').textContent = djT(P.desc);
  var specs = P.specs.map(function(sp){ return '<li>' + djT(sp) + '</li>'; }).join('');
  specs += '<li>' + djL3('Retou: ou gen 30 jou apre livrezon an pou w retounen pwodwi a si w pa satisfè', 'Returns: you have 30 days after delivery to return the product if you are not satisfied', 'Retours : vous avez 30 jours après la livraison pour retourner le produit si vous n\u2019êtes pas satisfait') + '</li>';
  document.getElementById('p-specs').innerHTML = specs;
}
function selectMode(m){ DJ_MODE = 'home'; }
function chQty(d){
  if (!DJ_P) return;
  DJ_QTY = Math.min(DJ_P.stock, Math.max(1, DJ_QTY + d));
  renderProduct();
}
if (document.getElementById('p-name')) renderProduct();


// ---------- Entèaktif: panye, kòmand, kont, rechèch, enskripsyon ----------
var DJ_S = {
  kr: { cart:'Panye mwen', empty:'Panye w vid kounya a.', emptySub:'Ajoute pwodwi nan paj pwodwi a, epi w ap jwenn yo isit la.',
        total:'TOTAL', orderBtn:'Voye kòmand la', contBtn:'Kontinye achte', ship:'Livrezon',
        nameLab:'Non konplè w:', nameBad:'Tanpri antre non konplè w.',
        phoneLab:'Nimewo telefòn ou:', phoneBad:'Tanpri antre yon nimewo telefòn ki valab.',
        addrLab:'Adrès livrezon ou (ri, vil, eta/provens, kòd postal):', addrPh:'Egzanp: 123 Main St, Philadelphia, PA 19126', addrBad:'Tanpri ekri adrès livrezon konplè a — vandè a bezwen l pou l voye pake a.', addrNote:'Vandè a voye kòmand ou a nan 1–7 jou ouvrab. W ap resevwa detay swivi a pa imèl.',
        exTitle:'Pwodwi egzanp', exText:'Sa yo se egzanp pwodwi pou montre kijan Djakout Mache ap fonksyone. Boutik vandè ayisyen yo ap ouvri byento — ekri nou nan kontak@djakoutmache.com epi n ap avize w depi w ka kòmande.',
        okRealTitle:'Kòmand ou yo anrejistre!', okRealText:'Mèsi! Men kòmand ou yo. Ekip Djakout ap kontakte w pou peman an ak kat (Stripe) epi pou konfime livrezon an.',
        payBtn:'Peye kounya', payManualNote:'Ekip la ap kontakte w pou finalize peman an.', payFailNote:'Peman an poko ka lanse sou entènèt — ekip la ap kontakte w pou finalize l.',
        exNote:'Pwodwi egzanp yo rete nan panye w — yo poko ka kòmande.',
        loginTitle:'Konekte pou w finalize kòmand la', loginText:'Kòmand ou yo anrejistre sou kont ou. Konekte ak imèl ou ak modpas ou — oswa kreye kont ou si se premye fwa w.',
        emailLab:'Imèl ou:', emailBad:'Tanpri antre yon imèl ki valab.', passLab:'Modpas ou:', passBad:'Modpas la dwe gen 8 karaktè pou pi piti.',
        loginBtn:'Konekte epi voye kòmand la', createBtn:'Kreye kont mwen epi voye kòmand la', noAcct:'Premye fwa w? Kreye yon kont', haveAcct:'Ou gen kont deja? Konekte', waitNote:'Premye koneksyon an ka pran yon ti moman si sèvis la ap dòmi — mèsi pou pasyans ou.',
        myOrders:'Wè kòmand mwen yo', partFail:'Kèk kòmand pa t pase: ',
        acctTitle:'Kont mwen', acctText:'Konekte ak imèl ou ak modpas ou pou w swiv kòmand ou yo. Ou vle vann pwodwi ayisyen? Louvri boutik ou gratis — ou kenbe 90% sou chak vant, epi w konekte Stripe ou pou w pibliye.',
        acctSeller:'M vle vann sou Djakout', acctMail:'Ekri nou: kontak@djakoutmache.com', close:'Fèmen',
        buyTitle:'Rezime kòmand ou a', qty:'Kantite', pay:'Peman', card:'Kat kredi/debi (Stripe)',
        confirm:'Konfime kòmand la', added:'Ajoute nan panye a ✓' },
  en: { cart:'My cart', empty:'Your cart is empty.', emptySub:'Add products from their pages and you will find them here.',
        total:'TOTAL', orderBtn:'Place order', contBtn:'Continue shopping', ship:'Shipping',
        nameLab:'Your full name:', nameBad:'Please enter your full name.',
        phoneLab:'Your phone number:', phoneBad:'Please enter a valid phone number.',
        addrLab:'Your shipping address (street, city, state/province, ZIP/postal code):', addrPh:'Example: 123 Main St, Philadelphia, PA 19126', addrBad:'Please write your full shipping address — the seller needs it to send your package.', addrNote:'The seller ships your order within 1–7 business days. You will receive tracking details by email.',
        exTitle:'Example products', exText:'These are example products showing how Djakout Mache will work. Haitian seller shops are opening soon — email us at kontak@djakoutmache.com and we will let you know as soon as you can order.',
        okRealTitle:'Your orders are in!', okRealText:'Thank you! Here are your orders. The Djakout team will contact you for card payment (Stripe) and to confirm shipping.',
        payBtn:'Pay now', payManualNote:'The team will contact you to complete payment.', payFailNote:'Payment cannot be launched online yet — the team will contact you to complete it.',
        exNote:'Example products stay in your cart — they cannot be ordered yet.',
        loginTitle:'Sign in to complete your order', loginText:'Your orders are saved to your account. Sign in with your email and password — or create your account if this is your first time.',
        emailLab:'Your email:', emailBad:'Please enter a valid email address.', passLab:'Your password:', passBad:'Your password must be at least 8 characters.',
        loginBtn:'Sign in and place the order', createBtn:'Create my account and place the order', noAcct:'First time? Create an account', haveAcct:'Already have an account? Sign in', waitNote:'The first connection can take a moment if the service is asleep — thank you for your patience.',
        myOrders:'See my orders', partFail:'Some orders did not go through: ',
        acctTitle:'My account', acctText:'Sign in with your email and password to track your orders. Want to sell Haitian products? Open your shop for free — you keep 90% of every sale, and you connect Stripe to publish.',
        acctSeller:'I want to sell on Djakout', acctMail:'Email us: kontak@djakoutmache.com', close:'Close',
        buyTitle:'Your order summary', qty:'Quantity', pay:'Payment', card:'Credit/debit card (Stripe)',
        confirm:'Confirm the order', added:'Added to cart ✓' },
  fr: { cart:'Mon panier', empty:'Votre panier est vide pour le moment.', emptySub:'Ajoutez des produits depuis leurs pages et vous les retrouverez ici.',
        total:'TOTAL', orderBtn:'Passer la commande', contBtn:'Continuer mes achats', ship:'Livraison',
        nameLab:'Votre nom complet :', nameBad:'Veuillez entrer votre nom complet.',
        phoneLab:'Votre numéro de téléphone :', phoneBad:'Veuillez entrer un numéro de téléphone valide.',
        addrLab:'Votre adresse de livraison (rue, ville, État/province, code postal) :', addrPh:'Exemple : 123 Main St, Philadelphia, PA 19126', addrBad:'Veuillez écrire votre adresse de livraison complète — le vendeur en a besoin pour envoyer votre colis.', addrNote:'Le vendeur expédie votre commande sous 1 à 7 jours ouvrables. Vous recevrez les détails de suivi par courriel.',
        exTitle:'Produits d\u2019exemple', exText:'Voici des produits d\u2019exemple qui montrent comment Djakout Mache fonctionnera. Les boutiques des vendeurs haïtiens ouvrent bientôt — écrivez-nous à kontak@djakoutmache.com et nous vous préviendrons dès que vous pourrez commander.',
        okRealTitle:'Vos commandes sont enregistrées !', okRealText:'Merci ! Voici vos commandes. L\u2019équipe de Djakout vous contactera pour le paiement par carte (Stripe) et pour confirmer la livraison.',
        payBtn:'Payer maintenant', payManualNote:'L\u2019équipe vous contactera pour finaliser le paiement.', payFailNote:'Le paiement ne peut pas encore être lancé en ligne — l\u2019équipe vous contactera pour le finaliser.',
        exNote:'Les produits d\u2019exemple restent dans votre panier — ils ne peuvent pas encore être commandés.',
        loginTitle:'Connectez-vous pour finaliser votre commande', loginText:'Vos commandes sont enregistrées sur votre compte. Connectez-vous avec votre courriel et votre mot de passe — ou créez votre compte si c\u2019est votre première fois.',
        emailLab:'Votre courriel :', emailBad:'Veuillez entrer un courriel valide.', passLab:'Votre mot de passe :', passBad:'Le mot de passe doit avoir au moins 8 caractères.',
        loginBtn:'Se connecter et passer la commande', createBtn:'Créer mon compte et passer la commande', noAcct:'Première fois ? Créez un compte', haveAcct:'Vous avez déjà un compte ? Connectez-vous', waitNote:'La première connexion peut prendre un moment si le service est en veille — merci de votre patience.',
        myOrders:'Voir mes commandes', partFail:'Certaines commandes ne sont pas passées : ',
        acctTitle:'Mon compte', acctText:'Connectez-vous avec votre courriel et votre mot de passe pour suivre vos commandes. Vous voulez vendre des produits haïtiens ? Ouvrez votre boutique gratuitement — vous gardez 90 % de chaque vente, et vous connectez votre compte Stripe pour publier.',
        acctSeller:'Je veux vendre sur Djakout', acctMail:'Écrivez-nous : kontak@djakoutmache.com', close:'Fermer',
        buyTitle:'Le résumé de votre commande', qty:'Quantité', pay:'Paiement', card:'Carte de crédit/débit (Stripe)',
        confirm:'Confirmer la commande', added:'Ajouté au panier ✓' }
};
function djStr(k){ var L = DJ_S[window.DJ_LANG] || DJ_S.kr; return L[k] || k; }
function djGet(k, d){ try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch(e){ return d; } }
function djSet(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
function getCart(){ return djGet('djakout-cart', []); }
function setCart(c){ djSet('djakout-cart', c); refreshCartUI(); }
function cartQty(){ return getCart().reduce(function(a,i){ return a + i.qty; }, 0); }
function lineTotal(i){ var P = PRODUCTS[i.slug]; if (!P) return 0; return P.price * i.qty + (i.mode === 'home' ? (P.ship || 0) : 0); }
function refreshCartUI(){
  var b = document.getElementById('cart-btn');
  if (b) b.textContent = djL3('Panyen', 'Cart', 'Panier') + ' (' + cartQty() + ')';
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
        h += '<div class="dj-item"><div><div class="nm">' + djL3('Pwodwi a pa disponib', 'Product unavailable', 'Produit indisponible') + '</div></div>' +
          '<button class="rm" onclick="cartRemove(' + idx + ')" aria-label="×">✕</button></div>';
        return;
      }
      h += '<div class="dj-item"><img src="' + P.img + '" alt="">' +
        '<div><div class="nm">' + (P.card[window.DJ_LANG] || P.card.kr) + '</div>' +
        '<div class="md">' + djStr('ship') + ' · ' + djStr('qty') + ' ' + i.qty + '</div></div>' +
        '<div class="pr">' + djUSD(lt) + '</div>' +
        '<button class="rm" onclick="cartRemove(' + idx + ')" aria-label="×">✕</button></div>';
    });
    h += '<div class="dj-total"><span>' + djStr('total') + '</span><span>' + djUSD(tot) + '</span></div>' +
      '<label style="font-weight:700;font-size:14px">' + djStr('nameLab') + '</label>' +
      '<input class="dj-phone" id="dj-name" autocomplete="name">' +
      '<label style="font-weight:700;font-size:14px">' + djStr('phoneLab') + '</label>' +
      '<input class="dj-phone" id="dj-phone" inputmode="tel" placeholder="Eg: 215 555 0123">' +
      '<label style="font-weight:700;font-size:14px">' + djStr('addrLab') + '</label>' +
      '<input class="dj-phone" id="dj-address" placeholder="' + djStr('addrPh') + '">' +
      '<p class="dj-note">' + djStr('addrNote') + '</p>' +
      '<p class="form-err" id="dj-err"></p>' +
      '<button class="dj-act" onclick="confirmOrder(\'cart\')">' + djStr('orderBtn') + ' — ' + djUSD(tot) + '</button>' +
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
  var nm = document.getElementById('dj-name');
  if (nm && !nm.value.trim()) { if (err) { err.textContent = djStr('nameBad'); err.style.display = 'block'; } nm.classList.add('bad'); return; }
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
  // Pwodwi egzanp yo poko ka kòmande: nou montre yon avi onèt olye yon fo kòmand.
  openOverlay(djHead(djStr('exTitle')) + '<div class="dj-ok"><div class="big">🧺</div>' +
    '<p style="font-size:15.5px;margin:8px 0">' + djStr('exText') + '</p>' +
    '<button class="dj-sec" onclick="closeOverlay()">' + djStr('close') + '</button></div>');
}
// ---------- Checkout reyèl: koneksyon achtè a (imèl + modpas, modèl Jexali) ----------
var DJ_PENDING = null;
var DJ_CO_MODE = 'login';
function djCheckoutLogin(){
  DJ_CO_MODE = 'login';
  var h = djHead(djStr('loginTitle')) +
    '<p style="font-size:15.5px;line-height:1.55">' + djStr('loginText') + '</p>' +
    '<div id="dj-co-namewrap" style="display:none"><label style="font-weight:700;font-size:14px">' + djStr('nameLab') + '</label>' +
    '<input class="dj-phone" id="dj-co-name" autocomplete="name"></div>' +
    '<label style="font-weight:700;font-size:14px">' + djStr('emailLab') + '</label>' +
    '<input class="dj-phone" id="dj-co-email" inputmode="email" autocomplete="email" placeholder="Eg: ou@egzanp.com">' +
    '<label style="font-weight:700;font-size:14px">' + djStr('passLab') + '</label>' +
    '<input class="dj-phone" id="dj-co-pass" type="password" autocomplete="current-password">' +
    '<p class="dj-note">' + djStr('waitNote') + '</p>' +
    '<p class="form-err" id="dj-co-err"></p>' +
    '<button class="dj-act" id="dj-co-go" onclick="djCheckoutAuth()">' + djStr('loginBtn') + '</button>' +
    '<button class="dj-sec" id="dj-co-toggle" onclick="djCheckoutToggle()">' + djStr('noAcct') + '</button>' +
    '<button class="dj-sec" onclick="closeOverlay()">' + djStr('close') + '</button>';
  openOverlay(h);
}
function djCoErr(msg){
  var e = document.getElementById('dj-co-err');
  if (e) { e.textContent = msg || ''; e.style.display = msg ? 'block' : 'none'; }
}
function djCheckoutToggle(){
  DJ_CO_MODE = (DJ_CO_MODE === 'login') ? 'register' : 'login';
  var nw = document.getElementById('dj-co-namewrap');
  if (nw) nw.style.display = DJ_CO_MODE === 'register' ? '' : 'none';
  var go = document.getElementById('dj-co-go');
  if (go) go.textContent = DJ_CO_MODE === 'register' ? djStr('createBtn') : djStr('loginBtn');
  var tg = document.getElementById('dj-co-toggle');
  if (tg) tg.textContent = DJ_CO_MODE === 'register' ? djStr('haveAcct') : djStr('noAcct');
  var pw = document.getElementById('dj-co-pass');
  if (pw) pw.setAttribute('autocomplete', DJ_CO_MODE === 'register' ? 'new-password' : 'current-password');
  djCoErr('');
}
function djCheckoutAuth(){
  var emEl = document.getElementById('dj-co-email'), pwEl = document.getElementById('dj-co-pass'), nmEl = document.getElementById('dj-co-name');
  var email = emEl ? emEl.value.trim() : '', pass = pwEl ? pwEl.value : '', name = nmEl ? nmEl.value.trim() : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { djCoErr(djStr('emailBad')); return; }
  if (!pass || pass.length < 8) { djCoErr(djStr('passBad')); return; }
  if (DJ_CO_MODE === 'register' && !name) { djCoErr(djStr('nameBad')); return; }
  djCoErr('');
  var btn = document.getElementById('dj-co-go');
  if (btn) btn.disabled = true;
  var body = DJ_CO_MODE === 'register'
    ? { name: name, email: email, password: pass, phone: DJ_PENDING ? DJ_PENDING.phone : '' }
    : { email: email, password: pass };
  djApi(DJ_CO_MODE === 'register' ? '/api/auth/register' : '/api/auth/login', { method: 'POST', timeout: 60000, body: body })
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
    djL3('N ap voye kòmand ou yo…', 'Sending your orders…', 'Envoi de vos commandes…') + '</p>');
  var groups = djOrderGroups(P0.apiItems);
  var created = [], failed = [], doneKeys = {};
  var chain = Promise.resolve();
  groups.forEach(function(g){
    chain = chain.then(function(){
      var body = { items: g.items.map(function(x){ return { productId: x.productId, qty: x.qty }; }), mode: g.mode, lang: window.DJ_LANG || 'kr' };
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
        '<div class="dj-total"><span>' + djStr('total') + '</span><span>' + djUSD(o.total) + '</span></div>' +
        (o.redirectUrl
          ? '<a class="dj-act" style="display:block;text-align:center;text-decoration:none;margin:10px 0" href="' + o.redirectUrl + '" target="_blank" rel="noopener">' + djStr('payBtn') + ' — ' + djUSD(o.total) + '</a>'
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
var DJ_PAY = 'card';
function selectPay(p){
  DJ_PAY = 'card';
  var m = document.getElementById('pay-card');
  if (m) m.classList.add('sel');
}
function buyNow(){
  if (!DJ_P) return;
  var P = DJ_P, tot = lineTotal({ slug: djSlug(), qty: DJ_QTY, mode: DJ_MODE });
  var h = djHead(djStr('buyTitle')) +
    '<div class="dj-item"><img src="' + P.img + '" alt=""><div><div class="nm">' + (P.name[window.DJ_LANG] || P.name.kr) + '</div>' +
    '<div class="md">' + djStr('ship') + ' · ' + djStr('qty') + ' ' + DJ_QTY + ' · ' + djStr('pay') + ': ' + djStr('card') + '</div></div>' +
    '<div class="pr">' + djUSD(tot) + '</div></div>' +
    '<label style="font-weight:700;font-size:14px">' + djStr('phoneLab') + '</label>' +
    '<input class="dj-phone" id="dj-phone" inputmode="tel" placeholder="Eg: 215 555 0123">' +
    '<label style="font-weight:700;font-size:14px">' + djStr('addrLab') + '</label>' +
    '<input class="dj-phone" id="dj-address" placeholder="' + djStr('addrPh') + '">' +
    '<p class="dj-note">' + djStr('addrNote') + '</p>' +
    '<p class="form-err" id="dj-err"></p>' +
    '<button class="dj-act" onclick="confirmOrder(\'buy\')">' + djStr('confirm') + ' — ' + djUSD(tot) + '</button>';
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
  if (L === 'fr') return "Bienvenue sur Djakout Mache, " + first + " ! 🎉<br>Votre compte vendeur est créé — vous faites partie des premières entreprises haïtiennes sur la place de marché conçue pour les produits haïtiens, pour la diaspora aux États-Unis et au Canada.<br>Prochaine étape pour publier vos produits : connectez votre compte Stripe (gratuitement) — c\u2019est ainsi que vous serez payé. Vos avantages : vous gardez 90 % de chaque vente · commission de 10 % sur le prix du produit seulement · zéro frais de mise en vente · zéro frais mensuels.<br>Une question ? kontak@djakoutmache.com<br>— L\u2019équipe Djakout Mache";
  return (L === 'en')
    ? "Welcome to Djakout Mache, " + first + " ! 🎉<br>Your seller account is created — you are among the first Haitian businesses on the marketplace made for Haitian products, for the diaspora in the United States and Canada.<br>Next step to publish your products: connect your Stripe account (free) — that is how you get paid. Your advantages: you keep 90% of every sale · 10% commission on the product price only · zero listing fees · zero monthly fees.<br>A question? kontak@djakoutmache.com<br>— The Djakout Mache team"
    : "Byenveni nan Djakout Mache, " + first + "! 🎉<br>Kont vandè ou a kreye — ou fè pati premye biznis ayisyen sou mache ki fèt pou pwodwi ayisyen, pou dyaspora a Ozetazini ak Kanada.<br>Pwochen etap pou w pibliye pwodwi w yo: konekte kont Stripe ou (gratis) — se konsa w ap resevwa lajan w. Avantaj ou yo: ou kenbe 90% sou chak vant · komisyon 10% sou pri pwodwi a sèlman · zewo frè pou liste · zewo frè chak mwa.<br>Kesyon? kontak@djakoutmache.com<br>— Ekip Djakout Mache";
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
  if (phone && !validPhone(phone)) bad.push(pre + 'phone');
  if (!extra) bad.push((kind === 'seller') ? 'f-s-sells' : 'f-c-plate');
  if (kind === 'seller' && !address) bad.push('f-s-address');
  var pass = '';
  if (kind === 'seller') {
    var em = val('f-s-email');
    if (!em || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) bad.push('f-s-email');
    pass = val('f-s-pass');
    if (!pass || pass.length < 8) bad.push('f-s-pass');
  }
  if (!hasFile(f1)) bad.push(f1);
  if (!hasFile(f2)) bad.push(f2);
  [pre + 'name', pre + 'phone', 'f-s-sells', 'f-c-plate', 'f-s-address', 'f-s-email', 'f-s-pass', f1, f2].forEach(function(id){ var e = document.getElementById(id); if (e) e.classList.remove('bad'); });
  bad.forEach(function(id){ var e = document.getElementById(id); if (e) e.classList.add('bad'); });
  var err = document.getElementById(pre + 'err');
  var L = window.DJ_LANG;
  if (bad.length || !(agree && agree.checked)) {
    if (err) { err.style.display = 'block'; err.textContent = djL3(
        "Tanpri ranpli chan ki antoure an wouj yo epi mete de foto yo mande yo",
        "Please fill in the fields outlined in red and attach the two requested photos",
        "Veuillez remplir les champs entourés en rouge et joindre les deux photos demandées")
      + ((agree && agree.checked) ? "." : djL3(" epi koche kaz akò pou verifikasyon sou entènèt la.", " and check the agreement box for online verification.", " et cochez la case d'accord pour la vérification en ligne.")); }
    return;
  }
  djSignupStart(kind, { name: name, phone: phone, address: address, email: val('f-s-email'), password: pass });
}
function djSignupDone(kind, name, welcome){
  var pre = (kind === 'seller') ? 'f-s-' : 'f-c-';
  var L = window.DJ_LANG;
  var wKr = djWelcome(kind, name, 'kr');
  var wEn = djWelcome(kind, name, 'en');
  var wFr = djWelcome(kind, name, 'fr');
  var box = document.getElementById(pre + 'form');
  box.innerHTML = '<div class="success-box"><div class="big">🎉</div>' +
    '<div style="text-align:left;font-size:15.5px;line-height:1.6;max-width:520px;margin:0 auto">' + wKr + '</div>' +
    '<hr style="border:none;border-top:1.5px solid var(--line);margin:18px auto;max-width:520px">' +
    '<div style="text-align:left;font-size:15.5px;line-height:1.6;max-width:520px;margin:0 auto">' + wEn + '</div>' +
    '<hr style="border:none;border-top:1.5px solid var(--line);margin:18px auto;max-width:520px">' +
    '<div style="text-align:left;font-size:15.5px;line-height:1.6;max-width:520px;margin:0 auto">' + wFr + '</div>' +
    '<a class="dj-sec" style="display:inline-block;text-decoration:none;margin-top:16px" href="index.html">' + djL3('← Retounen nan mache a', '← Back to the market', '← Retour au marché') + '</a></div>';
}
// ---------- Koneksyon ak backend la (API Djakout Mache) ----------
var DJ_API = 'https://djakout-backend.onrender.com';
var DJ_ZONES = null;
var DJ_ZONE_FEE = { 'okay-torbek': 200, 'kanperen-chantal': 350 };
var DJ_ZONE_TIME = {
  'okay-torbek': { kr: '1–7 jou ouvrab', en: '1–7 business days', fr: '1 à 7 jours ouvrables' },
  'kanperen-chantal': { kr: '1–7 jou ouvrab', en: '1–7 business days', fr: '1 à 7 jours ouvrables' }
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
  if (/manba/.test(t)) return 'manba';
  if (/kafe|coffee/.test(t)) return 'kafe';
  if (/pikliz|sos|sauce/.test(t)) return 'sos';
  if (/kasav|farin|flour/.test(t)) return 'kasav';
  if (/chokola|chocolate|cacao|kakao/.test(t)) return 'chokola';
  if (/atizana|art|craft/.test(t)) return 'atizana';
  return 'manje';
}
function djMapApiProduct(p){
  var key = 'api-' + p.id;
  var tm = { kr: '1–7 jou ouvrab', en: '1–7 business days', fr: '1 à 7 jours ouvrables' };
  var prod = {
    apiId: p.id, sellerId: p.seller_id, zone: p.zone,
    img: p.photo_url ? (DJ_API + p.photo_url) : 'assets/djakout-badge-v2.png',
    price: (p.price_cents != null ? p.price_cents / 100 : p.price_g),
    ship: (p.shipping_cents || 0) / 100,
    stock: p.stock,
    name: { kr: p.name, en: p.name, fr: p.name },
    card: { kr: p.name, en: p.name, fr: p.name },
    cat: (function(){
      var M = {
        manba: { kr: 'Manba', en: 'Manba', fr: 'Manba' },
        kafe: { kr: 'Kafe', en: 'Coffee', fr: 'Café' },
        sos: { kr: 'Sòs & Pikliz', en: 'Sauces & Pikliz', fr: 'Sauces et pikliz' },
        kasav: { kr: 'Kasav & Farin', en: 'Kasav & Flours', fr: 'Kasav et farines' },
        chokola: { kr: 'Chokola', en: 'Chocolate', fr: 'Chocolat' },
        atizana: { kr: 'Atizana', en: 'Art & Crafts', fr: 'Artisanat' },
        manje: { kr: 'Manje & Epis', en: 'Food & Spices', fr: 'Alimentation et épices' }
      };
      return M[djCatKey(p.category)] || M.manje;
    })(),
    cond: p.condition === 'okazyon' ? { kr: 'OKAZYON', en: 'USED', fr: 'OCCASION' } : { kr: 'NÈF', en: 'NEW', fr: 'NEUF' },
    seller: p.shop_name,
    time: tm,
    desc: { kr: p.description || p.name, en: p.description || p.name, fr: p.description || p.name },
    specs: []
  };
  PRODUCTS[key] = prod;
  return prod;
}
function djRenderLive(products){
  var sec = document.getElementById('dj-live-sec'), grid = document.getElementById('dj-live-grid');
  if (!sec || !grid) return;
  if (!products || !products.length) { sec.style.display = 'none'; return; }
  var em = document.getElementById('dj-live-empty'); if (em) em.style.display = 'none';
  grid.innerHTML = products.map(function(p){
    var P = djMapApiProduct(p), L = window.DJ_LANG;
    var href = 'produit.html?id=' + p.id;
    var stars = p.seller_rating
      ? '★ ' + p.seller_rating + ' <span class="n">(' + (p.seller_rating_count || 0) + ')</span>'
      : '★ <span class="n" data-kr="Nouvo vandè" data-en="New seller" data-fr="Nouveau vendeur">Nouvo vandè</span>';
    return '<div class="card" data-cat="' + djCatKey(p.category) + '" data-search="' + djNorm(p.name + ' ' + (p.category || '') + ' ' + p.shop_name).replace(/"/g, '') + '">' +
      '<div class="img"><span class="cond" data-kr="' + P.cond.kr + '" data-en="' + P.cond.en + '" data-fr="' + (P.cond.fr || P.cond.en) + '">' + P.cond.kr + '</span><a href="' + href + '"></a><img class="cover" src="' + P.img + '" alt=""></div>' +
      '<div class="body"><h3><a class="cardtitle" href="' + href + '">' + p.name + '</a></h3>' +
      '<div class="price">' + djUSD(P.price) + '</div>' +
      '<div class="seller">' + p.shop_name + ' <span class="badge" data-kr="✓ Verifye" data-en="✓ Verified" data-fr="✓ Vérifié">✓ Verifye</span></div>' +
      '<div class="stars">' + stars + '</div>' +
      '<div class="stock" data-kr="' + p.stock + ' an stock" data-en="' + p.stock + ' in stock" data-fr="' + p.stock + ' en stock">' + p.stock + ' an stock</div>' +
      '<div class="ship" data-kr="Voye nan 1–7 jou ouvrab" data-en="Ships in 1–7 business days" data-fr="Expédié sous 1 à 7 jours ouvrables">Voye nan 1–7 jou ouvrab</div>' +
      '<a class="detail" href="' + href + '" data-kr="Wè detay →" data-en="See details →" data-fr="Voir les détails →">Wè detay →</a></div></div>';
  }).join('');
  sec.style.display = '';
  if (typeof applyFilters === 'function') applyFilters();
}
// ---------- Enskripsyon reyèl (API): kont imèl + modpas, apre enskripsyon an ----------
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
      djSignupErr(pre, djL3("Tanpri ekri non boutik ou a.", "Please write the name of your shop.", "Veuillez écrire le nom de votre boutique."));
      return;
    }
  }
  if (kind === 'courier' && !djCourierZoneKey()) {
    var list = djGet('djakout-signups', []);
    list.push({ kind: kind, name: info.name, phone: info.phone, address: info.address, waitlist: true, when: Date.now() });
    djSet('djakout-signups', list);
    if (box) box.innerHTML = '<p class="dj-note" style="margin-top:12px">' + djL3(
      "Zòn ou a poko nan sèvis la — enskripsyon w sou lis datant la. Djakout Mache ap kontakte w depi zòn ou a louvri.",
      "Your area is not served yet — your signup is on the waiting list. Djakout Mache will contact you when your area opens.",
      "Votre secteur n\u2019est pas encore desservi — votre inscription est sur la liste d\u2019attente. Djakout Mache vous contactera dès l\u2019ouverture de votre secteur.") + '</p>';
    return;
  }
  DJ_PENDING_SIGNUP = { kind: kind, info: info };
  if (box) box.innerHTML = '<p class="dj-note" style="margin-top:12px">' + djL3("N ap kreye kont ou a…", "Creating your account…", "Création de votre compte…") + '</p>';
  // Kont la kreye ak imèl + modpas (modèl Jexali) — pa gen kòd SMS.
  djApi('/api/auth/register', { method: 'POST', timeout: 45000, body: { name: info.name, email: info.email, password: info.password, phone: info.phone } })
    .then(function(v){
      djSet('djakout-token', v.token);
      djSignupSubmit();
    })
    .catch(function(e){
      if (box) box.innerHTML = '';
      djSignupErr(pre, e.message);
    });
}
function djSignupSubmit(){
  if (!DJ_PENDING_SIGNUP) return;
  var kind = DJ_PENDING_SIGNUP.kind, info = DJ_PENDING_SIGNUP.info;
  var pre = (kind === 'seller') ? 'f-s-' : 'f-c-';
  var L = window.DJ_LANG;
  Promise.resolve()
    .then(function(){
      var fd = new FormData();
      function file(id, field){ var e = document.getElementById(id); if (e && e.files && e.files[0]) fd.append(field, e.files[0]); }
      function val(id){ var e = document.getElementById(id); return e ? e.value.trim() : ''; }
      if (kind === 'seller') {
        fd.append('shopName', val('f-s-shop'));
        fd.append('city', val('f-s-city'));
        fd.append('shopAddress', val('f-s-address'));
        fd.append('email', val('f-s-email'));
        fd.append('lang', window.DJ_LANG || 'kr');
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
      djSignupErr(pre, e.message || djL3("Gen yon erè. Reeseye.", "An error occurred. Please try again.", "Une erreur est survenue. Veuillez réessayer."));
    });
}

// Enskripsyon vandè SENP (Jan 2, 2027 — modèl Jexali): imèl + modpas +
// peyi (US/CA) sèlman. Apre kont la kreye, vandè a ale dirèkteman nan
// tablodbò a; non boutik + vil ap mete la, Stripe ap konekte la tou.
function djSellerSignup(ev){
  if (ev) ev.preventDefault();
  function val(id){ var e = document.getElementById(id); return e ? e.value.trim() : ''; }
  function mark(id, bad){ var e = document.getElementById(id); if (e) e.classList.toggle('bad', !!bad); }
  var err = document.getElementById('dj-signup-err');
  function fail(msg){ if (err) { err.style.display = 'block'; err.textContent = msg; } }
  if (err) err.style.display = 'none';
  var email = val('f-s-email'), pass = val('f-s-pass'), country = val('f-s-country');
  mark('f-s-email', !email); mark('f-s-pass', !pass); mark('f-s-country', !country);
  if (!email || !pass || !country) {
    fail(djL3('Tanpri ranpli 3 chan yo: imèl, modpas, ak peyi w.',
              'Please fill in the 3 fields: email, password, and your country.',
              'Veuillez remplir les 3 champs : courriel, mot de passe et votre pays.'));
    return false;
  }
  var btn = document.querySelector('#form-seller .submit');
  if (btn) btn.disabled = true;
  djApi('/api/auth/register', { method: 'POST', timeout: 45000, body: { email: email, password: pass } })
    .then(function(v){
      djSet('djakout-token', v.token);
      return djApi('/api/sellers/signup', { method: 'POST', timeout: 45000, body: { country: country, lang: window.DJ_LANG || 'kr' } });
    })
    .then(function(){ window.location.href = 'dashboard.html'; })
    .catch(function(e){
      if (btn) btn.disabled = false;
      fail(e.message || djL3('Gen yon erè. Reeseye.', 'An error occurred. Please try again.', 'Une erreur est survenue. Veuillez réessayer.'));
    });
  return false;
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
