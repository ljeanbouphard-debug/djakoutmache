#!/usr/bin/env python3
# Djakout — sous verite pwodwi yo. Jenere: products.js + paj estatik produit-<slug>.html
# Kouri: python3 build_products.py  (apre w modifye PRODUCTS anba a)
import io, json

def L(kr, fr): return {"kr": kr, "fr": fr}

PRODUCTS = {
  "soulye": dict(img="assets/prod-shoe.jpg", price=4750, usd="$36", stars="4.8", sales=23, stock=5, fee=200, veh="moto", mode="home",
    name=L("Soulye espò gason — nwa ak wouj", "Chaussures de sport homme — noir et rouge"),
    card=L("Soulye espò gason", "Chaussures de sport homme"), cat=L("Soulye", "Chaussures"),
    cond=L("NÈF", "NEUF"), seller="Stil Ak Gou", loc=L("Tobèk", "Torbeck"),
    time=L("menm jou, anvan 3è PM", "jour même, avant 15h"),
    point=L("Boutik Marie, Mache Tobèk", "Boutik Marie, Marché de Torbeck"),
    desc=L("Soulye espò gason, nèf, nan bwat orijinal li. Semèl mou ki pa glise, bon pou kouri ak pou chak jou.",
           "Chaussures de sport homme, neuves, dans leur boîte d'origine. Semelle souple antidérapante, adaptées à la course et au quotidien."),
    specs=[L("Pwenti ki disponib: 40, 41, 42, 43, 44", "Pointures disponibles : 40, 41, 42, 43, 44"),
           L("Koulè: nwa ak wouj", "Couleur : noir et rouge"),
           L("Kondisyon: nèf, pa janm mete", "État : neuf, jamais portées")]),
  "telefon": dict(img="assets/prod-phone.jpg", price=24500, usd="$185", stars="4.9", sales=31, stock=8, fee=200, veh="moto", mode="home",
    name=L("Telefòn Samsung Galaxy A15", "Téléphone Samsung Galaxy A15"),
    card=L("Telefòn Samsung Galaxy A15", "Téléphone Samsung Galaxy A15"), cat=L("Telefòn & Elektwonik", "Téléphones & Électronique"),
    cond=L("NÈF", "NEUF"), seller="TechKay", loc=L("Okay", "Les Cayes"),
    time=L("menm jou, anvan 3è PM", "jour même, avant 15h"),
    point=L("Boutik Solèy, Santvil Okay", "Boutik Solèy, Centre-ville, Les Cayes"),
    desc=L("Telefòn Samsung Galaxy A15, nèf, nan bwat li ak tout akseswa li yo. Vandè a verifye sou entènèt pa Djakout Mache.",
           "Téléphone Samsung Galaxy A15, neuf, dans sa boîte avec tous ses accessoires. Vendeur vérifié en ligne par Djakout Mache."),
    specs=[L("Mak: Samsung Galaxy A15", "Marque : Samsung Galaxy A15"),
           L("Kondisyon: nèf, nan bwat", "État : neuf, dans sa boîte")]),
  "pafen": dict(img="assets/prod-perfume.jpg", price=3200, usd="$24", stars="5.0", sales=12, stock=10, fee=200, veh="moto", mode="pickup",
    name=L("Pafen Nuit d'Or — 100 ml", "Parfum Nuit d'Or — 100 ml"),
    card=L("Pafen Nuit d'Or — 100 ml", "Parfum Nuit d'Or — 100 ml"), cat=L("Bote", "Beauté"),
    cond=L("NÈF", "NEUF"), seller="Bote Lakay", loc=L("Okay", "Les Cayes"),
    time=L("menm jou, anvan 3è PM", "jour même, avant 15h"),
    point=L("Boutik Solèy, Santvil Okay", "Boutik Solèy, Centre-ville, Les Cayes"),
    desc=L("Pafen Nuit d'Or, boutèy 100 ml, nèf epi sele. Sant dous ki rete lontan sou ou.",
           "Parfum Nuit d'Or, flacon de 100 ml, neuf et scellé. Une fragrance douce qui dure longtemps."),
    specs=[L("Volim: 100 ml", "Volume : 100 ml"),
           L("Kondisyon: nèf, sele", "État : neuf, scellé")]),
  "wob": dict(img="assets/prod-dress.jpg", price=2400, usd="$18", stars="4.7", sales=9, stock=3, fee=200, veh="moto", mode="home",
    name=L("Wòb ete fanm", "Robe d'été femme"),
    card=L("Wòb ete fanm", "Robe d'été femme"), cat=L("Rad Fanm", "Vêtements Femme"),
    cond=L("NÈF", "NEUF"), seller="Modèn Boutique", loc=L("Okay", "Les Cayes"),
    time=L("menm jou, anvan 3è PM", "jour même, avant 15h"),
    point=L("Boutik Solèy, Santvil Okay", "Boutik Solèy, Centre-ville, Les Cayes"),
    desc=L("Wòb ete fanm, lejè epi konfòtab, bon pou chalè Sid la. Twal ki respire, koupe modèn.",
           "Robe d'été femme, légère et confortable, adaptée à la chaleur du Sud. Tissu respirant, coupe moderne."),
    specs=[L("Kondisyon: nèf", "État : neuf")]),
  "mont": dict(img="assets/prod-watch.jpg", price=5900, usd="$45", stars="4.9", sales=31, stock=6, fee=200, veh="moto", mode="home",
    name=L("Mont entelijan", "Montre intelligente"),
    card=L("Mont entelijan", "Montre intelligente"), cat=L("Telefòn & Elektwonik", "Téléphones & Électronique"),
    cond=L("NÈF", "NEUF"), seller="TechKay", loc=L("Okay", "Les Cayes"),
    time=L("menm jou, anvan 3è PM", "jour même, avant 15h"),
    point=L("Boutik Solèy, Santvil Okay", "Boutik Solèy, Centre-ville, Les Cayes"),
    desc=L("Mont entelijan, nèf, nan bwat li. Li konekte ak telefòn ou, li swiv aktivite w ak batman kè w.",
           "Montre intelligente, neuve, dans sa boîte. Elle se connecte à votre téléphone et suit votre activité et votre rythme cardiaque."),
    specs=[L("Kondisyon: nèf, nan bwat", "État : neuf, dans sa boîte")]),
  "diri": dict(img="assets/prod-rice.jpg", price=1850, usd="$14", stars="4.8", sales=40, stock=25, fee=200, veh="moto", mode="pickup",
    name=L("Sak diri lokal — 25 lb", "Sac de riz local — 25 lb"),
    card=L("Sak diri lokal — 25 lb", "Sac de riz local — 25 lb"), cat=L("Manje & Pwovizyon", "Alimentation"),
    cond=L("NÈF", "NEUF"), seller="Mache Lakay", loc=L("Tobèk", "Torbeck"),
    time=L("menm jou, anvan 3è PM", "jour même, avant 15h"),
    point=L("Boutik Marie, Mache Tobèk", "Boutik Marie, Marché de Torbeck"),
    desc=L("Diri lokal nan sak 25 lb, rekòt nan Sid la. Bon gou, bon pri — achte dirèk nan men vandè lokal la.",
           "Riz local en sac de 25 lb, récolté dans le Sud. Bon goût, bon prix — acheté directement auprès du vendeur local."),
    specs=[L("Pwa: 25 lb", "Poids : 25 lb"),
           L("Kondisyon: nèf, sak sele", "État : neuf, sac scellé")]),
  "pesez": dict(img="assets/prod-drill.jpg", price=6300, usd="$48", stars="4.6", sales=7, stock=2, fee=350, veh="moto", mode="home",
    name=L("Pèsèz elektrik", "Perceuse électrique"),
    card=L("Pèsèz elektrik", "Perceuse électrique"), cat=L("Zouti", "Outils"),
    cond=L("OKAZYON", "OCCASION"), seller="Zouti Pro", loc=L("Okay", "Les Cayes"),
    time=L("24 è", "24 h"),
    point=L("Boutik Solèy, Santvil Okay", "Boutik Solèy, Centre-ville, Les Cayes"),
    desc=L("Pèsèz elektrik okazyon, li mache byen — vandè a teste l anvan l poste l. Bon pou travay lakay ak sou chantye.",
           "Perceuse électrique d'occasion, en bon état de marche — testée par le vendeur avant la mise en vente. Adaptée aux travaux à la maison et sur chantier."),
    specs=[L("Kondisyon: okazyon, teste epi li mache", "État : occasion, testée et fonctionnelle")]),
  "televizyon": dict(img="assets/prod-tv.jpg", price=21000, usd="$159", stars="4.9", sales=15, stock=4, fee=350, veh="machin", mode="home",
    name=L("Televizyon 32 pous", "Télévision 32 pouces"),
    card=L("Televizyon 32 pous", "Télévision 32 pouces"), cat=L("Telefòn & Elektwonik", "Téléphones & Électronique"),
    cond=L("NÈF", "NEUF"), seller="Elektwo Kay", loc=L("Okay", "Les Cayes"),
    time=L("24 è", "24 h"),
    point=L("Boutik Solèy, Santvil Okay", "Boutik Solèy, Centre-ville, Les Cayes"),
    desc=L("Televizyon 32 pous, nèf, nan bwat li. Imaj klè, bon pou tout fanmi an.",
           "Télévision 32 pouces, neuve, dans sa boîte. Image nette, idéale pour toute la famille."),
    specs=[L("Gwosè: 32 pous", "Taille : 32 pouces"),
           L("Kondisyon: nèf, nan bwat", "État : neuf, dans sa boîte")]),
}

def fmt(n): 
    s = str(n); out = ""
    while len(s) > 3: out = " " + s[-3:] + out; s = s[:-3]
    return s + out

RET = L("Retou: si pwodwi a pa koresponn ak deskripsyon an, ou refize l nan livrezon an — ou pa peye anyen",
        "Retour : si le produit ne correspond pas à la description, refusez-le à la livraison — vous ne payez rien")

def escrow(total, lang):
    if lang == "fr":
        return ("<strong>Comment votre paiement est protégé :</strong> quand vous payez, les " + fmt(total) +
                " G restent bloqués chez Djakout. Le vendeur n'est payé que lorsque vous donnez le code de livraison — après avoir vu le produit. "
                "Si le produit n'arrive pas ou ne correspond pas, ne donnez pas le code et Djakout vous rembourse 100 % sous 24–48 h.")
    return ("<strong>Kijan peman w pwoteje:</strong> lè w peye, " + fmt(total) +
            " G yo rete bloke kay Djakout. Vandè a touche sèlman lè w bay kòd livrezon an — apre w fin wè pwodwi a. "
            "Si pwodwi a pa rive oswa li pa koresponn, ou pa bay kòd la epi Djakout remèt ou 100% lajan w nan 24–48 è.")

def page(slug, P):
    home = P["mode"] == "home"
    fee = P["fee"] if home else 0
    grand = P["price"] + fee
    veh_fr = "voiture" if P["veh"] == "machin" else "moto"
    deliv_kr = f"Livrezon lakay ou ({P['veh']}) — {P['time']['kr']}"
    deliv_fr = f"Livraison à domicile ({veh_fr}) — {P['time']['fr']}"
    pick_kr = f"Vin pran l nan boutik — {P['point']['kr']}"
    pick_fr = f"Retrait en boutique — {P['point']['fr']}"
    rowlab_kr = "Livrezon lakay ou" if home else "Ranmasaj nan boutik"
    rowlab_fr = "Livraison à domicile" if home else "Retrait en boutique"
    rowfee = (fmt(P["fee"]) + " G") if home else "GRATIS"
    specs = "\n".join(
        f'      <li data-kr="{s["kr"]}" data-fr="{s["fr"]}">{s["kr"]}</li>' for s in P["specs"])
    specs += f'\n      <li data-kr="{RET["kr"]}" data-fr="{RET["fr"]}">{RET["kr"]}</li>'
    return f"""<!DOCTYPE html>
<html lang="ht">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{P['card']['kr']} — Djakout Mache</title>
<meta property="og:title" content="{P['card']['kr']} — Djakout Mache">
<meta property="og:description" content="{P['card']['kr']} — {fmt(P['price'])} G. Peman MonCash an sekirite: lajan an bloke jiskaske w resevwa pwodwi a.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://djakoutmache.com/produit-{slug}.html">
<meta property="og:image" content="https://djakoutmache.com/{P['img']}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/djakout-d-mark.png">
<link rel="stylesheet" href="styles.css?v=4">
</head>
<body data-slug="{slug}">

<div class="topbar">
  <div class="wrap">
    <div data-kr="Peman MonCash an sekirite — lajan w bloke jiskaske w resevwa pwodwi a" data-fr="Paiement MonCash sécurisé — votre argent est bloqué jusqu'à la réception du produit">Peman MonCash an sekirite — lajan w bloke jiskaske w resevwa pwodwi a</div>
    <div class="lang">
      <button id="btn-kr" class="active" onclick="setLang('kr')">Kreyòl</button>
      <button id="btn-fr" onclick="setLang('fr')">Français</button>
    </div>
  </div>
</div>

<header class="site">
  <div class="wrap">
    <a class="brand" href="index.html">
      <img src="assets/djakout-badge.png" alt="Djakout">
      <div><div class="name"><span class="n1">DJAKOUT</span><span class="n2">MACHE</span></div>
      <div class="tag">MACHE AYITI A</div></div>
    </a>
    <a class="back" href="index.html" data-kr="← Retounen nan mache a" data-fr="← Retour au marché">← Retounen nan mache a</a>
  </div>
</header>

<div class="wrap">
  <div class="crumb" id="p-crumb" data-kr="Akèy › {P['cat']['kr']} › <b>{P['card']['kr']}</b>" data-fr="Accueil › {P['cat']['fr']} › <b>{P['card']['fr']}</b>">Akèy › {P['cat']['kr']} › <b>{P['card']['kr']}</b></div>

  <div class="pmain">
    <div>
      <div class="photo"><span class="cond" id="p-cond" data-kr="KONDISYON: {P['cond']['kr']}" data-fr="ÉTAT : {P['cond']['fr']}">KONDISYON: {P['cond']['kr']}</span><img id="p-img" src="{P['img']}" alt="{P['card']['kr']}"></div>
      <div class="photonote" data-kr="Foto reyèl pwodwi a, vandè a poste l." data-fr="Photo réelle du produit, publiée par le vendeur.">Foto reyèl pwodwi a, vandè a poste l.</div>
    </div>

    <div>
      <h1 id="p-name" data-kr="{P['name']['kr']}" data-fr="{P['name']['fr']}">{P['name']['kr']}</h1>
      <div class="pprice"><span id="p-price">{fmt(P['price'])} G</span> <span class="usd" id="p-usd">≈ {P['usd']} US</span></div>
      <div class="pstars"><span id="p-stars">★ {P['stars']}</span> <span id="p-sales" style="color:#71809C;font-weight:600">· {P['sales']} vant konfime</span></div>
      <div class="pstock" id="p-stock" data-kr="✓ {P['stock']} an stock — {P['loc']['kr']}" data-fr="✓ {P['stock']} en stock — {P['loc']['fr']}">✓ {P['stock']} an stock — {P['loc']['kr']}</div>

      <div class="sellerbox">
        <div class="av" id="p-av">{P['seller'][0]}</div>
        <div>
          <div style="font-weight:800;color:#081F4D"><span id="p-seller">{P['seller']}</span> <span class="badge" data-kr="✓ Verifye" data-fr="✓ Vérifié">✓ Verifye</span></div>
          <div style="font-size:13.5px;color:#47597A" id="p-seller-line" data-kr="Vandè nan {P['loc']['kr']} · verifye sou entènèt pa Djakout Mache" data-fr="Vendeur à {P['loc']['fr']} · vérifié en ligne par Djakout Mache">Vandè nan {P['loc']['kr']} · verifye sou entènèt pa Djakout Mache</div>
        </div>
      </div>

      <h3 class="lab" data-kr="Kijan w vle resevwa l" data-fr="Comment voulez-vous le recevoir">Kijan w vle resevwa l</h3>
      <div class="opt{' sel' if home else ''}" id="opt-home" onclick="selectMode('home')"><span class="dot"></span><span id="opt-home-label">{deliv_kr}</span><span class="p" id="opt-home-fee">{fmt(P['fee'])} G</span></div>
      <div class="opt{'' if home else ' sel'}" id="opt-pick" onclick="selectMode('pickup')"><span class="dot"></span><span id="opt-pick-label">{pick_kr}</span><span class="p">GRATIS</span></div>

      <h3 class="lab" data-kr="Peman" data-fr="Paiement">Peman</h3>
      <div class="opt sel" id="pay-moncash" onclick="selectPay('moncash')"><span class="dot"></span><span data-kr="MonCash — lajan an bloke jiskaske w konfime" data-fr="MonCash — l'argent est bloqué jusqu'à votre confirmation">MonCash — lajan an bloke jiskaske w konfime</span></div>
      <div class="opt" id="pay-kach" onclick="selectPay('kach')"><span class="dot"></span><span data-kr="Kach — sèlman si w vin pran l nan boutik, ou peye lè w wè pwodwi a" data-fr="Espèces — retrait en boutique seulement, vous payez en voyant le produit">Kach — sèlman si w vin pran l nan boutik, ou peye lè w wè pwodwi a</span></div>

      <div class="qty" style="margin-top:16px"><span data-kr="Kantite:" data-fr="Quantité :">Kantite:</span><span class="box"><span onclick="chQty(-1)" style="cursor:pointer;padding:0 4px">−</span>&nbsp;&nbsp;<span id="qty-val">1</span>&nbsp;&nbsp;<span onclick="chQty(1)" style="cursor:pointer;padding:0 4px">+</span></span></div>

      <div class="total">
        <div class="row"><span data-kr="Pwodwi a" data-fr="Le produit">Pwodwi a</span><span id="row-prod">{fmt(P['price'])} G</span></div>
        <div class="row"><span id="row-deliv-label">{rowlab_kr}</span><span id="row-deliv-fee">{rowfee}</span></div>
        <div class="row grand"><span data-kr="TOTAL ou peye" data-fr="TOTAL à payer">TOTAL ou peye</span><span id="row-total">{fmt(grand)} G</span></div>
      </div>

      <button class="buy" id="buy-btn" onclick="buyNow()" data-kr="Achte kounya — {fmt(grand)} G" data-fr="Acheter maintenant — {fmt(grand)} G">Achte kounya — {fmt(grand)} G</button>
      <button class="buy2" onclick="addToCartBtn()" data-kr="Ajoute nan panye a" data-fr="Ajouter au panier">Ajoute nan panye a</button>

      <div class="escrow" id="p-escrow" data-kr="{escrow(grand,'kr')}" data-fr="{escrow(grand,'fr')}">{escrow(grand,'kr')}</div>
    </div>
  </div>

  <div class="desc">
    <h2 data-kr="Deskripsyon pwodwi a" data-fr="Description du produit">Deskripsyon pwodwi a</h2>
    <p id="p-desc" data-kr="{P['desc']['kr']}" data-fr="{P['desc']['fr']}">{P['desc']['kr']}</p>
    <ul id="p-specs">
{specs}
    </ul>
  </div>
</div>

<footer>
  <div class="wrap">
    <div style="font-size:13.5px" data-kr="© 2026 Djakout Mache — djakoutmache.com — Baz: Okay, Sid" data-fr="© 2026 Djakout Mache — djakoutmache.com — Base : Les Cayes, Sud">© 2026 Djakout Mache — djakoutmache.com — Baz: Okay, Sid</div>
    <div style="font-size:13.5px" data-kr="Èd: kontak@djakoutmache.com" data-fr="Aide : kontak@djakoutmache.com">Èd: kontak@djakoutmache.com</div>
  </div>
</footer>

<div class="dj-overlay" id="dj-overlay" style="display:none" onclick="if(event.target===this)closeOverlay()"><div class="dj-panel" id="dj-panel"></div></div>
<script src="products.js?v=4"></script>
<script src="app.js?v=4"></script>
</body>
</html>
"""

# products.js
js = "var PRODUCTS = " + json.dumps(PRODUCTS, ensure_ascii=False, indent=1) + ";\n"
io.open("products.js", "w", encoding="utf-8").write(js)
for slug, P in PRODUCTS.items():
    io.open(f"produit-{slug}.html", "w", encoding="utf-8").write(page(slug, P))
    print("paj:", slug)
print("products.js + 8 paj estatik jenere")
