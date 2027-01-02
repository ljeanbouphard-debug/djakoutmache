#!/usr/bin/env python3
# Djakout — sous verite pwodwi yo. Jenere: products.js + paj estatik produit-<slug>.html + produit.html
# Modèl (Desanm 2026): mache pwodwi ayisyen Ozetazini/Kanada — pri an USD, livrezon 1–7 jou ouvrab, retou 30 jou.
# Kouri: python3 build_products.py  (apre w modifye PRODUCTS anba a)
import io, json

def L(kr, en): return {"kr": kr, "en": en}

PRODUCTS = {
  "manba": dict(img="assets/prod-manba.jpg", price=12.99, ship=5.99, stock=24, catkey="manba",
    name=L("Manba pike — 16 oz", "Manba — Spicy Peanut Butter, 16 oz"),
    card=L("Manba pike", "Manba (Spicy Peanut Butter)"), cat=L("Manba", "Manba"),
    cond=L("EGZANP", "EXAMPLE"),
    desc=L("Manba pike ayisyen, fèt ak pistach griye ak piman, jan nou konnen l lakay. Bon sou pen, sou kasav, oswa konsa.",
           "Haitian spicy peanut butter made with roasted peanuts and hot pepper, the way it tastes back home. Good on bread, on kasav, or straight from the jar."),
    specs=[L("Pwa: 16 oz (454 g)", "Weight: 16 oz (454 g)"),
           L("Engredyan: pistach, piman, sèl", "Ingredients: peanuts, hot pepper, salt")]),
  "kafe": dict(img="assets/prod-kafe.jpg", price=16.99, ship=5.99, stock=18, catkey="kafe",
    name=L("Kafe ayisyen — 12 oz", "Haitian Coffee — 12 oz"),
    card=L("Kafe ayisyen", "Haitian Coffee"), cat=L("Kafe", "Coffee"),
    cond=L("EGZANP", "EXAMPLE"),
    desc=L("Kafe ayisyen an grenn, soti nan mòn Ayiti yo. Griye fre, gou rich — pou moun ki konn bon kafe.",
           "Haitian whole-bean coffee from Haiti's mountain farms. Freshly roasted, with a rich taste — for people who know good coffee."),
    specs=[L("Pwa: 12 oz (340 g)", "Weight: 12 oz (340 g)"),
           L("Kalite: grenn antye, griye mwayen", "Type: whole bean, medium roast")]),
  "pikliz": dict(img="assets/prod-pikliz.jpg", price=9.49, ship=5.49, stock=30, catkey="sos",
    name=L("Pikliz — 16 oz", "Pikliz — Haitian Spicy Slaw, 16 oz"),
    card=L("Pikliz", "Pikliz"), cat=L("Sòs & Pikliz", "Sauces & Pikliz"),
    cond=L("EGZANP", "EXAMPLE"),
    desc=L("Pikliz pike ak chou, kawòt, zonyon ak piman scotch bonnet, marine nan vinèg. Li leve gou griyo, bannann peze ak tout plat fritay.",
           "Spicy pikliz with cabbage, carrots, onions and scotch bonnet peppers pickled in vinegar. It lifts griot, fried plantains and every fritay plate."),
    specs=[L("Pwa: 16 oz (454 g)", "Weight: 16 oz (454 g)"),
           L("Nivo piman: pike", "Heat level: hot")]),
  "kasav": dict(img="assets/prod-kasav.jpg", price=7.99, ship=4.99, stock=40, catkey="kasav",
    name=L("Kasav manyòk", "Kasav — Cassava Flatbread"),
    card=L("Kasav", "Kasav (Cassava Bread)"), cat=L("Kasav & Farin", "Kasav & Flours"),
    cond=L("EGZANP", "EXAMPLE"),
    desc=L("Kasav manyòk kroustiyan, jan yo fè l an Ayiti. Bon ak manba, ak konfiti, oswa ak soup.",
           "Crisp cassava flatbread, made the Haitian way. Good with manba, with jam, or with soup."),
    specs=[L("Engredyan: manyòk, sèl", "Ingredients: cassava, salt"),
           L("San gluten", "Gluten-free")]),
  "chokola": dict(img="assets/prod-chokola.jpg", price=11.99, ship=5.49, stock=20, catkey="chokola",
    name=L("Boul chokola — pou chokola cho", "Chocolate Balls — for Haitian Hot Chocolate"),
    card=L("Boul chokola", "Chocolate Balls"), cat=L("Chokola", "Chocolate"),
    cond=L("EGZANP", "EXAMPLE"),
    desc=L("Boul chokola ak kakao ayisyen, epis ak kannèl — fonn yo nan dlo oswa lèt pou yon chokola cho epè, jan grann nou te konn fè l.",
           "Chocolate balls made with Haitian cacao, spices and cinnamon — melt them in water or milk for a thick hot chocolate, the way grandmother made it."),
    specs=[L("Pake: 6 boul chokola", "Pack: 6 chocolate balls"),
           L("Engredyan: kakao, sik, kannèl, epis", "Ingredients: cacao, sugar, cinnamon, spices")]),
  "atizana": dict(img="assets/prod-atizana.jpg", price=45.00, ship=8.99, stock=6, catkey="atizana",
    name=L("Atizana metal — dansè ak tanbou, 23 pous", "Metal Wall Art — Dancers & Drums, 23 in"),
    card=L("Atizana metal ayisyen", "Haitian Metal Wall Art"), cat=L("Atizana", "Art & Crafts"),
    cond=L("EGZANP", "EXAMPLE"),
    desc=L("Tablo metal travayè ak men an Ayiti, nan bidon resikle: dansè ak jwè tanbou anba yon pye bwa. Chak pyès inik.",
           "Wall art hand-cut in Haiti from recycled steel drums: dancers and drummers under a tree. Every piece is unique."),
    specs=[L("Gwosè: 23 pous won", "Size: 23 in round"),
           L("Materyo: metal resikle, travay ak men", "Material: recycled steel, handmade")]),
}

def usd(n):
    return "$" + ("%.2f" % n)

RET = L("Retou: ou gen 30 jou apre livrezon an pou w retounen pwodwi a si w pa satisfè",
        "Returns: you have 30 days after delivery to return the product if you are not satisfied")

def protect(total, lang):
    if lang == "en":
        return ("<strong>How your purchase is protected:</strong> you pay by card, securely through Stripe. "
                "The seller ships within 1 to 7 business days. If the product does not match its description, "
                "or you are not satisfied, you have 30 days to return it and get your money back.")
    return ("<strong>Kijan acha w pwoteje:</strong> ou peye ak kat, an sekirite atravè Stripe. "
            "Vandè a voye pwodwi a nan 1 a 7 jou ouvrab. Si pwodwi a pa koresponn ak deskripsyon an, "
            "oswa w pa satisfè, ou gen 30 jou pou w retounen l epi w resevwa lajan w.")

TOPBAR = L("Peman an sekirite ak kat — Stripe · Tout pri an dola ameriken (USD)",
           "Secure card payments — Stripe · All prices in US dollars (USD)")

def page(slug, P, dynamic=False):
    grand = P["price"] + P["ship"]
    ship_s = usd(P["ship"])
    specs = "\n".join(
        f'      <li data-kr="{s["kr"]}" data-en="{s["en"]}">{s["kr"]}</li>' for s in P["specs"])
    specs += f'\n      <li data-kr="{RET["kr"]}" data-en="{RET["en"]}">{RET["kr"]}</li>'
    slugattr = "" if dynamic else f' data-slug="{slug}"'
    return f"""<!DOCTYPE html>
<html lang="ht">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{P['card']['kr']} — Djakout Mache</title>
<meta name="description" content="{P['card']['kr']} — {usd(P['price'])}. Pwodwi ayisyen sou Djakout Mache: peman ak kat (Stripe), livrezon 1–7 jou ouvrab, retou 30 jou.">
<meta property="og:title" content="{P['card']['kr']} — Djakout Mache">
<meta property="og:description" content="{P['card']['kr']} — {usd(P['price'])}. Pwodwi ayisyen, livre Ozetazini ak Kanada. Peman ak kat, livrezon 1–7 jou ouvrab, retou 30 jou.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://djakoutmache.com/produit-{slug}.html">
<meta property="og:image" content="https://djakoutmache.com/{P['img']}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="https://djakoutmache.com/produit-{slug}.html">
<link rel="icon" href="assets/djakout-d-mark.png">
<link rel="stylesheet" href="styles.css?v=16">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
</head>
<body{slugattr}>

<div class="topbar">
  <div class="wrap">
    <div data-kr="{TOPBAR['kr']}" data-en="{TOPBAR['en']}">{TOPBAR['kr']}</div>
    <div class="lang">
      <button id="btn-kr" class="active" onclick="setLang('kr')">Kreyòl</button>
      <button id="btn-en" onclick="setLang('en')">English</button>
    </div>
  </div>
</div>

<header class="site">
  <div class="wrap">
    <a class="brand" href="index.html">
      <img src="assets/djakout-badge-v2.png" alt="Djakout">
      <div><div class="name"><span class="n1">DJAKOUT</span><span class="n2">MACHE</span></div>
      <div class="tag" data-kr="PWODWI AYISYEN" data-en="HAITIAN PRODUCTS">PWODWI AYISYEN</div></div>
    </a>
    <a class="back" href="index.html" data-kr="← Retounen nan mache a" data-en="← Back to the market">← Retounen nan mache a</a>
  </div>
  <nav class="mainnav">
    <div class="wrap">
      <a href="index.html"><i class="fa-solid fa-house"></i> <span data-kr="Akèy" data-en="Home" data-fr="Accueil">Akèy</span></a>
      <a href="index.html#pwodwi" class="on"><i class="fa-solid fa-bag-shopping"></i> <span data-kr="Boutik" data-en="Shop" data-fr="Boutique">Boutik</span></a>
      <a href="enskri.html"><i class="fa-solid fa-store"></i> <span data-kr="Vann sou Djakout" data-en="Sell on Djakout" data-fr="Vendre sur Djakout">Vann sou Djakout</span></a>
      <a href="dashboard.html"><i class="fa-solid fa-gauge-high"></i> <span data-kr="Tablèbò vandè" data-en="Seller dashboard" data-fr="Tableau de bord vendeur">Tablèbò vandè</span></a>
      <a href="kondisyon.html"><i class="fa-solid fa-file-lines"></i> <span data-kr="Kondisyon" data-en="Terms" data-fr="Conditions">Kondisyon</span></a>
      <a href="konfidansyalite.html"><i class="fa-solid fa-shield-halved"></i> <span data-kr="Konfidansyalite" data-en="Privacy" data-fr="Confidentialité">Konfidansyalite</span></a>
    </div>
  </nav>
</header>

<div class="wrap">
  <div class="crumb" id="p-crumb" data-kr="Akèy › {P['cat']['kr']} › <b>{P['card']['kr']}</b>" data-en="Home › {P['cat']['en']} › <b>{P['card']['en']}</b>">Akèy › {P['cat']['kr']} › <b>{P['card']['kr']}</b></div>

  <div class="pmain">
    <div>
      <div class="photo"><span class="cond" id="p-cond" data-kr="EGZANP PWODWI" data-en="EXAMPLE PRODUCT">EGZANP PWODWI</span><img id="p-img" src="{P['img']}" alt="{P['card']['kr']}"></div>
      <div class="photonote" data-kr="Foto egzanp pwodwi a." data-en="Example product photo.">Foto egzanp pwodwi a.</div>
    </div>

    <div>
      <h1 id="p-name" data-kr="{P['name']['kr']}" data-en="{P['name']['en']}">{P['name']['kr']}</h1>
      <div class="pprice"><span id="p-price">{usd(P['price'])}</span></div>
      <div class="pstock" id="p-stock" data-kr="✓ An stock — vandè a voye l nan 1–7 jou ouvrab" data-en="✓ In stock — ships within 1–7 business days">✓ An stock — vandè a voye l nan 1–7 jou ouvrab</div>

      <div class="sellerbox">
        <div class="av" id="p-av">D</div>
        <div>
          <div style="font-weight:800;color:#081F4D"><span id="p-seller" data-kr="Egzanp pwodwi" data-en="Example product">Egzanp pwodwi</span></div>
          <div style="font-size:13.5px;color:#47597A" id="p-seller-line" data-kr="Pwodwi ayisyen · boutik vandè yo ap ouvri byento sou Djakout Mache" data-en="Haitian product · seller shops are opening soon on Djakout Mache">Pwodwi ayisyen · boutik vandè yo ap ouvri byento sou Djakout Mache</div>
        </div>
      </div>

      <h3 class="lab" data-kr="Livrezon" data-en="Shipping">Livrezon</h3>
      <div class="opt sel" id="opt-ship"><span class="dot"></span><span id="opt-ship-label" data-kr="Livrezon estanda — vandè a voye l nan 1–7 jou ouvrab (Etazini ak Kanada)" data-en="Standard shipping — seller ships within 1–7 business days (US & Canada)">Livrezon estanda — vandè a voye l nan 1–7 jou ouvrab (Etazini ak Kanada)</span><span class="p" id="opt-ship-fee">{ship_s}</span></div>

      <h3 class="lab" data-kr="Peman" data-en="Payment">Peman</h3>
      <div class="opt sel" id="pay-card" onclick="selectPay('card')"><span class="dot"></span><span data-kr="Kat kredi oswa debi — peman an sekirite ak Stripe" data-en="Credit or debit card — secure payment by Stripe">Kat kredi oswa debi — peman an sekirite ak Stripe</span></div>

      <div class="qty" style="margin-top:16px"><span data-kr="Kantite:" data-en="Quantity:">Kantite:</span><span class="box"><span onclick="chQty(-1)" style="cursor:pointer;padding:0 4px">−</span>&nbsp;&nbsp;<span id="qty-val">1</span>&nbsp;&nbsp;<span onclick="chQty(1)" style="cursor:pointer;padding:0 4px">+</span></span></div>

      <div class="total">
        <div class="row"><span data-kr="Pwodwi a" data-en="Product">Pwodwi a</span><span id="row-prod">{usd(P['price'])}</span></div>
        <div class="row"><span id="row-deliv-label" data-kr="Livrezon" data-en="Shipping">Livrezon</span><span id="row-deliv-fee">{ship_s}</span></div>
        <div class="row grand"><span data-kr="TOTAL ou peye" data-en="TOTAL you pay">TOTAL ou peye</span><span id="row-total">{usd(grand)}</span></div>
      </div>

      <button class="buy" id="buy-btn" onclick="buyNow()" data-kr="Achte kounya — {usd(grand)}" data-en="Buy now — {usd(grand)}">Achte kounya — {usd(grand)}</button>
      <button class="buy2" onclick="addToCartBtn()" data-kr="Ajoute nan panye a" data-en="Add to cart">Ajoute nan panye a</button>

      <div class="escrow" id="p-escrow" data-kr="{protect(grand,'kr')}" data-en="{protect(grand,'en')}">{protect(grand,'kr')}</div>
    </div>
  </div>

  <div class="desc">
    <h2 data-kr="Deskripsyon pwodwi a" data-en="Product description">Deskripsyon pwodwi a</h2>
    <p id="p-desc" data-kr="{P['desc']['kr']}" data-en="{P['desc']['en']}">{P['desc']['kr']}</p>
    <ul id="p-specs">
{specs}
    </ul>
  </div>
</div>

<footer>
  <div class="wrap">
    <div style="font-size:13.5px" data-kr="© 2026 Djakout Mache — djakoutmache.com — Pwodwi ayisyen, livre Ozetazini ak Kanada" data-en="© 2026 Djakout Mache — djakoutmache.com — Haitian products, delivered in the US & Canada">© 2026 Djakout Mache — djakoutmache.com — Pwodwi ayisyen, livre Ozetazini ak Kanada</div>
    <div style="font-size:13.5px"><a href="kondisyon.html" data-kr="Kondisyon" data-en="Terms">Kondisyon</a> · <a href="konfidansyalite.html" data-kr="Konfidansyalite" data-en="Privacy">Konfidansyalite</a></div>
    <div style="font-size:13.5px" data-kr="Èd: kontak@djakoutmache.com" data-en="Help: kontak@djakoutmache.com">Èd: kontak@djakoutmache.com</div>
  </div>
</footer>

<div class="dj-overlay" id="dj-overlay" style="display:none" onclick="if(event.target===this)closeOverlay()"><div class="dj-panel" id="dj-panel"></div></div>
<script src="products.js?v=10"></script>
<script src="app.js?v=16"></script>
<nav class="bottomnav" aria-label="Navigasyon">
  <a href="index.html"><i class="fa-solid fa-house"></i><span data-kr="Akèy" data-en="Home" data-fr="Accueil">Akèy</span></a>
  <a href="index.html#pwodwi" class="on"><i class="fa-solid fa-bag-shopping"></i><span data-kr="Boutik" data-en="Shop" data-fr="Boutique">Boutik</span></a>
  <a href="enskri.html"><i class="fa-solid fa-store"></i><span data-kr="Vann" data-en="Sell" data-fr="Vendre">Vann</span></a>
  <a href="dashboard.html"><i class="fa-solid fa-gauge-high"></i><span data-kr="Tablèbò" data-en="Dashboard" data-fr="Tableau">Tablèbò</span></a>
  <a href="index.html#panye" onclick="if(typeof openCart==='function'&&document.getElementById('dj-overlay')){openCart();return false;}"><i class="fa-solid fa-cart-shopping"></i><span data-kr="Panyen" data-en="Cart" data-fr="Panier">Panyen</span></a>
</nav>
</body>
</html>
"""

# products.js
js = "var PRODUCTS = " + json.dumps(PRODUCTS, ensure_ascii=False, indent=1) + ";\n"
io.open("products.js", "w", encoding="utf-8").write(js)
for slug, P in PRODUCTS.items():
    io.open(f"produit-{slug}.html", "w", encoding="utf-8").write(page(slug, P))
    print("paj:", slug)
# produit.html = paj dinamik la (menm modèl, san data-slug; app.js pran slug la nan ?p= oswa defo 'manba')
io.open("produit.html", "w", encoding="utf-8").write(page("manba", PRODUCTS["manba"], dynamic=True))
print("products.js + 6 paj estatik + produit.html jenere")
