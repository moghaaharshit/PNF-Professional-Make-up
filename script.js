/* ==========================================================================
   PNF Professional Make-up — Shop the vibe. Love the style.
   Vanilla JS storefront: catalog, cart, wishlist, search, filters,
   product detail, checkout and order confirmation.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     1. Catalog
  --------------------------------------------------------------------- */
  const U = (id, w) => 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 760) + '&q=78';

  /* Starter catalog — only the studio's "Import starter catalog" button uses this. */
  const STARTER_CATALOG = [
    {
      id: 'bz-01', name: 'Cloud Nine Oversized Tee', category: 'Apparel',
      price: 1299, mrp: 1999, rating: 4.8, reviews: 324, sold: 2310,
      badge: 'Bestseller', badgeType: 'best', createdAt: 14,
      desc: 'Heavyweight 240 GSM cotton with a dropped shoulder and a boxy, lived-in fit.',
      story: 'Our signature Cloud Nine tee is cut from 240 GSM combed cotton that gets softer with every wash. Dropped shoulders, a boxy body and a ribbed neckline that keeps its shape — the one you will reach for on repeat.',
      img: ['1521572163474-6864f9cf17ab', '1583743814966-8936f5b7be1a', '1618354691373-d851c5c3a990'],
      colors: [{ n: 'Cream', h: '#F0E7D8' }, { n: 'Onyx', h: '#171717' }, { n: 'Lilac', h: '#C9BCF7' }],
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'bz-02', name: 'Cloud Street Sweatshirt', category: 'Apparel',
      price: 2499, mrp: 3999, rating: 4.9, reviews: 512, sold: 3180,
      badge: 'Trending', badgeType: 'trending', createdAt: 9,
      desc: 'Heavyweight brushed fleece crewneck with a relaxed, boxy cut and tonal embroidery.',
      story: 'Built from 420 GSM brushed cotton fleece with a ribbed crewneck and tonal PNF Professional Make-up embroidery at the chest. Dropped shoulders and a slightly boxy body keep the silhouette modern without losing the comfort.',
      img: ['1620799140408-edc6dcb6d633', '1556821840-3a63f95609a7', '1523381210434-271e8be1f52b'],
      colors: [{ n: 'Cream', h: '#F0E7D8' }, { n: 'Onyx', h: '#171717' }, { n: 'Lilac', h: '#C9BCF7' }],
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'bz-03', name: 'Vibe Check Graphic Tee', category: 'Apparel',
      price: 999, mrp: 1499, rating: 4.7, reviews: 208, sold: 1420,
      badge: 'New', badgeType: 'new', createdAt: 2,
      desc: 'Puff-print graphic tee in a relaxed fit with a water-based ink finish.',
      story: 'A relaxed everyday tee with a raised puff-print graphic and a soft-hand water-based ink finish. Pre-shrunk cotton means the fit you buy is the fit you keep.',
      img: ['1576566588028-4147f3842f27', '1503341504253-dff4815485f1', '1618354691373-d851c5c3a990'],
      colors: [{ n: 'White', h: '#FFFFFF' }, { n: 'Onyx', h: '#171717' }, { n: 'Sunset', h: '#FF7849' }],
      sizes: ['S', 'M', 'L', 'XL']
    },
    {
      id: 'bz-04', name: 'Midnight Moto Jacket', category: 'Apparel',
      price: 3199, mrp: 4999, rating: 4.8, reviews: 146, sold: 860,
      badge: 'Limited', badgeType: 'new', createdAt: 18,
      desc: 'Buttery faux-leather moto jacket with an asymmetric zip and matte hardware.',
      story: 'A cropped moto jacket in butter-soft faux leather. Asymmetric zip, notched lapels and matte gunmetal hardware. Cut to hit just above the waist so it layers over everything.',
      img: ['1551028719-00167b16eac5', '1591047139829-d91aecb6caea', '1523381210434-271e8be1f52b'],
      colors: [{ n: 'Espresso', h: '#4B3628' }, { n: 'Sand', h: '#DCC9B0' }],
      sizes: ['XS', 'S', 'M', 'L', 'XL']
    },
    {
      id: 'bz-05', name: 'Terracotta Bomber Jacket', category: 'Apparel',
      price: 4499, mrp: 6999, rating: 4.6, reviews: 98, sold: 510,
      badge: 'New', badgeType: 'new', createdAt: 4,
      desc: 'Lightweight bomber in a warm terracotta with ribbed trims and a satin lining.',
      story: 'A clean, collarless bomber in a water-resistant matte shell. Ribbed cuffs and hem, satin lining and a warm terracotta tone that lifts every neutral outfit.',
      img: ['1591047139829-d91aecb6caea', '1551028719-00167b16eac5', '1475178626620-a4d074967452'],
      colors: [{ n: 'Onyx', h: '#171717' }, { n: 'Cream', h: '#F0E7D8' }],
      sizes: ['S', 'M', 'L', 'XL', 'XXL']
    },
    {
      id: 'bz-06', name: 'Retro Wash Straight Denim', category: 'Apparel',
      price: 2899, mrp: 4299, rating: 4.7, reviews: 174, sold: 990,
      badge: '', badgeType: '', createdAt: 30,
      desc: 'Mid-wash straight-leg denim with a vintage fade and a clean hem.',
      story: 'A straight-leg jean in rigid mid-wash denim with an authentic vintage fade. Sits at the natural waist, falls clean over sneakers and holds its shape all day.',
      img: ['1475178626620-a4d074967452', '1544022613-e87ca75a784a', '1541099649105-f69ad21f3246'],
      colors: [{ n: 'Denim', h: '#5E7EA8' }, { n: 'Washed Black', h: '#3A3A3A' }],
      sizes: ['28', '30', '32', '34', '36']
    },
    {
      id: 'bz-07', name: 'Off-Duty Distressed Denim', category: 'Apparel',
      price: 2199, mrp: 3299, rating: 4.5, reviews: 231, sold: 1180,
      badge: 'Bestseller', badgeType: 'best', createdAt: 21,
      desc: 'Relaxed denim with hand-finished distressing and a faded vintage wash.',
      story: 'Relaxed through the leg with hand-finished distressing at the knee. A faded vintage wash and a hint of stretch mean it feels broken-in from the first wear.',
      img: ['1541099649105-f69ad21f3246', '1544022613-e87ca75a784a', '1475178626620-a4d074967452'],
      colors: [{ n: 'Indigo', h: '#3E5C86' }, { n: 'Washed Black', h: '#3A3A3A' }],
      sizes: ['26', '28', '30', '32', '34', '36']
    },
    {
      id: 'bz-08', name: 'Hype Runner Sneakers', category: 'Footwear',
      price: 3999, mrp: 5999, rating: 4.8, reviews: 689, sold: 4210,
      badge: 'Bestseller', badgeType: 'best', createdAt: 11,
      desc: 'Chunky performance runners with a sculpted midsole and breathable mesh.',
      story: 'A statement runner with a sculpted foam midsole, breathable engineered mesh upper and reflective heel detailing. Light enough for all-day wear, loud enough to finish the fit.',
      img: ['1542291026-7eec264c27ff', '1549298916-b41d501d3772', '1560343090-f0409e92791a'],
      colors: [{ n: 'Solar Red', h: '#E5443C' }, { n: 'Triple White', h: '#F4F1EC' }, { n: 'Onyx', h: '#171717' }],
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11']
    },
    {
      id: 'bz-09', name: 'Court Classic Sneakers', category: 'Footwear',
      price: 2799, mrp: 3999, rating: 4.7, reviews: 421, sold: 2640,
      badge: '', badgeType: '', createdAt: 26,
      desc: 'Low-top leather sneakers with a cupsole and tonal stitching.',
      story: 'The clean court sneaker, done properly. Smooth leather upper, cushioned cupsole and tonal stitching that works with denim, tailoring, everything.',
      img: ['1600185365483-26d7a4cc7519', '1491553895911-0055eca6402d', '1549298916-b41d501d3772'],
      colors: [{ n: 'Triple White', h: '#F4F1EC' }, { n: 'Cream', h: '#E8DDC9' }],
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10']
    },
    {
      id: 'bz-10', name: 'Daybreak Chunky Trainers', category: 'Footwear',
      price: 3499, mrp: 4899, rating: 4.6, reviews: 287, sold: 1310,
      badge: 'New', badgeType: 'new', createdAt: 3,
      desc: 'Retro-futuristic trainers on an exaggerated EVA platform.',
      story: 'Layered suede and mesh panels on an exaggerated EVA platform. Cushioned insole and a padded collar keep the chunk feeling light.',
      img: ['1595950653106-6c9ebd614d3a', '1560343090-f0409e92791a', '1549298916-b41d501d3772'],
      colors: [{ n: 'Sand', h: '#DCC9B0' }, { n: 'Grey', h: '#9A9A9A' }, { n: 'Lilac', h: '#C9BCF7' }],
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11']
    },
    {
      id: 'bz-11', name: 'Everyday Low-Top Sneakers', category: 'Footwear',
      price: 1899, mrp: 2699, rating: 4.5, reviews: 356, sold: 1980,
      badge: '', badgeType: '', createdAt: 34,
      desc: 'Clean leather low-tops with a cushioned insole and vulcanised sole.',
      story: 'A clean leather low-top with a cushioned insole and vulcanised rubber sole. The kind of sneaker that goes with everything and only looks better with wear.',
      img: ['1549298916-b41d501d3772', '1491553895911-0055eca6402d', '1560343090-f0409e92791a'],
      colors: [{ n: 'Cream', h: '#EFE6D6' }, { n: 'Onyx', h: '#171717' }, { n: 'Sage', h: '#A9B49B' }],
      sizes: ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10']
    },
    {
      id: 'bz-12', name: 'City Pack Backpack', category: 'Bags',
      price: 2299, mrp: 3499, rating: 4.7, reviews: 312, sold: 1760,
      badge: '', badgeType: '', createdAt: 17,
      desc: 'Water-resistant 22L daypack with a padded laptop sleeve.',
      story: 'A 22 litre daypack in water-resistant recycled nylon. Padded 15-inch laptop sleeve, quick-access front pocket and a back panel that breathes on long commutes.',
      img: ['1553062407-98eeb64c6a62', '1584917865442-de89df76afd3', '1548036328-c9fa89d128fa'],
      colors: [{ n: 'Onyx', h: '#171717' }, { n: 'Sage', h: '#A9B49B' }],
      sizes: null
    },
    {
      id: 'bz-13', name: 'Bougie Mini Shoulder Bag', category: 'Bags',
      price: 2699, mrp: 3999, rating: 4.8, reviews: 188, sold: 1120,
      badge: 'Trending', badgeType: 'trending', createdAt: 7,
      desc: 'Quilted mini shoulder bag with a chain strap and gold hardware.',
      story: 'Small bag, main character energy. Quilted vegan leather, a chain-and-leather shoulder strap and brushed gold hardware. Fits your phone, cardholder and lipstick — nothing more.',
      img: ['1548036328-c9fa89d128fa', '1590874103328-eac38a683ce7', '1584917865442-de89df76afd3'],
      colors: [{ n: 'Onyx', h: '#171717' }, { n: 'Rose', h: '#E9B8C4' }, { n: 'Espresso', h: '#4B3628' }],
      sizes: null
    },
    {
      id: 'bz-14', name: 'Studio Top-Handle Bag', category: 'Bags',
      price: 1799, mrp: 2599, rating: 4.6, reviews: 142, sold: 760,
      badge: '', badgeType: '', createdAt: 29,
      desc: 'Structured top-handle bag in glossy vegan leather with a detachable strap.',
      story: 'A structured top-handle bag with a glossy finish and room for the daily essentials. Comes with a detachable crossbody strap so you can switch the mood in seconds.',
      img: ['1584917865442-de89df76afd3', '1590874103328-eac38a683ce7', '1548036328-c9fa89d128fa'],
      colors: [{ n: 'Cream', h: '#EFE6D6' }, { n: 'Onyx', h: '#171717' }],
      sizes: null
    },
    {
      id: 'bz-15', name: 'Aurora Chrono Watch', category: 'Accessories',
      price: 4299, mrp: 6499, rating: 4.9, reviews: 207, sold: 980,
      badge: 'Bestseller', badgeType: 'best', createdAt: 23,
      desc: 'Sapphire-glass chronograph on a brushed stainless steel bracelet.',
      story: 'A 40mm chronograph with a brushed stainless case, sapphire crystal glass and 50m water resistance. Japanese quartz movement and a bracelet you can size at home.',
      img: ['1523170335258-f5ed11844a49', '1524805444758-089113d48a6d', '1434056886845-dac89ffe9b56'],
      colors: [{ n: 'Silver', h: '#C9CCD1' }, { n: 'Gold', h: '#D8B26A' }, { n: 'Onyx', h: '#171717' }],
      sizes: null
    },
    {
      id: 'bz-16', name: 'Noir Minimal Watch', category: 'Accessories',
      price: 3199, mrp: 4799, rating: 4.7, reviews: 163, sold: 720,
      badge: '', badgeType: '', createdAt: 40,
      desc: 'Ultra-slim 36mm watch with a matte black dial and leather strap.',
      story: 'A 36mm ultra-slim case with a matte black dial, minimalist indices and a soft Italian leather strap. Quiet, precise and easy to wear every day.',
      img: ['1524805444758-089113d48a6d', '1434056886845-dac89ffe9b56', '1523170335258-f5ed11844a49'],
      colors: [{ n: 'Onyx', h: '#171717' }, { n: 'Espresso', h: '#4B3628' }],
      sizes: null
    },
    {
      id: 'bz-17', name: 'Sunburst Shades', category: 'Accessories',
      price: 1299, mrp: 1999, rating: 4.6, reviews: 274, sold: 1640,
      badge: 'Bestseller', badgeType: 'best', createdAt: 13,
      desc: 'Acetate sunglasses with UV400 gradient lenses.',
      story: 'Hand-finished acetate frames with UV400 gradient lenses and stainless spring hinges. Comes with a soft microfibre pouch that lives in your bag.',
      img: ['1511499767150-a48a237f0083', '1572635196237-14b3f281503f', '1577803645773-f96470509666'],
      colors: [{ n: 'Tortoise', h: '#8A5A32' }, { n: 'Onyx', h: '#171717' }],
      sizes: null
    },
    {
      id: 'bz-18', name: 'Retro Round Sunglasses', category: 'Accessories',
      price: 1499, mrp: 2299, rating: 4.5, reviews: 119, sold: 540,
      badge: 'New', badgeType: 'new', createdAt: 1,
      desc: 'Slim round frames with a metal bridge and tinted lenses.',
      story: 'Seventies-inspired round frames with a slim metal bridge and tinted nylon lenses. Light on the face, heavy on personality.',
      img: ['1572635196237-14b3f281503f', '1577803645773-f96470509666', '1511499767150-a48a237f0083'],
      colors: [{ n: 'Gold', h: '#D8B26A' }, { n: 'Silver', h: '#C9CCD1' }],
      sizes: null
    },
    {
      id: 'bz-19', name: 'Studio Cap', category: 'Accessories',
      price: 899, mrp: 1299, rating: 4.6, reviews: 198, sold: 1230,
      badge: '', badgeType: '', createdAt: 32,
      desc: 'Washed cotton six-panel cap with tonal PNF Professional Make-up embroidery.',
      story: 'A six-panel washed cotton cap with an adjustable metal buckle and tonal PNF Professional Make-up embroidery. Low profile, broken-in from day one.',
      img: ['1588850561407-ed78c282e89b', '1521369909029-2afed882baee'],
      colors: [{ n: 'Cream', h: '#EFE6D6' }, { n: 'Onyx', h: '#171717' }, { n: 'Sunset', h: '#FF7849' }],
      sizes: null
    },
    {
      id: 'bz-20', name: 'Gold Layer Necklace', category: 'Accessories',
      price: 1699, mrp: 2499, rating: 4.8, reviews: 233, sold: 1410,
      badge: '', badgeType: '', createdAt: 19,
      desc: '18k gold-plated double chain with a freshwater pearl detail.',
      story: 'A double-layer chain in 18k gold plating with a single freshwater pearl. Tarnish-resistant, hypoallergenic and made to be layered.',
      img: ['1611652022419-a9419f74343d', '1515562141207-7a88fb7ce338', '1599643478518-a784e5dc4c8f'],
      colors: [{ n: 'Gold', h: '#D8B26A' }, { n: 'Silver', h: '#C9CCD1' }],
      sizes: null
    },
    {
      id: 'bz-21', name: 'Solstice Eau de Parfum', category: 'Beauty',
      price: 2499, mrp: 3499, rating: 4.8, reviews: 301, sold: 1590,
      badge: 'Trending', badgeType: 'trending', createdAt: 6,
      desc: 'Amber, neroli and warm cedar. A 50ml parfum that lasts all day.',
      story: 'Sun-warmed amber and neroli over a base of cedar and musk. A 50ml eau de parfum with 20% concentration, blended in India and made to linger.',
      img: ['1592945403244-b3fbafd7f539', '1541643600914-78b084683601', '1585386959984-a4155224a1ad'],
      colors: [{ n: '50ml', h: '#E3CDA4' }],
      sizes: null
    },
    {
      id: 'bz-22', name: 'Bloom Body Mist', category: 'Beauty',
      price: 899, mrp: 1299, rating: 4.5, reviews: 176, sold: 870,
      badge: 'New', badgeType: 'new', createdAt: 5,
      desc: 'Peony and white musk body mist in a 150ml glass bottle.',
      story: 'Fresh peony, pear and white musk in a lightweight body mist. Layer it under Solstice for a longer-wearing signature.',
      img: ['1541643600914-78b084683601', '1585386959984-a4155224a1ad', '1592945403244-b3fbafd7f539'],
      colors: [{ n: '150ml', h: '#F3D9E4' }],
      sizes: null
    }
  ];

  /* The storefront starts empty: nothing shows until it is added in the studio. */
  const PRODUCTS = [];
  const TRENDING_IDS = [];
  const BEST_IDS = [];
  const NEW_IDS = [];
  const FLASH_IDS = [];

  const FREE_SHIPPING = 1499;
  const MAX_QTY = 10;
  /* True once the local catalogue has finished loading. */
  let catalogReady = false;

  const INFO = {
    shipping: {
      title: 'Shipping & delivery',
      body: [
        'Orders are dispatched from our Bengaluru studio within 48 hours, Monday to Saturday.',
        'Standard delivery takes 2–4 business days across metros and 4–7 days for the rest of India.',
        'Shipping is free on all orders over ₹1,499. Below that, a flat ₹49 delivery fee applies.',
        'Every order ships with tracking, sent to your email and phone as soon as it leaves us.'
      ]
    },
    returns: {
      title: 'Returns & exchanges',
      body: [
        'Changed your mind? You have 30 days from delivery to return unused items in original condition.',
        'Start a return from your confirmation email or write to hello@pnfprofessional.in with your order ID.',
        'Exchanges for a different size are free, once per order. Refunds land within 5–7 business days.',
        'Sale items are eligible for exchange or store credit within 14 days.'
      ]
    },
    'size-guide': {
      title: 'Size guide',
      body: [
        'Shades: every lipstick, foundation and concealer page lists the exact shade names with swatches — pick the one closest to your undertone.',
        'Serums and hair care: 30 ml and 50 ml are travel sizes, 100 ml and above are full size. Use the size buttons on the product page to see the price for each.',
        'Palettes and tools are one size. Every product page lists what is inside the box.',
        'Still unsure? WhatsApp us a photo in daylight and our team will suggest the right shade for you.'
      ]
    },
    faq: {
      title: 'Frequently asked questions',
      body: [
        'How long does delivery take? 2–4 days in metros, 4–7 days elsewhere, dispatched within 48 hours.',
        'Do you ship internationally? Not yet — India only for now.',
        'Is cash on delivery available? Yes, on every order up to ₹10,000 with no extra fee.',
        'Are there discounts? Sale prices and offers are already shown on the product pages.',
        'Can I change my order? Email us within 2 hours of placing it and we will do our best.'
      ]
    },
    track: {
      title: 'Track your order',
      body: [
        'Once your order is dispatched, the tracking link is emailed to you automatically.',
        'You can also reply to your order confirmation email with your order ID and we will send the latest status.',
        'Demo note: this storefront does not connect to a courier, so no live tracking is available here.'
      ]
    },
    story: {
      title: 'Our story',
      body: [
        'PNF Professional Make-up started in 2023 with a single velvet lipstick and one rule: never make anything boring.',
        'We formulate in Bengaluru with salon artists, produce in small batches, and restock only what people actually love.',
        'No endless shade names. No gimmicks. Just well-made makeup and skincare that works on Indian skin — and a wink.',
        'Shop the vibe. Love the style.'
      ]
    },
    sustainability: {
      title: 'Sustainability',
      body: [
        'Small runs mean less waste. We produce to demand and only restock proven pieces.',
        'Our formulas are cruelty-free, and packaging is recyclable glass or PCR plastic wherever possible.',
        'Packaging is plastic-free: recycled kraft mailers, paper tape and a compostable inner bag.',
        'We are not perfect. Every year we publish what changed and what still needs work.'
      ]
    },
    careers: {
      title: 'Careers',
      body: [
        'We are a small team of 14 designers, marketers and operators in Bengaluru.',
        'We hire for taste, speed and ownership — not job titles.',
        'Open roles this quarter: content creator, customer experience associate, production intern.',
        'Send work you are proud of to careers@pnfprofessional.in. No cover letter needed.'
      ]
    },
    press: {
      title: 'Press',
      body: [
        'For interviews, samples and campaign assets, write to press@pnfprofessional.in.',
        'Recent coverage: Vogue India (Emerging Labels), Grazia (Street Style Report), Elle (Drop 04 review).',
        'Brand assets and founder imagery are available on request.'
      ]
    },
    contact: {
      title: 'Talk to us',
      body: [
        'Email: hello@pnfprofessional.in — we reply within one business day.',
        'Call or WhatsApp: +91 90000 12345, Monday to Saturday, 9am–9pm IST.',
        'Studio: 4th Floor, Randhir House, Indiranagar, Bengaluru 560038. Visits by appointment.',
        'Order issues? Include your AUR order ID so we can move fast.'
      ]
    },
    privacy: {
      title: 'Privacy policy',
      body: [
        'We collect only what we need to fulfil your order: name, contact details and delivery address.',
        'Your data is never sold. Payment details are handled by our payment partner and never stored on our servers.',
        'Cart and wishlist preferences live in your own browser storage and can be cleared at any time.',
        'This demo storefront keeps all data on your device — nothing is transmitted to a server.'
      ]
    },
    terms: {
      title: 'Terms of service',
      body: [
        'By shopping with PNF Professional Make-up you agree to provide accurate delivery information.',
        'Prices are in Indian Rupees and include applicable GST.',
        'This storefront is a demonstration: orders are simulated locally and no payment is captured.',
        'For the full commercial terms, contact hello@pnfprofessional.in.'
      ]
    },
    cookies: {
      title: 'Cookie notice',
      body: [
        'We use a small amount of local storage to remember your bag and wishlist.',
        'No advertising or third-party tracking cookies are set by this storefront.',
        'Clearing your browser data removes your saved bag and wishlist.'
      ]
    }
  };

  /* ---------------------------------------------------------------------
     2. Helpers
  --------------------------------------------------------------------- */
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const money = (value) => '₹' + Math.round(value).toLocaleString('en-IN');
  const pct = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100);
  const clamp = (n, min, max) => Math.min(Math.max(n, min), max);
  const pad2 = (n) => String(n).padStart(2, '0');
  const debounce = (fn, wait) => {
    let t;
    return function () {
      const args = arguments;
      clearTimeout(t);
      t = setTimeout(() => fn.apply(null, args), wait);
    };
  };
  const escapeHtml = (str) => String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem('buuzo_' + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (err) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem('buuzo_' + key, JSON.stringify(value));
      } catch (err) {
        /* storage may be unavailable — the app keeps working in memory */
      }
    }
  };

  const productById = (id) => PRODUCTS.find((p) => p.id === id);
  /* Category names that actually exist in the store — from products and from the studio. */
  function storefrontCategories() {
    const names = PRODUCTS.map((p) => p.category).filter(Boolean).concat(categories.map((c) => c.name));
    const seen = {};
    return names.filter((name) => {
      if (seen[name]) return false;
      seen[name] = true;
      return true;
    });
  }
  const imgSrc = (src, width) => {
    const value = String(src || '');
    /* Absolute URLs and local asset paths are used as-is; bare ids are Unsplash photos. */
    if (/^https?:\/\//i.test(value) || value.indexOf('/') > -1) return value;
    return U(value, width || 760);
  };
  const imgUrl = (product, index, width) => imgSrc(product.img[index] || product.img[0], width || 760);

  /* Colour-linked images and size-linked prices */
  const colorImageList = (product, color) => {
    const map = product.colorImages || {};
    if (map[color] && map[color].length) return map[color];
    const first = product.colors && product.colors[0];
    if (first && first.n === color && product.img && product.img.length) return product.img;
    return null;
  };

  const galleryEntries = (product) => {
    const entries = [];
    const colors = product.colors || [];
    colors.forEach((c) => {
      const list = colorImageList(product, c.n) || [];
      list.forEach((src) => entries.push({ src: src, color: c.n }));
    });
    if (!entries.length) {
      (product.img || []).forEach((src) => entries.push({ src: src, color: defaultColor(product) }));
    }
    return entries;
  };

  const unitPrice = (product, size) => {
    const map = product.sizePrices || {};
    const value = Number(map[size]);
    return value > 0 ? value : product.price;
  };

  const unitMrp = (product, size) => {
    const price = unitPrice(product, size);
    if (!product.mrp || product.mrp <= price) return product.mrp || price;
    if (price === product.price) return product.mrp;
    return Math.round(price * (product.mrp / product.price));
  };
  const starMarkup = (rating, cls) => {
    let html = '';
    for (let i = 1; i <= 5; i++) {
      const icon = rating >= i - 0.25 ? 'fa-solid fa-star' : rating >= i - 0.75 ? 'fa-solid fa-star-half-stroke' : 'fa-regular fa-star';
      html += '<i class="' + icon + '" aria-hidden="true"></i>';
    }
    return '<span class="stars ' + (cls || '') + '" aria-hidden="true">' + html + '</span>';
  };

  /* ---------------------------------------------------------------------
     3. State
  --------------------------------------------------------------------- */
  const state = {
    cart: Array.isArray(store.get('cart', [])) ? store.get('cart', []) : [],
    wishlist: Array.isArray(store.get('wishlist', [])) ? store.get('wishlist', []) : [],
    filters: { cats: [], maxPrice: 5000, rating: false, sale: false, q: '' },
    sort: 'featured',
    /* Set by “Buy it now”: a single item that is checked out without touching the bag. */
    directItem: store.get('directItem', null) || null
  };

  const views = ['home', 'shop', 'product', 'checkout'];
  const cartKey = (id, size, color) => id + '|' + (size || '-') + '|' + (color || '-');
  const clearDirectItem = () => {
    if (!state.directItem) return;
    state.directItem = null;
    store.set('directItem', null);
  };
  /* What the current checkout is for: one buy-now item, or everything in the bag. */
  function checkoutItems() {
    if (state.directItem && getProduct(state.directItem.id)) return [state.directItem];
    return state.cart;
  }
  const getProduct = (id) => productById(id);
  const defaultSize = (p) => (p.sizes && p.sizes.length ? p.sizes[Math.min(1, p.sizes.length - 1)] : '');
  const defaultColor = (p) => (p.colors && p.colors.length ? p.colors[0].n : '');

  /* ---------------------------------------------------------------------
     4. Cart & wishlist engine
  --------------------------------------------------------------------- */
  function saveCart() {
    store.set('cart', state.cart);
    updateBadges();
    renderCart();
    renderCheckoutSummary();
  }

  function addToCart(id, qty, size, color) {
    const p = getProduct(id);
    if (!p) return false;
    qty = clamp(Number(qty) || 1, 1, MAX_QTY);
    const s = (size === undefined || size === null ? defaultSize(p) : size) || '';
    const c = (color === undefined || color === null ? defaultColor(p) : color) || '';
    const key = cartKey(id, s, c);
    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty = clamp(existing.qty + qty, 1, MAX_QTY);
    } else {
      state.cart.push({ key, id, qty, size: s, color: c });
    }
    saveCart();
    pulseCartIcon();
    const variant = [s, c].filter(Boolean).join(' · ');
    toast('Added to bag — ' + escapeHtml(p.name) + (variant ? ' (' + escapeHtml(variant) + ')' : ''), {
      actionLabel: 'View bag',
      onAction: () => openDrawer('cart')
    });
    return true;
  }

  function changeQty(key, delta) {
    const item = state.cart.find((i) => i.key === key);
    if (!item) return;
    item.qty = clamp(item.qty + delta, 0, MAX_QTY);
    if (item.qty === 0) {
      state.cart = state.cart.filter((i) => i.key !== key);
    }
    saveCart();
  }

  function removeFromCart(key) {
    state.cart = state.cart.filter((i) => i.key !== key);
    saveCart();
    toast('Removed from your bag', { warn: true });
  }

  function cartTotals(source) {
    const items = source || state.cart;
    let subtotal = 0;
    let mrpTotal = 0;
    let count = 0;
    items.forEach((item) => {
      const p = getProduct(item.id);
      if (!p) return;
      subtotal += unitPrice(p, item.size) * item.qty;
      mrpTotal += unitMrp(p, item.size) * item.qty;
      count += item.qty;
    });
    const standardDelivery = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : 49;
    /* Product-specific delivery charges: added once per distinct product in the bag. */
    let productDelivery = 0;
    const chargedProducts = [];
    items.forEach((item) => {
      const p = getProduct(item.id);
      if (!p || !(Number(p.delivery) > 0) || chargedProducts.indexOf(item.id) > -1) return;
      chargedProducts.push(item.id);
      productDelivery += Math.round(Number(p.delivery));
    });
    /* If a product has its own delivery charge, that is exactly what is charged — the flat
       ₹49 rule never stacks on top of it. Products without a charge use the usual rule. */
    const delivery = subtotal === 0 ? 0 : (productDelivery > 0 ? productDelivery : standardDelivery);
    return {
      subtotal,
      savings: mrpTotal - subtotal,
      delivery,
      productDelivery,
      total: Math.max(0, subtotal + delivery),
      count
    };
  }

  function toggleWishlist(id) {
    const p = getProduct(id);
    if (!p) return;
    const index = state.wishlist.indexOf(id);
    const added = index === -1;
    if (added) state.wishlist.push(id);
    else state.wishlist.splice(index, 1);
    store.set('wishlist', state.wishlist);
    updateBadges();
    renderWishlist();
    syncWishlistButtons();
    toast(added ? 'Saved to wishlist — ' + escapeHtml(p.name) : 'Removed from wishlist', { warn: !added });
  }

  function syncWishlistButtons() {
    $$('[data-wish]').forEach((btn) => {
      const active = state.wishlist.includes(btn.dataset.wish);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
      btn.setAttribute('aria-label', (active ? 'Remove ' : 'Save ') + (btn.dataset.wishname || 'product') + (active ? ' from' : ' to') + ' wishlist');
      const icon = btn.querySelector('i');
      if (icon) icon.className = (active ? 'fa-solid' : 'fa-regular') + ' fa-heart';
    });
  }

  function updateBadges() {
    const totals = cartTotals();
    const wishCount = state.wishlist.length;
    const cartBadge = $('#cartCount');
    const wishBadge = $('#wishlistCount');
    if (cartBadge) {
      cartBadge.textContent = totals.count;
      cartBadge.dataset.count = totals.count;
    }
    if (wishBadge) {
      wishBadge.textContent = wishCount;
      wishBadge.dataset.count = wishCount;
    }
    const cartDrawerCount = $('#cartDrawerCount');
    if (cartDrawerCount) cartDrawerCount.textContent = totals.count;
    const wishDrawerCount = $('#wishlistDrawerCount');
    if (wishDrawerCount) wishDrawerCount.textContent = wishCount;

    const meter = $('#shipMeter');
    const meterText = $('#shipMeterText');
    const meterFill = $('#shipMeterFill');
    if (meter && meterText && meterFill) {
      const remaining = FREE_SHIPPING - totals.subtotal;
      if (totals.subtotal === 0) {
        meterText.textContent = 'Free shipping on orders over ' + money(FREE_SHIPPING);
        meterFill.style.width = '0%';
        meter.classList.remove('is-free');
      } else if (totals.productDelivery > 0) {
        meterText.textContent = 'Delivery ' + money(totals.productDelivery) + ' for this order — set per product';
        meterFill.style.width = clamp((totals.subtotal / FREE_SHIPPING) * 100, 4, 100) + '%';
        meter.classList.remove('is-free');
      } else if (remaining > 0) {
        meterText.textContent = 'Add ' + money(remaining) + ' for free express shipping';
        meterFill.style.width = clamp((totals.subtotal / FREE_SHIPPING) * 100, 4, 100) + '%';
        meter.classList.remove('is-free');
      } else {
        meterText.innerHTML = '<i class="fa-solid fa-truck-fast" aria-hidden="true"></i> Free express shipping unlocked';
        meterFill.style.width = '100%';
        meter.classList.add('is-free');
      }
    }
  }

  function pulseCartIcon() {
    const badge = $('#cartCount');
    if (!badge) return;
    badge.classList.remove('is-pop');
    void badge.offsetWidth;
    badge.classList.add('is-pop');
  }

  /* ---------------------------------------------------------------------
     5. Product card rendering
  --------------------------------------------------------------------- */
  function badgeMarkup(p) {
    if (!p.badge) return '';
    const typeClass = p.badgeType ? ' pcard__badge--' + p.badgeType : '';
    return '<span class="pcard__badge' + typeClass + '">' + escapeHtml(p.badge) + '</span>';
  }

  function productCard(p, opts) {
    const options = opts || {};
    const wished = state.wishlist.includes(p.id);
    const alt = imgUrl(p, 1, 600);
    const claimed = options.stock ? clamp(34 + (p.sold % 55), 34, 92) : 0;
    return (
      '<article class="pcard" data-pid="' + p.id + '">' +
        '<div class="pcard__media">' +
          '<a class="pcard__link" href="#/product/' + p.id + '" aria-label="View ' + escapeHtml(p.name) + '">' +
            '<img src="' + imgUrl(p, 0, 640) + '" alt="' + escapeHtml(p.name) + '" loading="lazy" width="640" height="784">' +
            '<img class="pcard__img--alt" src="' + alt + '" alt="" loading="lazy" aria-hidden="true" width="640" height="784">' +
          '</a>' +
          '<div class="pcard__badges">' + badgeMarkup(p) + '</div>' +
          '<button type="button" class="pcard__wish' + (wished ? ' is-active' : '') + '" data-wish="' + p.id + '" data-wishname="' + escapeHtml(p.name) + '" aria-label="' + (wished ? 'Remove ' : 'Save ') + escapeHtml(p.name) + (wished ? ' from' : ' to') + ' wishlist" aria-pressed="' + wished + '">' +
            '<i class="' + (wished ? 'fa-solid' : 'fa-regular') + ' fa-heart" aria-hidden="true"></i>' +
          '</button>' +
          '<button type="button" class="pcard__quick" data-quick="' + p.id + '">' +
            '<i class="fa-solid fa-eye" aria-hidden="true"></i> Quick view' +
          '</button>' +
        '</div>' +
        '<div class="pcard__body">' +
          '<p class="pcard__cat">' + p.category + '</p>' +
          '<h3 class="pcard__name"><a href="#/product/' + p.id + '">' + escapeHtml(p.name) + '</a></h3>' +
          '<p class="pcard__rating">' + starMarkup(p.rating) + '<b>' + p.rating.toFixed(1) + '</b><span>(' + p.reviews + ')</span></p>' +
        '</div>' +
        '<div class="pcard__foot">' +
          '<div class="pcard__prices">' +
            '<span class="pcard__price">' + money(p.price) + '</span>' +
            '<span class="pcard__mrp"><s>' + money(p.mrp) + '</s><span class="pcard__off">' + pct(p) + '% off</span></span>' +
          '</div>' +
          '<button type="button" class="pcard__add" data-add="' + p.id + '" aria-label="Add ' + escapeHtml(p.name) + ' to bag">' +
            '<i class="fa-solid fa-plus" aria-hidden="true"></i>' +
          '</button>' +
        '</div>' +
        (options.stock
          ? '<div class="pcard__stock"><div class="pcard__stock-bar"><i style="width:' + claimed + '%"></i></div>' +
            '<div class="pcard__stock-label"><span><b>' + claimed + '%</b> claimed</span><span>' + (options.stockLabel || 'Ends soon') + '</span></div></div>'
          : '') +
      '</article>'
    );
  }

  function skeletonGrid(count) {
    let html = '';
    for (let i = 0; i < count; i++) {
      html += '<div class="skel-card" aria-hidden="true"><div class="skel skel--media"></div>' +
        '<div class="skel skel--line sk-40"></div><div class="skel skel--line sk-80"></div>' +
        '<div class="skel skel--line sk-60"></div></div>';
    }
    return html;
  }

  function renderProducts(container, products, opts) {
    if (!container) return;
    const options = opts || {};
    const token = String(Date.now() + Math.random());
    container.dataset.token = token;
    if (!container.dataset.ready) {
      container.innerHTML = skeletonGrid(Math.min(Math.max(products.length, 2), 8));
    }
    setTimeout(() => {
      if (container.dataset.token !== token) return;
      if (!products.length) {
        container.innerHTML = '';
        container.dataset.ready = '1';
        return;
      }
      container.innerHTML = products.map((p) => productCard(p, options)).join('');
      container.dataset.ready = '1';
      syncWishlistButtons();
    }, container.dataset.ready ? 40 : 360);
  }

  function initHomeGrids() {
    renderAllHomeSections();
  }

  /* Categories, tabs and nav links are built from real data only. */
  function renderNavCategories() {
    const list = storefrontCategories();
    if (trendFilter !== 'all' && list.indexOf(trendFilter) === -1) trendFilter = 'all';
    const nav = $('#navCatLinks');
    if (nav) {
      nav.innerHTML = list.map((name) =>
        '<a href="#/shop?cat=' + encodeURIComponent(name) + '">' + escapeHtml(name) + '</a>'
      ).join('');
    }
    const navTitle = $('.nav-dropdown__title');
    if (navTitle) navTitle.hidden = !list.length;
    const tabs = $('#trendTabs');
    if (tabs) {
      tabs.innerHTML = '<button class="pill' + (trendFilter === 'all' ? ' is-active' : '') + '" role="tab" aria-selected="' + (trendFilter === 'all') + '" data-trend="all">All</button>' +
        list.map((name) =>
          '<button class="pill' + (trendFilter === name ? ' is-active' : '') + '" role="tab" aria-selected="' + (trendFilter === name) + '" data-trend="' + escapeHtml(name) + '">' + escapeHtml(name) + '</button>'
        ).join('');
    }
  }

  function setSectionVisible(id, visible) {
    const el = document.getElementById(id);
    if (el) el.hidden = !visible;
  }

  /* A section only appears when it actually has content to show. */
  function updateStorefrontVisibility() {
    setSectionVisible('categories', categories.length > 0);
    setSectionVisible('trending', sectionList('obsessed').length > 0);
    setSectionVisible('best-sellers', sectionList('best').length > 0);
    setSectionVisible('new-arrivals', sectionList('new').length > 0);
    setSectionVisible('flash-sale', sectionList('flash').length > 0);
    setSectionVisible('featured-collections', collections.length > 0);
  }

  /* ---------------------------------------------------------------------
     6. Drawers, modal, scrim
  --------------------------------------------------------------------- */
  const scrim = $('#scrim');
  let lastFocused = null;

  function overlayElements() {
    return $$('.drawer.is-open, .mobile-menu.is-open, .modal.is-open, .filters.is-open');
  }

  function refreshScrim() {
    if (!scrim) return;
    const open = overlayElements().length > 0;
    if (open) {
      scrim.hidden = false;
      document.body.classList.add('is-locked');
      requestAnimationFrame(() => scrim.classList.add('is-on'));
    } else {
      scrim.classList.remove('is-on');
      document.body.classList.remove('is-locked');
      window.setTimeout(() => {
        if (!overlayElements().length) scrim.hidden = true;
      }, 320);
    }
  }

  function lockDrawerState(el, isOpen) {
    if (!el) return;
    el.classList.toggle('is-open', isOpen);
    el.setAttribute('aria-hidden', String(!isOpen));
  }

  function openDrawer(which) {
    lastFocused = document.activeElement;
    lockDrawerState($('#cartDrawer'), which === 'cart');
    lockDrawerState($('#wishlistDrawer'), which === 'wishlist');
    closeMobileMenu(true);
    closeFilters(true);
    refreshScrim();
    const panel = which === 'cart' ? $('#cartDrawer') : $('#wishlistDrawer');
    if (panel) {
      const target = panel.querySelector('.drawer__close');
      if (target) setTimeout(() => target.focus({ preventScroll: true }), 220);
    }
  }

  function closeDrawers() {
    lockDrawerState($('#cartDrawer'), false);
    lockDrawerState($('#wishlistDrawer'), false);
  }

  function openModal(html) {
    const modal = $('#quickView');
    const body = $('#quickViewBody');
    if (!modal || !body) return;
    lastFocused = document.activeElement;
    body.innerHTML = html;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    closeDrawers();
    closeMobileMenu(true);
    closeFilters(true);
    refreshScrim();
    setTimeout(() => {
      const close = $('#quickViewBody .modal__close');
      if (close) close.focus({ preventScroll: true });
    }, 240);
  }

  function closeModal() {
    const modal = $('#quickView');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    refreshScrim();
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
  }

  function closeMobileMenu(silent) {
    const menu = $('#mobileMenu');
    if (!menu) return;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    const toggle = $('#menuToggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (!silent) refreshScrim();
  }

  function closeFilters(silent) {
    const panel = $('#filterPanel');
    if (!panel) return;
    panel.classList.remove('is-open');
    const toggle = $('#filterToggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (!silent) refreshScrim();
  }

  function closeSearchPanels() {
    const sheet = $('#searchSheet');
    if (sheet) sheet.hidden = true;
    const st = $('#searchToggle');
    if (st) st.setAttribute('aria-expanded', 'false');
    $$('.search__panel').forEach((panel) => { panel.hidden = true; });
    $$('.search__input').forEach((input) => input.setAttribute('aria-expanded', 'false'));
  }

  function closeAllOverlays(silent) {
    closeDrawers();
    closeMobileMenu(true);
    closeFilters(true);
    const modal = $('#quickView');
    if (modal) {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }
    closeSearchPanels();
    refreshScrim();
    if (!silent && lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
  }

  /* ---------------------------------------------------------------------
     7. Toast
  --------------------------------------------------------------------- */
  function toast(message, opts) {
    const options = opts || {};
    const wrap = $('#toasts');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'toast' + (options.warn ? ' toast--warn' : '');
    el.innerHTML = '<i class="fa-solid ' + (options.warn ? 'fa-circle-exclamation' : 'fa-circle-check') + '" aria-hidden="true"></i>' +
      '<span>' + message + '</span>';
    if (options.actionLabel) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast__action';
      btn.textContent = options.actionLabel;
      btn.addEventListener('click', () => {
        if (typeof options.onAction === 'function') options.onAction();
        el.remove();
      });
      el.appendChild(btn);
    }
    wrap.appendChild(el);
    const life = options.duration || 3600;
    setTimeout(() => {
      el.classList.add('is-out');
      setTimeout(() => el.remove(), 320);
    }, life);
  }

  /* ---------------------------------------------------------------------
     8. Rendering: cart & wishlist
  --------------------------------------------------------------------- */
  function emptyState(icon, title, text, ctaLabel, ctaHref) {
    return (
      '<div class="empty">' +
        '<span class="empty__icon"><i class="fa-solid ' + icon + '" aria-hidden="true"></i></span>' +
        '<h3>' + title + '</h3>' +
        '<p>' + text + '</p>' +
        (ctaLabel ? '<a class="btn btn--primary" href="' + ctaHref + '" data-close-drawer>' + ctaLabel + '</a>' : '') +
      '</div>'
    );
  }

  function renderCart() {
    const body = $('#cartItems');
    const foot = $('#cartFoot');
    const meter = $('#shipMeter');
    if (!body) return;
    const totals = cartTotals();
    if (!state.cart.length) {
      body.innerHTML = emptyState('fa-bag-shopping', 'Your bag is feeling light', 'Add something you love — your future favourite is waiting.', 'Shop new arrivals', '#/shop?sort=new');
      if (foot) foot.hidden = true;
      if (meter) meter.hidden = true;
      return;
    }
    if (foot) foot.hidden = false;
    if (meter) meter.hidden = false;
    body.innerHTML = state.cart.map((item) => {
      const p = getProduct(item.id);
      if (!p) return '';
      const variant = [item.size, item.color].filter(Boolean).join(' · ');
      return (
        '<div class="citem" data-key="' + item.key + '">' +
          '<a class="citem__media" href="#/product/' + p.id + '" aria-label="View ' + escapeHtml(p.name) + '">' +
            '<img src="' + imgUrl(p, 0, 200) + '" alt="' + escapeHtml(p.name) + '" loading="lazy" width="200" height="250">' +
          '</a>' +
          '<div class="citem__body">' +
            '<a class="citem__name" href="#/product/' + p.id + '">' + escapeHtml(p.name) + '</a>' +
            (variant ? '<p class="citem__meta">' + escapeHtml(variant) + '</p>' : '<p class="citem__meta">' + p.category + '</p>') +
            '<div class="citem__row">' +
              '<div class="qty qty--sm">' +
                '<button type="button" data-qty="-1" data-key="' + item.key + '" aria-label="Decrease quantity of ' + escapeHtml(p.name) + '"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>' +
                '<span aria-live="polite">' + item.qty + '</span>' +
                '<button type="button" data-qty="1" data-key="' + item.key + '" aria-label="Increase quantity of ' + escapeHtml(p.name) + '"' + (item.qty >= MAX_QTY ? ' disabled' : '') + '><i class="fa-solid fa-plus" aria-hidden="true"></i></button>' +
              '</div>' +
              '<span class="citem__price">' + money(unitPrice(p, item.size) * item.qty) + '</span>' +
            '</div>' +
            '<button type="button" class="citem__remove" data-remove="' + item.key + '">Remove</button>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    setMoney('#cartSubtotal', totals.subtotal);
    setMoney('#cartSavings', totals.savings);
    setMoney('#cartDelivery', totals.delivery === 0 ? 'Free' : money(totals.delivery));
    setMoney('#cartTotal', totals.total);
  }

  function setMoney(selector, value) {
    const el = $(selector);
    if (el) el.textContent = typeof value === 'number' ? money(value) : value;
  }

  function renderWishlist() {
    const body = $('#wishlistItems');
    if (!body) return;
    const items = state.wishlist.map(getProduct).filter(Boolean);
    if (!items.length) {
      body.innerHTML = emptyState('fa-heart', 'No favourites yet', 'Tap the heart on anything you love and it will live here.', 'Find your favourites', '#/shop');
      return;
    }
    body.innerHTML = items.map((p) => {
      const inCart = state.cart.some((item) => item.id === p.id);
      return (
        '<div class="citem">' +
          '<a class="citem__media" href="#/product/' + p.id + '" aria-label="View ' + escapeHtml(p.name) + '">' +
            '<img src="' + imgUrl(p, 0, 200) + '" alt="' + escapeHtml(p.name) + '" loading="lazy" width="200" height="250">' +
          '</a>' +
          '<div class="citem__body">' +
            '<a class="citem__name" href="#/product/' + p.id + '">' + escapeHtml(p.name) + '</a>' +
            '<p class="citem__meta">' + p.category + ' · ' + money(p.price) + '</p>' +
            '<div class="wish-item__actions">' +
              '<button type="button" class="btn btn--soft" data-move="' + p.id + '">' +
                '<i class="fa-solid fa-bag-shopping" aria-hidden="true"></i> ' + (inCart ? 'In bag' : 'Move to bag') +
              '</button>' +
              '<button type="button" class="citem__remove" data-wish="' + p.id + '" data-wishname="' + escapeHtml(p.name) + '">Remove</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  /* ---------------------------------------------------------------------
     9. Quick view
  --------------------------------------------------------------------- */
  const qv = { id: null, size: '', color: '', qty: 1 };

  function openQuickView(id) {
    const p = getProduct(id);
    if (!p) return;
    qv.id = id;
    qv.size = defaultSize(p);
    qv.color = defaultColor(p);
    qv.qty = 1;
    const wished = state.wishlist.includes(id);
    const html =
      '<button type="button" class="modal__close" data-close-modal aria-label="Close quick view"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>' +
      '<div class="qv">' +
        '<div class="qv__media"><img id="qvImg" src="' + imgSrc(((colorImageList(p, qv.color) || p.img || [])[0]), 800) + '" alt="' + escapeHtml(p.name) + '" width="800" height="800"></div>' +
        '<div class="qv__body">' +
          '<p class="eyebrow"><span class="eyebrow__dot" aria-hidden="true"></span> ' + p.category + ' · ' + escapeHtml(p.badge || 'Just in') + '</p>' +
          '<h2 id="quickViewTitle">' + escapeHtml(p.name) + '</h2>' +
          '<div class="pdp__rating">' + starMarkup(p.rating) + '<b>' + p.rating.toFixed(1) + '</b><span>(' + p.reviews + ' reviews)</span></div>' +
          '<div class="qv__price-row"><span class="qv__price" id="qvPrice">' + money(p.price) + '</span><s class="qv__mrp" id="qvMrp">' + money(p.mrp) + '</s><span class="pdp__off" id="qvOff">' + pct(p) + '% off</span></div>' +
          '<p class="qv__desc">' + escapeHtml(p.desc) + '</p>' +
          (p.colors && p.colors.length
            ? '<div><p class="qv__label">Colour: <span id="qvColorName">' + escapeHtml(qv.color) + '</span></p><div class="swatches">' +
              p.colors.map((c) => '<button type="button" class="swatch' + (c.n === qv.color ? ' is-active' : '') + '" style="background:' + c.h + '" data-qv-color="' + escapeHtml(c.n) + '" aria-label="' + escapeHtml(c.n) + '" aria-pressed="' + (c.n === qv.color) + '"></button>').join('') +
              '</div></div>'
            : '') +
          (p.sizes
            ? '<div><p class="qv__label">Size: <span id="qvSizeName">' + escapeHtml(qv.size) + '</span></p><div class="sizes">' +
              p.sizes.map((s) => '<button type="button" class="size' + (s === qv.size ? ' is-active' : '') + '" data-qv-size="' + escapeHtml(s) + '" aria-pressed="' + (s === qv.size) + '">' + escapeHtml(s) + '</button>').join('') +
              '</div></div>'
            : '') +
          '<div class="qv__row"><p class="qv__label">Quantity</p>' +
            '<div class="qty"><button type="button" data-qv-qty="-1" aria-label="Decrease quantity"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>' +
            '<span id="qvQty">1</span>' +
            '<button type="button" data-qv-qty="1" aria-label="Increase quantity"><i class="fa-solid fa-plus" aria-hidden="true"></i></button></div>' +
          '</div>' +
          '<div class="qv__actions">' +
            '<button type="button" class="btn btn--primary" data-qv-add>Add to bag <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i></button>' +
            '<button type="button" class="btn btn--ghost" data-wish="' + p.id + '" data-wishname="' + escapeHtml(p.name) + '" aria-pressed="' + wished + '">' +
              '<i class="' + (wished ? 'fa-solid' : 'fa-regular') + ' fa-heart" aria-hidden="true"></i>' + (wished ? 'Saved' : 'Save') +
            '</button>' +
          '</div>' +
          '<a class="qv__link" href="#/product/' + p.id + '">View full details <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' +
          '<p class="qv__perks"><span><i class="fa-solid fa-truck-fast" aria-hidden="true"></i> Free shipping over ₹1,499</span><span><i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 30-day returns</span></p>' +
        '</div>' +
      '</div>';
    openModal(html);
  }

  /* ---------------------------------------------------------------------
     10. Product detail page
  --------------------------------------------------------------------- */
  const pdp = { id: null, size: '', color: '', qty: 1, imgIndex: 0 };

  function renderPDP(id) {
    const p = getProduct(id);
    const root = $('#productView');
    if (!p || !root) return;
    pdp.id = id;
    pdp.size = defaultSize(p);
    pdp.color = defaultColor(p);
    pdp.qty = 1;
    pdp.imgIndex = 0;

    $('#productCrumbCat').textContent = p.category;
    $('#productCrumbCat').setAttribute('href', '#/shop?cat=' + encodeURIComponent(p.category));
    $('#productCrumbName').textContent = p.name;

    const wished = state.wishlist.includes(id);
    const badgeRow = p.badge
      ? '<div class="pdp__badges"><span class="pcard__badge' + (p.badgeType ? ' pcard__badge--' + p.badgeType : '') + '">' + escapeHtml(p.badge) + '</span>' +
        (pct(p) >= 30 ? '<span class="pcard__badge pcard__badge--save">' + pct(p) + '% off</span>' : '') + '</div>'
      : (pct(p) >= 30 ? '<div class="pdp__badges"><span class="pcard__badge pcard__badge--save">' + pct(p) + '% off</span></div>' : '');

    const entries = galleryEntries(p);
    const startIndex = entries.findIndex((entry) => entry.color === pdp.color);
    pdp.imgIndex = startIndex > -1 ? startIndex : 0;

    root.innerHTML =
      '<div class="gallery">' +
        '<div class="gallery__main" id="galleryMain">' +
          '<img id="galleryImg" src="' + imgSrc(entries[pdp.imgIndex] ? entries[pdp.imgIndex].src : '', 900) + '" alt="' + escapeHtml(p.name) + '" width="900" height="1024">' +
          '<div class="gallery__badges">' + badgeRow + '</div>' +
          '<button type="button" class="gallery__wish' + (wished ? ' is-active' : '') + '" data-wish="' + p.id + '" data-wishname="' + escapeHtml(p.name) + '" aria-pressed="' + wished + '">' +
            '<i class="' + (wished ? 'fa-solid' : 'fa-regular') + ' fa-heart" aria-hidden="true"></i>' +
          '</button>' +
          '<span class="gallery__zoom-hint"><i class="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i> Hover to zoom</span>' +
        '</div>' +
        '<div class="gallery__thumbs">' +
          entries.map((entry, i) =>
            '<button type="button" class="gallery__thumb' + (i === pdp.imgIndex ? ' is-active' : '') + '" data-thumb="' + i + '" aria-label="View ' + escapeHtml(entry.color) + ' image ' + (i + 1) + ' of ' + entries.length + '">' +
              '<img src="' + imgSrc(entry.src, 240) + '" alt="" aria-hidden="true" loading="lazy" width="240" height="240">' +
            '</button>'
          ).join('') +
        '</div>' +
      '</div>' +
      '<div class="pdp__info">' +
        '<p class="eyebrow" style="margin-bottom:0"><span class="eyebrow__dot" aria-hidden="true"></span> ' + p.category + ' · PNF Professional Make-up ' + (p.badge ? escapeHtml(p.badge) : 'Original') + '</p>' +
        '<h1 class="pdp__title" id="productTitle">' + escapeHtml(p.name) + '</h1>' +
        '<div class="pdp__rating">' + starMarkup(p.rating) + '<b>' + p.rating.toFixed(1) + '</b><span>(' + p.reviews + ' reviews)</span><span class="dot" aria-hidden="true"></span>' +
          '<a href="#reviews">' + (p.sold > 999 ? (Math.round(p.sold / 100) / 10) + 'k' : p.sold) + ' sold</a></div>' +
        '<div class="pdp__price-row"><span class="pdp__price" id="pdpPrice">' + money(unitPrice(p, pdp.size)) + '</span>' +
          '<s class="pdp__mrp" id="pdpMrp">' + money(unitMrp(p, pdp.size)) + '</s><span class="pdp__off" id="pdpOff">Save ' + money(Math.max(0, unitMrp(p, pdp.size) - unitPrice(p, pdp.size))) + ' (' + Math.round(((unitMrp(p, pdp.size) - unitPrice(p, pdp.size)) / unitMrp(p, pdp.size)) * 100) + '%)</span></div>' +
        '<p class="pdp__tax">Inclusive of all taxes · ' + (p.delivery > 0 ? 'Delivery ' + money(p.delivery) : 'Free shipping over ' + money(FREE_SHIPPING)) + '</p>' +
        '<p class="pdp__desc">' + escapeHtml(p.story) + '</p>' +
        (p.colors && p.colors.length
          ? '<div class="pdp__block"><p class="pdp__label">Colour <span id="pdpColorName">' + escapeHtml(pdp.color) + '</span></p>' +
            '<div class="swatches">' + p.colors.map((c) =>
              '<button type="button" class="swatch' + (c.n === pdp.color ? ' is-active' : '') + '" style="background:' + c.h + '" data-color="' + escapeHtml(c.n) + '" aria-label="Colour ' + escapeHtml(c.n) + '" aria-pressed="' + (c.n === pdp.color) + '"></button>'
            ).join('') + '</div></div>'
          : '') +
        (p.sizes && p.sizes.length
          ? '<div class="pdp__block"><p class="pdp__label">Size <span id="pdpSizeName">' + escapeHtml(pdp.size) + '</span>' +
            '<button type="button" data-info="size-guide">Size guide</button></p>' +
            '<div class="sizes">' + p.sizes.map((s) =>
              '<button type="button" class="size' + (s === pdp.size ? ' is-active' : '') + '" data-size="' + escapeHtml(s) + '" aria-pressed="' + (s === pdp.size) + '">' + escapeHtml(s) + '</button>'
            ).join('') + '</div></div>'
          : '') +
        '<div class="pdp__block"><p class="pdp__label">Quantity</p>' +
          '<div class="qty"><button type="button" data-pdp-qty="-1" aria-label="Decrease quantity"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>' +
          '<span id="pdpQty" aria-live="polite">1</span>' +
          '<button type="button" data-pdp-qty="1" aria-label="Increase quantity"><i class="fa-solid fa-plus" aria-hidden="true"></i></button></div></div>' +
        '<div class="pdp__actions">' +
          '<button type="button" class="btn btn--primary btn--lg" data-pdp-add>Add to bag <i class="fa-solid fa-bag-shopping" aria-hidden="true"></i></button>' +
          '<button type="button" class="btn btn--dark btn--lg" data-pdp-buy>Buy it now</button>' +
        '</div>' +
        '<div class="pdp__meta">' +
          '<span><i class="fa-solid fa-truck-fast" aria-hidden="true"></i> Free shipping over ₹1,499</span>' +
          '<span><i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 30-day easy returns</span>' +
          '<span><i class="fa-solid fa-money-bill-wave" aria-hidden="true"></i> Cash on delivery</span>' +
        '</div>' +
        '<div class="pdp__accordion">' +
          '<details open><summary>Product details <i class="fa-solid fa-plus" aria-hidden="true"></i></summary>' +
            '<p>' + escapeHtml(p.story) + ' Category: ' + p.category + '. SKU: ' + p.id.toUpperCase() + '.</p></details>' +
          '<details><summary>Shipping &amp; returns <i class="fa-solid fa-plus" aria-hidden="true"></i></summary>' +
            '<p>Dispatched within 48 hours. Delivery in 2–4 business days for metros, 4–7 days elsewhere. Free returns within 30 days of delivery — items must be unworn with tags attached.</p></details>' +
          '<details><summary>Care instructions <i class="fa-solid fa-plus" aria-hidden="true"></i></summary>' +
            '<p>Machine wash cold inside out, do not bleach, tumble dry low. For fragrance and accessories, store away from direct sunlight.</p></details>' +
        '</div>' +
      '</div>';

    /* Gallery interactions — image choice also sets the colour */
    const main = $('#galleryMain');
    const mainImg = $('#galleryImg');
    const setActiveColor = (name) => {
      pdp.color = name;
      $$('[data-color]', root).forEach((b) => {
        const on = b.dataset.color === name;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      const label = $('#pdpColorName');
      if (label) label.textContent = name;
    };
    const updatePdpPrice = () => {
      const price = unitPrice(p, pdp.size);
      const mrp = unitMrp(p, pdp.size);
      const priceEl = $('#pdpPrice');
      const mrpEl = $('#pdpMrp');
      const offEl = $('#pdpOff');
      if (priceEl) priceEl.textContent = money(price);
      if (mrpEl) {
        mrpEl.textContent = money(mrp);
        mrpEl.hidden = mrp <= price;
      }
      if (offEl) {
        const off = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
        offEl.hidden = off <= 0;
        offEl.textContent = 'Save ' + money(Math.max(0, mrp - price)) + ' (' + off + '%)';
      }
    };
    const showEntry = (index) => {
      const entry = entries[index] || entries[0];
      if (!entry) return;
      pdp.imgIndex = entries.indexOf(entry);
      if (mainImg) {
        mainImg.src = imgSrc(entry.src, 900);
        mainImg.alt = p.name + ' — ' + entry.color;
      }
      $$('[data-thumb]', root).forEach((b) => {
        b.classList.toggle('is-active', Number(b.dataset.thumb) === pdp.imgIndex);
      });
      if (entry.color) setActiveColor(entry.color);
    };
    $$('[data-thumb]', root).forEach((btn) => {
      btn.addEventListener('click', () => showEntry(Number(btn.dataset.thumb)));
    });
    updatePdpPrice();
    if (main && mainImg && window.matchMedia('(hover: hover)').matches) {
      main.addEventListener('mouseenter', () => main.classList.add('is-zooming'));
      main.addEventListener('mouseleave', () => {
        main.classList.remove('is-zooming');
        mainImg.style.transformOrigin = 'center';
      });
      main.addEventListener('mousemove', (e) => {
        const rect = main.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        mainImg.style.transformOrigin = x + '% ' + y + '%';
      });
    }

    /* Colours — switching colour switches the gallery */
    $$('[data-color]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        setActiveColor(btn.dataset.color);
        const first = entries.findIndex((entry) => entry.color === pdp.color);
        if (first > -1) showEntry(first);
      });
    });

    /* Sizes */
    $$('[data-size]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        pdp.size = btn.dataset.size;
        $$('[data-size]', root).forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        const label = $('#pdpSizeName');
        if (label) label.textContent = pdp.size;
        updatePdpPrice();
      });
    });

    /* Quantity */
    const qtyEl = $('#pdpQty');
    $$('[data-pdp-qty]', root).forEach((btn) => {
      btn.addEventListener('click', () => {
        pdp.qty = clamp(pdp.qty + Number(btn.dataset.pdpQty), 1, MAX_QTY);
        qtyEl.textContent = pdp.qty;
      });
    });

    /* Add / buy */
    const addBtn = $('[data-pdp-add]', root);
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        addToCart(p.id, pdp.qty, pdp.size, pdp.color);
      });
    }
    const buyBtn = $('[data-pdp-buy]', root);
    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        /* Buy it now checks out only this item; the bag is left untouched. */
        const product = getProduct(p.id);
        if (!product) {
          toast('This piece is unavailable right now. Please try another.', { warn: true });
          return;
        }
        const size = pdp.size || defaultSize(product);
        const color = pdp.color || defaultColor(product);
        state.directItem = {
          key: cartKey(product.id, size, color) + '|now',
          id: product.id,
          qty: clamp(Number(pdp.qty) || 1, 1, MAX_QTY),
          size: size,
          color: color
        };
        store.set('directItem', state.directItem);
        navigate('#/checkout');
      });
    }


    syncWishlistButtons();
    renderRelated(p);
  }

  function renderRelated(p) {
    const grid = $('#relatedGrid');
    if (!grid) return;
    const same = PRODUCTS.filter((item) => item.category === p.category && item.id !== p.id);
    const others = PRODUCTS.filter((item) => item.category !== p.category && item.id !== p.id);
    const list = same.concat(others).slice(0, 4);
    renderProducts(grid, list, {});
  }

  /* ---------------------------------------------------------------------
     11. Shop view: filters, sorting, search results
  --------------------------------------------------------------------- */
  function readShopParams(params) {
    state.filters = {
      cats: [],
      maxPrice: 5000,
      rating: false,
      sale: false,
      q: (params.get('q') || '').trim(),
      collection: (params.get('collection') || '').trim()
    };
    const cat = params.get('cat');
    if (cat) {
      cat.split(',').forEach((c) => {
        const match = storefrontCategories().find((x) => x.toLowerCase() === c.trim().toLowerCase());
        if (match && !state.filters.cats.includes(match)) state.filters.cats.push(match);
      });
    }
    state.sort = params.get('sort') || 'featured';
    const sortSelect = $('#sortSelect');
    if (sortSelect) {
      const allowed = Array.from(sortSelect.options).map((o) => o.value);
      if (!allowed.includes(state.sort)) state.sort = 'featured';
      sortSelect.value = state.sort;
    }
    const range = $('#priceRange');
    if (range) range.value = state.filters.maxPrice;
    syncFilterInputs();
  }

  function renderCategoryFilters() {
    const wrap = $('#categoryFilters');
    if (!wrap) return;
    const list = storefrontCategories();
    wrap.innerHTML = list.length
      ? list.map((name) => {
          const count = PRODUCTS.filter((p) => p.category === name).length;
          return '<label class="check"><input type="checkbox" name="category" value="' + escapeHtml(name) + '">' +
            '<span>' + escapeHtml(name) + '</span><small>' + count + '</small></label>';
        }).join('')
      : '<p>No categories yet.</p>';
  }

  function syncFilterInputs() {
    renderCategoryFilters();
    $$('#categoryFilters input').forEach((input) => {
      input.checked = state.filters.cats.includes(input.value);
    });
    const rating = $('#ratingFilter');
    if (rating) rating.checked = state.filters.rating;
    const sale = $('#dealFilter');
    if (sale) sale.checked = state.filters.sale;
    const range = $('#priceRange');
    if (range) range.value = state.filters.maxPrice;
    const output = $('#priceOutput');
    if (output) output.textContent = money(state.filters.maxPrice);

  }

  function filteredProducts() {
    let list = PRODUCTS.slice();
    const f = state.filters;
    if (f.collection) {
      const category = categories.find((c) => c.id === f.collection);
      const collection = category ? null : findCollection(f.collection);
      const ids = category ? categoryProductIds(category) : (collection ? collection.productIds : []);
      list = list.filter((p) => ids.includes(p.id));
    }
    if (f.cats.length) list = list.filter((p) => f.cats.includes(p.category));
    if (f.maxPrice < 5000) list = list.filter((p) => p.price <= f.maxPrice);
    if (f.rating) list = list.filter((p) => p.rating >= 4.5);
    if (f.sale) list = list.filter((p) => p.mrp > p.price);
    if (f.q) {
      const q = f.q.toLowerCase();
      list = list.filter((p) =>
        (p.name + ' ' + p.category + ' ' + p.desc + ' ' + p.colors.map((c) => c.n).join(' ')).toLowerCase().includes(q)
      );
    }
    switch (state.sort) {
      case 'new': list.sort((a, b) => a.createdAt - b.createdAt); break;
      case 'popular': list.sort((a, b) => b.sold - a.sold); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'discount': list.sort((a, b) => pct(b) - pct(a)); break;
      default: break;
    }
    return list;
  }

  function renderShop() {
    const grid = $('#shopGrid');
    if (!grid) return;
    const list = filteredProducts();
    const f = state.filters;

    const title = $('#shopTitle');
    const crumb = $('#shopCrumb');
    if (title) {
      if (f.q) title.textContent = 'Results for “' + f.q + '”';
      else if (f.collection) {
        const chosen = categories.find((c) => c.id === f.collection) || findCollection(f.collection);
        title.textContent = chosen ? chosen.name : 'Shop all';
      }
      else if (f.cats.length === 1) title.textContent = f.cats[0];
      else if (f.cats.length > 1) title.textContent = 'Filtered edit';
      else title.textContent = 'Shop all';
    }
    if (crumb) crumb.textContent = title ? title.textContent : 'Shop';
    const countEl = $('#shopCount');
    if (countEl) countEl.textContent = list.length + (list.length === 1 ? ' product' : ' products');

    syncFilterInputs();
    renderActiveFilters();

    if (!list.length) {
      const emptyCatalog = !PRODUCTS.length;
      grid.innerHTML =
        '<div class="empty" style="grid-column:1/-1">' +
          '<span class="empty__icon"><i class="fa-solid ' + (emptyCatalog ? 'fa-box-open' : 'fa-magnifying-glass') + '" aria-hidden="true"></i></span>' +
          '<h3>' + (emptyCatalog ? 'No products yet' : 'Nothing matches that yet') + '</h3>' +
          '<p>' + (emptyCatalog ? 'New pieces will show here as soon as they are added.' : 'Try a different category, widen your price range or clear the filters.') + '</p>' +
          (emptyCatalog ? '' : '<button type="button" class="btn btn--primary" data-clear-all>Clear all filters</button>') +
        '</div>';
      grid.dataset.ready = '1';
      return;
    }

    renderProducts(grid, list, {});
  }

  function renderActiveFilters() {
    const wrap = $('#activeFilters');
    if (!wrap) return;
    const f = state.filters;
    const chips = [];
    f.cats.forEach((c) => chips.push('<span class="filter-chip">' + c + ' <button type="button" data-clear="cat:' + c + '" aria-label="Remove ' + c + ' filter"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></span>'));
    if (f.maxPrice < 5000) chips.push('<span class="filter-chip">Under ' + money(f.maxPrice) + ' <button type="button" data-clear="price" aria-label="Remove price filter"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></span>');
    if (f.rating) chips.push('<span class="filter-chip">4.5+ rated <button type="button" data-clear="rating" aria-label="Remove rating filter"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></span>');
    if (f.sale) chips.push('<span class="filter-chip">On sale <button type="button" data-clear="sale" aria-label="Remove sale filter"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></span>');
    if (f.q) chips.push('<span class="filter-chip">“' + escapeHtml(f.q) + '” <button type="button" data-clear="q" aria-label="Clear search"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></span>');
    wrap.innerHTML = chips.join('');
  }

  function clearAllFilters() {
    state.filters = { cats: [], maxPrice: 5000, rating: false, sale: false, q: '' };
    state.sort = 'featured';
    const sortSelect = $('#sortSelect');
    if (sortSelect) sortSelect.value = 'featured';
    syncFilterInputs();
    renderShop();
  }

  /* ---------------------------------------------------------------------
     12. Search
  --------------------------------------------------------------------- */
  function searchMatches(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) =>
      (p.name + ' ' + p.category + ' ' + p.desc + ' ' + p.badge).toLowerCase().includes(q)
    ).sort((a, b) => {
      const aName = a.name.toLowerCase().indexOf(q);
      const bName = b.name.toLowerCase().indexOf(q);
      return (aName === -1 ? 99 : aName) - (bName === -1 ? 99 : bName);
    });
  }

  function suggestionMarkup(query, panel) {
    const matches = searchMatches(query).slice(0, 5);
    if (!matches.length) {
      return '<p class="search__empty">No matches for “' + escapeHtml(query) + '”. Try “lipstick”, “serum” or “kajal”.</p>';
    }
    return '<p class="search__label">Products</p>' +
      matches.map((p) =>
        '<button type="button" class="search-result" role="option" data-search-id="' + p.id + '">' +
          '<img src="' + imgUrl(p, 0, 120) + '" alt="" aria-hidden="true" loading="lazy" width="60" height="60">' +
          '<span class="search-result__body"><span class="search-result__name">' + escapeHtml(p.name) + '</span>' +
          '<span class="search-result__meta">' + p.category + ' · ' + money(p.price) + '</span></span>' +
          '<span class="search-result__price">' + p.rating.toFixed(1) + ' ★</span>' +
        '</button>'
      ).join('') +
      '<button type="button" class="search-result search-result--all" data-search-all="' + escapeHtml(query) + '">' +
        '<span>See all results for “' + escapeHtml(query) + '”</span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i>' +
      '</button>';
  }

  function setupSearch(inputSelector, panelSelector) {
    const input = $(inputSelector);
    const panel = $(panelSelector);
    if (!input || !panel) return;

    const update = debounce(() => {
      const value = input.value.trim();
      if (!value) {
        panel.hidden = true;
        input.setAttribute('aria-expanded', 'false');
        return;
      }
      panel.innerHTML = suggestionMarkup(value, panel);
      panel.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    }, 140);

    input.addEventListener('input', update);
    input.addEventListener('focus', () => {
      if (input.value.trim()) update();
    });
    input.addEventListener('keydown', (e) => {
      const items = $$('.search-result', panel);
      const active = panel.querySelector('.search-result.is-active');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (!items.length) return;
        e.preventDefault();
        let index = items.indexOf(active);
        index = e.key === 'ArrowDown' ? index + 1 : index - 1;
        if (index < 0) index = items.length - 1;
        if (index >= items.length) index = 0;
        items.forEach((el) => el.classList.remove('is-active'));
        items[index].classList.add('is-active');
        items[index].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        if (active) {
          e.preventDefault();
          if (active.dataset.searchId) navigate('#/product/' + active.dataset.searchId);
          else submitSearch(active.dataset.searchAll);
        }
      } else if (e.key === 'Escape') {
        panel.hidden = true;
        input.setAttribute('aria-expanded', 'false');
      }
    });

    const form = input.closest('form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        submitSearch(input.value);
      });
    }
  }

  function submitSearch(query) {
    const q = String(query || '').trim();
    if (!q) {
      const input = $('#searchInput') || $('#searchInputMobile');
      if (input) input.focus();
      return;
    }
    closeSearchPanels();
    navigate('#/shop?q=' + encodeURIComponent(q));
  }

  /* ---------------------------------------------------------------------
     13. Checkout & order
  --------------------------------------------------------------------- */
  function renderCheckoutSummary() {
    const wrap = $('#checkoutItems');
    if (!wrap) return;
    const items = checkoutItems();
    const totals = cartTotals(items);
    if (!items.length) {
      wrap.innerHTML = '<p style="font-family:var(--font-alt);font-size:.84rem;color:var(--muted)">Your bag is empty.</p>';
    } else {
      wrap.innerHTML = items.map((item) => {
        const p = getProduct(item.id);
        if (!p) return '';
        const variant = [item.size, item.color].filter(Boolean).join(' · ');
        return '<div class="summary-item">' +
          '<div class="summary-item__media"><img src="' + imgUrl(p, 0, 140) + '" alt="" aria-hidden="true" loading="lazy" width="70" height="84"><span>' + item.qty + '</span></div>' +
          '<div class="summary-item__body"><span class="summary-item__name">' + escapeHtml(p.name) + '</span>' +
          (variant ? '<span class="summary-item__meta">' + escapeHtml(variant) + '</span>' : '') + '</div>' +
          '<span class="summary-item__price">' + money(unitPrice(p, item.size) * item.qty) + '</span>' +
        '</div>';
      }).join('');
    }
    setMoney('#coSubtotal', totals.subtotal);
    setMoney('#coSavings', totals.savings);
    setMoney('#coDelivery', totals.delivery === 0 ? 'Free' : money(totals.delivery));
    setMoney('#coTotal', totals.total);
    const place = $('#placeOrder');
    if (place) {
      place.disabled = items.length === 0;
      place.innerHTML = 'Place order · ' + money(totals.total) + ' <i class="fa-solid fa-lock" aria-hidden="true"></i>';
    }
  }


  const checkoutRules = {
    fullName: (v) => (v.trim().length >= 3 ? '' : 'Please enter your full name'),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email address'),
    phone: (v) => (/^[6-9]\d{9}$/.test(v.replace(/\s|-/g, '')) ? '' : 'Enter a valid 10-digit mobile number'),
    address: (v) => (v.trim().length >= 10 ? '' : 'Add your building, street and area'),
    city: (v) => (v.trim().length >= 2 ? '' : 'Enter your city'),
    state: (v) => (v ? '' : 'Select your state'),
    pincode: (v) => (/^\d{6}$/.test(v.trim()) ? '' : 'Enter a valid 6-digit PIN code')
  };

  function setFieldError(name, message) {
    const input = $('#checkoutForm [name="' + name + '"]');
    const error = $('#err-' + name);
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (error) error.textContent = message;
  }

  const CHECKOUT_FIELD_LABELS = {
    fullName: 'full name', email: 'email address', phone: 'mobile number',
    address: 'address', city: 'city', state: 'state', pincode: 'PIN code'
  };

  function setCheckoutError(message) {
    const el = $('#checkoutError');
    if (!el) return;
    el.textContent = message || '';
    el.hidden = !message;
  }

  function validateCheckout() {
    let firstInvalid = null;
    const failed = [];
    Object.keys(checkoutRules).forEach((name) => {
      const input = $('#checkoutForm [name="' + name + '"]');
      if (!input) return;
      const message = checkoutRules[name](input.value || '');
      setFieldError(name, message);
      if (!message) return;
      failed.push(CHECKOUT_FIELD_LABELS[name] || name);
      if (!firstInvalid) firstInvalid = input;
    });
    return firstInvalid ? { input: firstInvalid, failed: failed } : null;
  }


  function makeOrderId() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let id = '';
    for (let i = 0; i < 6; i++) id += chars.charAt(Math.floor(Math.random() * chars.length));
    return 'PNF-' + id;
  }

  /* ---- Current location for checkout ---- */
  let checkoutCoords = null;

  function mapLink(lat, lng) {
    return 'https://www.google.com/maps/search/?api=1&query=' + lat + ',' + lng;
  }

  function fillCheckoutFromAddress(a) {
    const form = $('#checkoutForm');
    if (!form || !a) return;
    const setIfEmpty = (name, value) => {
      const el = form.querySelector('[name="' + name + '"]');
      if (!el || !value) return;
      if (el.value && String(el.value).trim()) return;
      el.value = value;
      el.dispatchEvent(new Event('input', { bubbles: true }));
    };
    const street = [a.house_number, a.road, a.suburb || a.neighbourhood || a.quarter].filter(Boolean).join(', ');
    const fallbackLine = a.display_name ? String(a.display_name).split(',').slice(0, 3).join(',').trim() : '';
    setIfEmpty('address', street || fallbackLine);
    setIfEmpty('landmark', a.suburb || a.neighbourhood || '');
    setIfEmpty('city', a.city || a.town || a.village || a.state_district || a.county || '');
    const pin = String(a.postcode || '').replace(/\D/g, '').slice(0, 6);
    if (pin.length === 6) setIfEmpty('pincode', pin);
    const select = form.querySelector('[name="state"]');
    const stateName = String(a.state || '').toLowerCase();
    if (select && !select.value && stateName) {
      const match = Array.from(select.options).find((o) => o.value && (o.value.toLowerCase() === stateName || stateName.indexOf(o.value.toLowerCase()) === 0));
      if (match) {
        select.value = match.value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
  }

  async function reverseGeocode(lat, lng) {
    try {
      const res = await fetch('https://nominatim.openstreetmap.org/reverse?format=jsonv2&addressdetails=1&lat=' + lat + '&lon=' + lng, { headers: { Accept: 'application/json' } });
      if (res.ok) {
        const data = await res.json();
        if (data && data.address) return data.address;
      }
    } catch (err) {
      /* fall through to the backup provider */
    }
    try {
      const res = await fetch('https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=' + lat + '&longitude=' + lng + '&localityLanguage=en');
      if (!res.ok) return null;
      const d = await res.json();
      return {
        road: d.locality || '',
        city: d.city || d.locality || '',
        state: d.principalSubdivision || '',
        postcode: d.postcode || ''
      };
    } catch (err) {
      return null;
    }
  }

  function renderGeoStatus(lat, lng, addr) {
    const status = $('#geoStatus');
    if (!status) return;
    status.classList.remove('is-error');
    const label = addr ? 'Location added — please check the address above.' : 'Location captured — the map link will be saved with your order.';
    status.innerHTML = escapeHtml(label) + ' <a href="' + mapLink(lat, lng) + '" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>';
  }

  function useCurrentLocation() {
    const status = $('#geoStatus');
    const btn = $('#useLocation');
    if (!navigator.geolocation) {
      if (status) { status.classList.add('is-error'); status.textContent = 'This browser cannot share your location — type the address instead.'; }
      return;
    }
    if (status) { status.classList.remove('is-error'); status.textContent = 'Getting your location…'; }
    if (btn) btn.disabled = true;
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const lat = Number(pos.coords.latitude.toFixed(6));
      const lng = Number(pos.coords.longitude.toFixed(6));
      checkoutCoords = { lat: lat, lng: lng };
      const addr = await reverseGeocode(lat, lng);
      if (addr) fillCheckoutFromAddress(addr);
      renderGeoStatus(lat, lng, addr);
      if (btn) btn.disabled = false;
      toast('Location added to your address.');
    }, (err) => {
      if (status) {
        status.classList.add('is-error');
        status.textContent = err && err.code === 1
          ? 'Location permission blocked. Allow it in your browser settings, or type the address.'
          : 'Could not get your location. Please type the address.';
      }
      if (btn) btn.disabled = false;
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
  }

  /* ---- WhatsApp order hand-off ---- */
  const WHATSAPP_NUMBER = '919614695569';

  function whatsappOrderMessage(order) {
    const t = order.totals || {};
    const rows = (order.items || []).map((it, i) => {
      const variant = [it.size, it.color].filter(Boolean).join(' / ');
      return (i + 1) + '. ' + it.name + (variant ? ' (' + variant + ')' : '') +
        '\n   Qty: ' + it.qty + ' x ' + money(it.price) + ' = ' + money(it.price * it.qty);
    });
    const parts = [
      '*NEW ORDER - PNF Professional Make-up*',
      '',
      '*Order ID:* ' + order.id,
      '*Placed:* ' + order.placedAt,
      '*Payment:* ' + order.payment,
      '*Expected delivery:* ' + order.eta,
      '',
      '*Customer details*',
      'Name: ' + order.name,
      'Phone: +91 ' + order.phone,
      'Email: ' + order.email,
      '',
      '*Delivery address*',
      order.address,
      order.landmark ? 'Landmark: ' + order.landmark : '',
      order.city + ', ' + order.state + ' - ' + order.pincode,
      order.location && order.location.mapUrl ? 'Current location (Google Maps): ' + order.location.mapUrl : '',
      '',
      '*Order items (' + (order.items || []).length + ')*',
      rows.join('\n'),
      '',
      '*Order summary*',
      'Subtotal: ' + money(t.subtotal),
      'You save: ' + money(t.savings),
      'Delivery: ' + (Number(t.delivery) === 0 ? 'Free' : money(t.delivery)),
      '*Total payable: ' + money(t.total) + '*',
      '',
      'Please confirm my order and share the next steps. Thank you!'
    ];
    return parts.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  }

  function openOrderWhatsApp(order) {
    if (!order) return;
    const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(whatsappOrderMessage(order));
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    else window.location.href = url;
  }

  function placeOrder(event) {
    if (event && typeof event.preventDefault === 'function') event.preventDefault();
    const items = checkoutItems();
    if (!items.length) {
      toast('Your bag is empty — add something first.', { warn: true });
      navigate('#/shop');
      return;
    }
    setCheckoutError('');
    const invalid = validateCheckout();
    if (invalid) {
      const extra = invalid.failed.length - 3;
      setCheckoutError('Please complete these details before placing the order: ' +
        invalid.failed.slice(0, 3).join(', ') +
        (extra > 0 ? ' and ' + extra + ' more field' + (extra === 1 ? '' : 's') : '') + '.');
      toast('Please check the highlighted details.', { warn: true });
      const summary = $('#checkoutError');
      if (summary) summary.scrollIntoView({ behavior: 'smooth', block: 'center' });
      invalid.input.focus({ preventScroll: true });
      return;
    }
    const buyingNow = !!(state.directItem && getProduct(state.directItem.id));
    const data = new FormData($('#checkoutForm'));
    const totals = cartTotals(items);
    const eta = new Date();
    eta.setDate(eta.getDate() + 4);
    const order = {
      id: makeOrderId(),
      name: String(data.get('fullName') || '').trim(),
      email: String(data.get('email') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      address: String(data.get('address') || '').trim(),
      landmark: String(data.get('landmark') || '').trim(),
      city: String(data.get('city') || '').trim(),
      state: String(data.get('state') || '').trim(),
      pincode: String(data.get('pincode') || '').trim(),
      payment: data.get('payment') === 'online' ? 'Online payment (demo)' : 'Cash on delivery',
      items: items.map((item) => {
        const p = getProduct(item.id);
        return { id: item.id, name: p ? p.name : 'Item', qty: item.qty, size: item.size || '', color: item.color || '', price: p ? unitPrice(p, item.size) : 0 };
      }),
      totals,
      eta: eta.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }),
      placedAt: new Date().toLocaleString('en-IN'),
      location: checkoutCoords
        ? { lat: checkoutCoords.lat, lng: checkoutCoords.lng, mapUrl: mapLink(checkoutCoords.lat, checkoutCoords.lng) }
        : null
    };
    /* A buy-now order never empties the bag; a bag checkout does. */
    if (!buyingNow) state.cart = [];
    clearDirectItem();
    setCheckoutError('');
    saveCart();
    updateBadges();
    openOrderWhatsApp(order);
    navigate('#/');
    toast('Order placed — WhatsApp is opening with your details, ' + order.name.split(' ')[0] + '!');
  }

  /* ---------------------------------------------------------------------
     14. Info modal for footer pages
  --------------------------------------------------------------------- */
  function openInfoModal(key) {
    const info = INFO[key];
    if (!info) {
      toast('This page is not available in the demo store.', { warn: true });
      return;
    }
    const html =
      '<button type="button" class="modal__close" data-close-modal aria-label="Close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>' +
      '<div style="padding:clamp(22px,4vw,40px);max-width:620px" id="quickViewTitle">' +
        '<p class="eyebrow" style="margin-bottom:10px"><span class="eyebrow__dot" aria-hidden="true"></span> PNF Professional Make-up help</p>' +
        '<h2 style="font-size:clamp(1.6rem,1.2rem+1.4vw,2.1rem);margin-bottom:14px">' + escapeHtml(info.title) + '</h2>' +
        '<div style="display:grid;gap:11px">' + info.body.map((p) => '<p style="font-family:var(--font-alt);font-size:.9rem;color:var(--ink-2);line-height:1.65">' + escapeHtml(p) + '</p>').join('') + '</div>' +
        '<div style="margin-top:22px;display:flex;flex-wrap:wrap;gap:10px">' +
          '<a class="btn btn--primary" href="#/shop">Shop the collection <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>' +
          '<a class="btn btn--ghost" href="mailto:hello@pnfprofessional.in">Email us</a>' +
        '</div>' +
      '</div>';
    openModal(html);
  }

  /* ---------------------------------------------------------------------
     14b. SEO — per-view metadata and product structured data
  --------------------------------------------------------------------- */
  const SITE_URL = 'https://pnfprofessional.in/';
  const SEO_DEFAULT = {
    title: 'PNF Professional Make-up — Lipstick, Skincare, Makeup & Beauty Online Store India',
    description: 'Shop PNF Professional Make-up for lipstick, foundation, kajal, eyeshadow palettes, skincare serums and hair care. Salon-grade beauty products with free shipping over ₹1,499 and 30-day returns across India.',
    image: 'assets/beauty/palette.jpg'
  };

  function setHeadTag(selector, attr, value) {
    const el = document.head.querySelector(selector);
    if (el && value !== undefined && value !== null && value !== '') el.setAttribute(attr, value);
  }

  function updateSeo(options) {
    const o = options || {};
    const title = o.title || SEO_DEFAULT.title;
    const description = o.description || SEO_DEFAULT.description;
    const image = o.image || SEO_DEFAULT.image;
    const robots = o.robots || 'index, follow, max-image-preview:large';
    const shareUrl = o.path ? SITE_URL + '#' + o.path : SITE_URL;
    document.title = title;
    setHeadTag('meta[name="description"]', 'content', description);
    setHeadTag('meta[name="robots"]', 'content', robots);
    setHeadTag('link[rel="canonical"]', 'href', SITE_URL);
    setHeadTag('meta[property="og:title"]', 'content', title);
    setHeadTag('meta[property="og:description"]', 'content', description);
    setHeadTag('meta[property="og:url"]', 'content', shareUrl);
    setHeadTag('meta[property="og:type"]', 'content', o.type || 'website');
    setHeadTag('meta[property="og:image"]', 'content', image);
    setHeadTag('meta[name="twitter:title"]', 'content', title);
    setHeadTag('meta[name="twitter:description"]', 'content', description);
    setHeadTag('meta[name="twitter:image"]', 'content', image);
  }

  function setProductSchema(product) {
    let tag = document.getElementById('product-schema');
    if (!product) {
      if (tag) tag.remove();
      return;
    }
    if (!tag) {
      tag = document.createElement('script');
      tag.type = 'application/ld+json';
      tag.id = 'product-schema';
      document.head.appendChild(tag);
    }
    const entries = galleryEntries(product);
    const images = entries.slice(0, 3).map((entry) => imgSrc(entry.src, 900));
    const size = defaultSize(product);
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      image: images,
      description: product.story || product.desc,
      sku: product.id.toUpperCase(),
      category: product.category,
      brand: { '@type': 'Brand', name: 'PNF Professional Make-up' },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'INR',
        price: String(unitPrice(product, size)),
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
        url: SITE_URL + '#/product/' + product.id,
        seller: { '@type': 'Organization', name: 'PNF Professional Make-up' }
      }
    };
    if (product.reviews > 0 && product.rating > 0) {
      data.aggregateRating = {
        '@type': 'AggregateRating',
        ratingValue: product.rating.toFixed(1),
        reviewCount: product.reviews
      };
    }
    tag.textContent = JSON.stringify(data);
  }

  /* ---------------------------------------------------------------------
     15. Router
  --------------------------------------------------------------------- */
  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, '');
    const parts = raw.split('?');
    return {
      path: parts[0].replace(/\/+$/, ''),
      params: new URLSearchParams(parts[1] || '')
    };
  }

  function showView(name) {
    views.forEach((v) => {
      const el = $('#view-' + v);
      if (el) el.hidden = v !== name;
    });
    $$('.tabbar__item').forEach((tab) => {
      tab.classList.toggle('is-active', tab.dataset.tab === name);
    });
  }

  function navigate(hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  }

  function route() {
    const { path, params } = parseRoute();
    closeAllOverlays(true);
    const seg = path.split('/').filter(Boolean);
    const section = seg[0] || '';

    if (!section) {
      updateSeo({ path: '' });
      setProductSchema(null);
      showView('home');
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    if (section === 'shop') {
      closeDrawers();
      readShopParams(params);
      showView('shop');
      updateSeo({
        title: 'Shop makeup, skincare & hair care — PNF Professional Make-up',
        description: 'Browse the full PNF Professional Make-up edit: lipstick, eyes, face and base, skincare and hair care. Filter by category, price and rating, with free shipping over ₹1,499.',
        path: '/shop'
      });
      setProductSchema(null);
      renderShop();
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    if (section === 'product') {
      const id = seg[1];
      const product = getProduct(id);
      if (!product) {
        /* Catalogue is still loading: keep the URL and let refreshStorefront open the PDP. */
        if (!catalogReady) {
          showView('home');
          return;
        }
        toast('That product no longer exists.', { warn: true });
        navigate('#/shop');
        return;
      }
      showView('product');
      updateSeo({
        title: product.name + ' — PNF Professional Make-up',
        description: (product.desc || product.story || 'Shop ' + product.name + ' at PNF Professional Make-up with free shipping over ₹1,499 and 30-day returns.').slice(0, 155),
        path: '/product/' + product.id,
        type: 'product',
        image: imgSrc((galleryEntries(product)[0] || {}).src, 1200)
      });
      setProductSchema(product);
      renderPDP(id);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    if (section === 'checkout') {
      if (!checkoutItems().length) {
        toast('Your bag is empty — let’s find something you love.', { warn: true });
        navigate('#/shop');
        return;
      }
      showView('checkout');
      updateSeo({ title: 'Secure checkout — PNF Professional Make-up', robots: 'noindex, follow', path: '/checkout' });
      setProductSchema(null);
      renderCheckoutSummary();
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    if (section === 'help') {
      updateSeo({ title: 'PNF Professional Make-up help & policies', robots: 'noindex, follow' });
      openInfoModal(seg[1] || 'faq');
      return;
    }

    /* In-page anchor on the home view */
    const target = document.getElementById(section);
    if (target) {
      showView('home');
      window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth', block: 'start' }), 40);
      return;
    }

    showView('home');
  }

  /* ---------------------------------------------------------------------
     16. Countdown, newsletter, misc UI
  --------------------------------------------------------------------- */
  function initCountdown() {
    const nodes = {
      days: $('#cd-days'), hours: $('#cd-hours'), mins: $('#cd-mins'), secs: $('#cd-secs')
    };
    if (!nodes.secs) return;
    let deadline = Number(store.get('flashDeadline', 0));
    if (!deadline || deadline < Date.now()) {
      deadline = Date.now() + 26 * 60 * 60 * 1000;
      store.set('flashDeadline', deadline);
    }
    let previous = '';
    const render = () => {
      const diff = Math.max(0, deadline - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      nodes.days.textContent = pad2(days);
      nodes.hours.textContent = pad2(hours);
      nodes.mins.textContent = pad2(mins);
      nodes.secs.textContent = pad2(secs);
      if (secs !== previous) {
        nodes.secs.classList.remove('is-tick');
        void nodes.secs.offsetWidth;
        nodes.secs.classList.add('is-tick');
        previous = secs;
      }
    };
    render();
    window.setInterval(render, 1000);
  }


  function initReveals() {
    const items = $$('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el) => observer.observe(el));
  }

  function initStickyHeader() {
    const header = $('#siteHeader');
    if (!header) return;
    const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initTabs() {
    const tabs = $('#trendTabs');
    if (!tabs) return;
    tabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-trend]');
      if (!btn) return;
      $$('[data-trend]', tabs).forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      trendFilter = btn.dataset.trend;
      renderHomeSection('obsessed');
    });
  }

  /* ---------------------------------------------------------------------
     17. Global events
  --------------------------------------------------------------------- */
  function bindEvents() {
    /* Header + menus */
    $('#menuToggle').addEventListener('click', () => {
      const menu = $('#mobileMenu');
      lastFocused = document.activeElement;
      lockDrawerState(null, false);
      closeDrawers();
      menu.classList.add('is-open');
      menu.setAttribute('aria-hidden', 'false');
      $('#menuToggle').setAttribute('aria-expanded', 'true');
      refreshScrim();
      setTimeout(() => $('#menuClose').focus({ preventScroll: true }), 220);
    });
    $('#menuClose').addEventListener('click', () => {
      closeMobileMenu();
      if (lastFocused) lastFocused.focus({ preventScroll: true });
    });

    $('#searchToggle').addEventListener('click', () => {
      const sheet = $('#searchSheet');
      const open = sheet.hidden;
      sheet.hidden = !open;
      $('#searchToggle').setAttribute('aria-expanded', String(open));
      if (open) {
        $('#searchInputMobile').focus();
      }
    });
    $('#searchSheetClose').addEventListener('click', () => {
      closeSearchPanels();
      $('#searchToggle').focus();
    });

    const menuCart = $('#menuCart');
    if (menuCart) menuCart.addEventListener('click', () => {
      closeMobileMenu(true);
      refreshScrim();
      openDrawer('cart');
    });
    $('#cartToggle').addEventListener('click', () => openDrawer('cart'));
    $('#wishlistToggle').addEventListener('click', () => openDrawer('wishlist'));

    $$('[data-close-drawer]').forEach((btn) => btn.addEventListener('click', () => closeDrawers()));
    $('#quickView').addEventListener('click', (e) => {
      if (e.target === $('#quickView') || e.target.closest('[data-close-modal]')) closeModal();
    });

    scrim.addEventListener('click', () => {
      closeDrawers();
      closeMobileMenu(true);
      closeFilters(true);
      if ($('#quickView').classList.contains('is-open')) closeModal();
      closeSearchPanels();
      refreshScrim();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (overlayElements().length) {
          closeDrawers();
          closeMobileMenu(true);
          closeFilters(true);
          if ($('#quickView').classList.contains('is-open')) closeModal();
          refreshScrim();
        }
        closeSearchPanels();
      }
      if (e.key === 'Tab') {
        const panel = $('.drawer.is-open, .modal.is-open, .mobile-menu.is-open, .filters.is-open');
        if (!panel) return;
        const focusables = $$('a[href], button:not([disabled]), input, select, textarea, summary, [tabindex]:not([tabindex="-1"])', panel)
          .filter((el) => el.offsetWidth > 0 || el.offsetHeight > 0);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
      /* "/" focuses search */
      if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) {
        e.preventDefault();
        if (window.matchMedia('(min-width: 900px)').matches) {
          $('#searchInput').focus();
        } else {
          const sheet = $('#searchSheet');
          sheet.hidden = false;
          $('#searchToggle').setAttribute('aria-expanded', 'true');
          $('#searchInputMobile').focus();
        }
      }
    });

    /* Entering checkout from the bag always checks out the whole bag, never a pending buy-now item. */
    const cartCheckout = $('#cartCheckout');
    if (cartCheckout) cartCheckout.addEventListener('click', clearDirectItem);
    /* Checkout form */
    const checkoutForm = $('#checkoutForm');
    checkoutForm.addEventListener('submit', placeOrder);
    const useLocation = $('#useLocation');
    if (useLocation) useLocation.addEventListener('click', useCurrentLocation);
    checkoutForm.addEventListener('input', (e) => {
      const name = e.target.name;
      if (checkoutRules[name]) {
        setCheckoutError('');
        const input = e.target;
        if (input.getAttribute('aria-invalid') === 'true') {
          setFieldError(name, checkoutRules[name](input.value || ''));
        }
      }
    });
    checkoutForm.addEventListener('change', (e) => {
      if (e.target.name === 'state') setFieldError('state', checkoutRules.state(e.target.value));
      if (e.target.name === 'phone') setFieldError('phone', checkoutRules.phone(e.target.value));
    });

    /* Shop filters */
    $('#sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderShop();
    });
    $('#categoryFilters').addEventListener('change', () => {
      state.filters.cats = $$('#categoryFilters input:checked').map((i) => i.value);
      renderShop();
    });
    $('#ratingFilter').addEventListener('change', (e) => {
      state.filters.rating = e.target.checked;
      renderShop();
    });
    $('#dealFilter').addEventListener('change', (e) => {
      state.filters.sale = e.target.checked;
      renderShop();
    });
    const applyPrice = debounce(() => renderShop(), 160);
    $('#priceRange').addEventListener('input', (e) => {
      state.filters.maxPrice = Number(e.target.value);
      $('#priceOutput').textContent = money(state.filters.maxPrice);
      applyPrice();
    });
    $('#clearFilters').addEventListener('click', clearAllFilters);
    $('#filterToggle').addEventListener('click', () => {
      const panel = $('#filterPanel');
      lastFocused = document.activeElement;
      panel.classList.add('is-open');
      $('#filterToggle').setAttribute('aria-expanded', 'true');
      refreshScrim();
      setTimeout(() => $('#filterClose').focus({ preventScroll: true }), 240);
    });
    $('#filterClose').addEventListener('click', () => {
      closeFilters();
      if (lastFocused) lastFocused.focus({ preventScroll: true });
    });
    $('#filterApply').addEventListener('click', () => {
      closeFilters();
      renderShop();
    });
    $('#activeFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-clear]');
      if (!btn) return;
      const value = btn.dataset.clear;
      if (value.startsWith('cat:')) {
        const cat = value.slice(4);
        state.filters.cats = state.filters.cats.filter((c) => c !== cat);
      } else if (value === 'price') {
        state.filters.maxPrice = 5000;
      } else if (value === 'rating') {
        state.filters.rating = false;
      } else if (value === 'sale') {
        state.filters.sale = false;
      } else if (value === 'q') {
        state.filters.q = '';
      }
      renderShop();
    });

    /* Delegated product actions */
    document.addEventListener('click', (e) => {
      const add = e.target.closest('[data-add]');
      if (add) {
        const p = getProduct(add.dataset.add);
        if (p) {
          if (!addToCart(p.id, 1, defaultSize(p), defaultColor(p))) return;
          add.classList.add('is-added');
          add.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>';
          setTimeout(() => {
            add.classList.remove('is-added');
            add.innerHTML = '<i class="fa-solid fa-plus" aria-hidden="true"></i>';
          }, 1200);
        }
        return;
      }
      const wish = e.target.closest('[data-wish]');
      if (wish) {
        e.preventDefault();
        toggleWishlist(wish.dataset.wish);
        return;
      }
      const quick = e.target.closest('[data-quick]');
      if (quick) {
        openQuickView(quick.dataset.quick);
        return;
      }
      const qtyBtn = e.target.closest('[data-qty]');
      if (qtyBtn) {
        changeQty(qtyBtn.dataset.key, Number(qtyBtn.dataset.qty));
        return;
      }
      const remove = e.target.closest('[data-remove]');
      if (remove) {
        removeFromCart(remove.dataset.remove);
        return;
      }
      const move = e.target.closest('[data-move]');
      if (move) {
        const p = getProduct(move.dataset.move);
        if (p) addToCart(p.id, 1, defaultSize(p), defaultColor(p));
        return;
      }
      const closeDrawerBtn = e.target.closest('[data-close-drawer]');
      if (closeDrawerBtn) {
        closeDrawers();
        refreshScrim();
        return;
      }
      const searchId = e.target.closest('[data-search-id]');
      if (searchId) {
        navigate('#/product/' + searchId.dataset.searchId);
        closeSearchPanels();
        return;
      }
      const searchAll = e.target.closest('[data-search-all]');
      if (searchAll) {
        submitSearch(searchAll.dataset.searchAll);
        return;
      }
      const clearAll = e.target.closest('[data-clear-all]');
      if (clearAll) {
        clearAllFilters();
        return;
      }
      const info = e.target.closest('[data-info]');
      if (info) {
        e.preventDefault();
        openInfoModal(info.dataset.info);
        return;
      }
      const infoLink = e.target.closest('a[href^="#/help/"]');
      if (infoLink) {
        e.preventDefault();
        openInfoModal(infoLink.getAttribute('href').replace('#/help/', ''));
        return;
      }
      /* Close mobile menu after choosing a link */
      if (e.target.closest('#mobileMenu a') && !e.target.closest('[data-info]')) {
        closeMobileMenu(true);
        refreshScrim();
      }
      /* Close the mobile search sheet after submitting a link */
      if (e.target.closest('#searchSheet a')) closeSearchPanels();
    });

    /* Quick view interactions */
    $('#quickViewBody').addEventListener('click', (e) => {
      const color = e.target.closest('[data-qv-color]');
      if (color) {
        qv.color = color.dataset.qvColor;
        $$('#quickViewBody [data-qv-color]').forEach((b) => {
          b.classList.toggle('is-active', b === color);
          b.setAttribute('aria-pressed', String(b === color));
        });
        $('#qvColorName').textContent = qv.color;
        const colorProduct = getProduct(qv.id);
        const colorSrc = colorProduct ? (colorImageList(colorProduct, qv.color) || colorProduct.img || [])[0] : '';
        const colorImg = $('#qvImg');
        if (colorImg && colorSrc) colorImg.src = imgSrc(colorSrc, 800);
        return;
      }
      const size = e.target.closest('[data-qv-size]');
      if (size) {
        qv.size = size.dataset.qvSize;
        $$('#quickViewBody [data-qv-size]').forEach((b) => {
          b.classList.toggle('is-active', b === size);
          b.setAttribute('aria-pressed', String(b === size));
        });
        $('#qvSizeName').textContent = qv.size;
        const sizeProduct = getProduct(qv.id);
        if (sizeProduct) {
          const sizePrice = unitPrice(sizeProduct, qv.size);
          const sizeMrp = unitMrp(sizeProduct, qv.size);
          const priceEl = $('#qvPrice');
          const mrpEl = $('#qvMrp');
          const offEl = $('#qvOff');
          if (priceEl) priceEl.textContent = money(sizePrice);
          if (mrpEl) mrpEl.textContent = money(sizeMrp);
          if (offEl) offEl.textContent = (sizeMrp > sizePrice ? Math.round(((sizeMrp - sizePrice) / sizeMrp) * 100) : 0) + '% off';
        }
        return;
      }
      const qtyBtn = e.target.closest('[data-qv-qty]');
      if (qtyBtn) {
        qv.qty = clamp(qv.qty + Number(qtyBtn.dataset.qvQty), 1, MAX_QTY);
        $('#qvQty').textContent = qv.qty;
        return;
      }
      const addBtn = e.target.closest('[data-qv-add]');
      if (addBtn) {
        if (!addToCart(qv.id, qv.qty, qv.size, qv.color)) return;
        closeModal();
        openDrawer('cart');
        return;
      }
    });

    /* Close search panel on outside click */
    document.addEventListener('click', (e) => {
      $$('.search').forEach((search) => {
        if (!search.contains(e.target)) {
          const panel = search.querySelector('.search__panel');
          if (panel) panel.hidden = true;
          const input = search.querySelector('.search__input');
          if (input) input.setAttribute('aria-expanded', 'false');
        }
      });
    });

    window.addEventListener('hashchange', route);
  }

  function rebuildFeaturedLists() {
    const bySold = PRODUCTS.slice().sort((a, b) => b.sold - a.sold).map((p) => p.id);
    const byDate = PRODUCTS.slice().sort((a, b) => a.createdAt - b.createdAt).map((p) => p.id);
    const byDiscount = PRODUCTS.slice().sort((a, b) => pct(b) - pct(a)).map((p) => p.id);
    const take = (arr, n) => arr.slice(0, Math.max(0, Math.min(n, arr.length)));
    TRENDING_IDS.length = 0;
    TRENDING_IDS.push(...take(bySold, 8));
    BEST_IDS.length = 0;
    BEST_IDS.push(...take(bySold, 4));
    NEW_IDS.length = 0;
    NEW_IDS.push(...take(byDate, 4));
    FLASH_IDS.length = 0;
    FLASH_IDS.push(...take(byDiscount, 4));
  }



  /* ---- Gate ---- */



  /* ---- Panel ---- */



  /* ---- Product editor ---- */

  /* A category owns its products; the product's category name is the source of truth. */
  function categoryProductIds(cat) {
    const ids = cat.productIds.slice();
    PRODUCTS.forEach((p) => { if (p.category === cat.name && ids.indexOf(p.id) === -1) ids.push(p.id); });
    return ids;
  }


  /* Put the saved product into its chosen category and out of any other one. */


  /* Repairs categories saved before product links were written. */

  /* The category picker lists only categories the studio has actually created. */













  /* ---------------------------------------------------------------------
     17c. Loader, hero banner and category management
  --------------------------------------------------------------------- */
  const HERO_UNDERLINE = '<svg class="hl__line" viewBox="0 0 240 22" preserveAspectRatio="none" aria-hidden="true"><path d="M4 15C48 6 104 5 148 10c30 3 60 6 88 0" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/></svg>';
  let bannerDraft = null;
  let categories = [];
  let editorCatImage = '';
  let editorCatPicks = [];

  function initLoader() {
    const loader = $('#buuzoLoader');
    if (!loader) return;
    document.body.classList.add('is-loading');
    const startedAt = Date.now();
    let hidden = false;
    const hide = () => {
      if (hidden) return;
      hidden = true;
      const wait = Math.max(0, 900 - (Date.now() - startedAt));
      window.setTimeout(() => {
        loader.classList.add('is-done');
        document.body.classList.remove('is-loading');
        window.setTimeout(() => { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 650);
      }, wait);
    };
    if (document.readyState === 'complete') hide();
    else window.addEventListener('load', hide, { once: true });
    window.setTimeout(hide, 4200);
  }

  /* ---- Hero banner ---- */





  /* ---- Categories ---- */
  /* Local static data (data.js) — no database. */
  function seedStaticData() {
    const data = window.AURA_DATA || {};
    if (Array.isArray(data.products) && data.products.length) {
      PRODUCTS.length = 0;
      data.products.forEach((p) => PRODUCTS.push(p));
    }
    if (Array.isArray(data.categories) && data.categories.length) categories = data.categories;
    if (Array.isArray(data.collections) && data.collections.length) collections = data.collections;
    if (data.sections) {
      HOME_SECTION_KEYS.forEach((key) => {
        const list = data.sections[key];
        if (Array.isArray(list) && list.length) homeSections[key] = list.map(String);
      });
      if (typeof data.sections.flashOffer === 'string' && data.sections.flashOffer) homeSections.flashOffer = data.sections.flashOffer;
    }
  }

  /* No catalogue backend: build the home category cards from the local product list. */
  function seedCategories() {
    categories = storefrontCategories().map((name, i) => {
      const items = PRODUCTS.filter((p) => p.category === name);
      const first = items[0];
      return {
        id: 'cat-' + (i + 1),
        name: name,
        img: first && first.img && first.img[0] ? first.img[0] : '',
        productIds: items.map((p) => p.id),
        order: i
      };
    });
  }

  function renderCategoryGrid() {
    const grid = $('#catGrid');
    if (!grid) return;
    renderNavCategories();
    updateStorefrontVisibility();
    if (!categories.length) {
      grid.innerHTML = '';
      return;
    }
    grid.innerHTML = categories.map((c, i) => {
      const count = categoryProductIds(c).filter((id) => getProduct(id)).length;
      return '<a class="cat-card" href="#/shop?collection=' + encodeURIComponent(c.id) + '" style="--i:' + i + '">' +
        '<img src="' + imgSrc(c.img, 520) + '" alt="' + escapeHtml(c.name) + ' collection" width="520" height="650" loading="lazy" draggable="false">' +
        '<span class="cat-card__label"><strong>' + escapeHtml(c.name) + '</strong><small>' + count + (count === 1 ? ' style' : ' styles') + '</small></span>' +
        '<span class="cat-card__go" aria-hidden="true"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>' +
      '</a>';
    }).join('');
    initCategoryCarousel();
  }

  /* On phones the category cards become a horizontal 3D cover-flow rail. */
  function initCategoryCarousel() {
    const grid = $('#catGrid');
    if (!grid) return;
    const update = () => {
      const cards = $$('.cat-card', grid);
      if (!window.matchMedia('(max-width: 619px)').matches) {
        cards.forEach((card) => {
          card.style.removeProperty('--tilt');
          card.style.removeProperty('--depth');
          card.style.removeProperty('--scale');
          card.style.removeProperty('--dim');
          card.classList.remove('is-3d-active');
        });
        return;
      }
      const rect = grid.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const spread = Math.max(grid.clientWidth * 0.55, 1);
      let nearest = null;
      let nearestDist = Infinity;
      cards.forEach((card) => {
        const cardRect = card.getBoundingClientRect();
        const delta = (cardRect.left + cardRect.width / 2 - center) / spread;
        const ratio = Math.max(-1.4, Math.min(1.4, delta));
        const away = Math.min(Math.abs(ratio), 1);
        card.style.setProperty('--tilt', (-ratio * 16).toFixed(2) + 'deg');
        card.style.setProperty('--depth', Math.round(away * 34) + 'px');
        card.style.setProperty('--scale', (1 - away * 0.1).toFixed(3));
        card.style.setProperty('--dim', (1 - away * 0.28).toFixed(3));
        if (Math.abs(delta) < nearestDist) {
          nearestDist = Math.abs(delta);
          nearest = card;
        }
      });
      cards.forEach((card) => card.classList.toggle('is-3d-active', card === nearest));
    };
    bindRailScroll(grid, update);
    update();
    window.requestAnimationFrame(update);
  }

  /* Shared horizontal rail behaviour: scroll-driven updates + mouse drag on narrow screens. */
  function bindRailScroll(grid, update) {
    if (!grid || grid.dataset.railScroll === 'on') return;
    grid.dataset.railScroll = 'on';
    let scheduled = false;
    grid.addEventListener('scroll', () => {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(() => {
        scheduled = false;
        update();
      });
    }, { passive: true });
    window.addEventListener('resize', () => window.requestAnimationFrame(update));
    /* Cards are re-rendered when the catalogue loads — refresh the 3D values then. */
    if (typeof MutationObserver === 'function') {
      new MutationObserver(() => window.requestAnimationFrame(update)).observe(grid, { childList: true });
    }

    /* Narrow window on desktop: grab the rail with the mouse and drag it sideways. */
    let dragging = false;
    let dragStartX = 0;
    let dragStartLeft = 0;
    let dragged = false;
    const railActive = () => window.matchMedia('(max-width: 619px)').matches;
    grid.addEventListener('dragstart', (e) => e.preventDefault());
    grid.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || !railActive()) return;
      dragging = true;
      dragged = false;
      dragStartX = e.clientX;
      dragStartLeft = grid.scrollLeft;
      /* Mark the rail as dragging only after real movement, so a plain tap still
         reaches the card/button inside it instead of the rail container. */
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      grid.classList.remove('is-dragging');
      grid.style.scrollSnapType = '';
      update();
      window.setTimeout(() => { dragged = false; }, 0);
    };
    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      if (!dragged && Math.abs(dx) > 5) {
        dragged = true;
        grid.classList.add('is-dragging');
        grid.style.scrollSnapType = 'none';
      }
      if (!dragged) return;
      grid.scrollLeft = dragStartLeft - dx;
    });
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    grid.addEventListener('click', (e) => {
      if (!dragged) return;
      e.preventDefault();
      e.stopPropagation();
      dragged = false;
    }, true);
  }

  /* New this week: a fanned 3D deck — cards tilt diagonally away from the centre. */
  function initNewCarousel() {
    const grid = $('#newGrid');
    if (!grid) return;
    const update = () => {
      const cards = $$('.pcard', grid);
      if (!window.matchMedia('(max-width: 619px)').matches) {
        cards.forEach((card) => {
          ['--rz', '--ry2', '--arc', '--zoom', '--fade2'].forEach((prop) => card.style.removeProperty(prop));
          card.classList.remove('is-fan-active');
        });
        return;
      }
      const rect = grid.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const spread = Math.max(grid.clientWidth * 0.62, 1);
      let nearest = null;
      let nearestDist = Infinity;
      cards.forEach((card) => {
        const cardRect = card.getBoundingClientRect();
        const delta = (cardRect.left + cardRect.width / 2 - center) / spread;
        const ratio = Math.max(-1.4, Math.min(1.4, delta));
        const away = Math.min(Math.abs(ratio), 1);
        card.style.setProperty('--rz', (-ratio * 4.5).toFixed(2) + 'deg');
        card.style.setProperty('--ry2', (-ratio * 10).toFixed(2) + 'deg');
        card.style.setProperty('--arc', Math.round(away * 12) + 'px');
        card.style.setProperty('--zoom', (1 - away * 0.07).toFixed(3));
        card.style.setProperty('--fade2', (1 - away * 0.24).toFixed(3));
        if (Math.abs(delta) < nearestDist) {
          nearestDist = Math.abs(delta);
          nearest = card;
        }
      });
      cards.forEach((card) => card.classList.toggle('is-fan-active', card === nearest));
    };
    bindRailScroll(grid, update);
    update();
    window.requestAnimationFrame(update);
  }

  /* Obsessed row: a different 3D treatment — cards lean back on a horizontal shelf. */
  function initTrendingCarousel() {
    const grid = $('#trendingGrid');
    if (!grid) return;
    const update = () => {
      const cards = $$('.pcard', grid);
      if (!window.matchMedia('(max-width: 619px)').matches) {
        cards.forEach((card) => {
          card.style.removeProperty('--rx');
          card.style.removeProperty('--ry');
          card.style.removeProperty('--lift');
          card.style.removeProperty('--back');
          card.style.removeProperty('--shrink');
          card.style.removeProperty('--fade');
          card.classList.remove('is-rail-active');
        });
        return;
      }
      const rect = grid.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const spread = Math.max(grid.clientWidth * 0.6, 1);
      let nearest = null;
      let nearestDist = Infinity;
      cards.forEach((card) => {
        const cardRect = card.getBoundingClientRect();
        const delta = (cardRect.left + cardRect.width / 2 - center) / spread;
        const ratio = Math.max(-1.4, Math.min(1.4, delta));
        const away = Math.min(Math.abs(ratio), 1);
        card.style.setProperty('--rx', (away * 13).toFixed(2) + 'deg');
        card.style.setProperty('--ry', (-ratio * 6).toFixed(2) + 'deg');
        card.style.setProperty('--lift', Math.round(away * 14) + 'px');
        card.style.setProperty('--back', Math.round(away * 68) + 'px');
        card.style.setProperty('--shrink', (1 - away * 0.06).toFixed(3));
        card.style.setProperty('--fade', (1 - away * 0.22).toFixed(3));
        if (Math.abs(delta) < nearestDist) {
          nearestDist = Math.abs(delta);
          nearest = card;
        }
      });
      cards.forEach((card) => card.classList.toggle('is-rail-active', card === nearest));
    };
    bindRailScroll(grid, update);
    update();
    window.requestAnimationFrame(update);
  }











  /* ---------------------------------------------------------------------
     17d. Homepage sections, load-more and collections
  --------------------------------------------------------------------- */
  const HOME_SECTION_KEYS = ['obsessed', 'best', 'new', 'flash'];
  const HOME_SECTION_META = {
    obsessed: { label: 'Everyone obsessed', hint: 'Trending row under the hero. Six show first.', grid: '#trendingGrid', ids: () => TRENDING_IDS, opts: {} },
    best: { label: 'Best sellers forever', hint: 'Dark bestseller row.', grid: '#bestGrid', ids: () => BEST_IDS, opts: { onDark: true } },
    new: { label: 'New this week', hint: 'Fresh drops beside the editorial card.', grid: '#newGrid', ids: () => NEW_IDS, opts: {} },
    flash: { label: 'Flash sale · limited time', hint: 'Flash row inside the purple sale block.', grid: '#flashGrid', ids: () => FLASH_IDS, opts: { stock: true, stockLabel: 'Flash price' } }
  };
  let homeSections = { obsessed: [], best: [], new: [], flash: [], flashOffer: '' };
  let trendFilter = 'all';
  let collections = [];
  let editorColImage = '';
  let editorColPicks = [];

  function sectionIds(key) {
    const curated = (homeSections[key] || []).filter((id) => getProduct(id));
    return curated.length ? curated : HOME_SECTION_META[key].ids().slice();
  }

  function sectionList(key) {
    let ids = sectionIds(key);
    if (key === 'obsessed' && trendFilter !== 'all') {
      ids = ids.filter((id) => { const p = getProduct(id); return p && p.category === trendFilter; });
    }
    return ids.map(getProduct).filter(Boolean);
  }

  function renderHomeSection(key) {
    const meta = HOME_SECTION_META[key];
    if (!meta) return;
    const grid = $(meta.grid);
    if (!grid) return;
    renderProducts(grid, sectionList(key), meta.opts);
    if (key === 'obsessed') initTrendingCarousel();
    if (key === 'new') initNewCarousel();
  }

  function renderAllHomeSections() {
    HOME_SECTION_KEYS.forEach((key) => renderHomeSection(key));
    updateStorefrontVisibility();
  }

  function applyFlashOffer() {
    const el = $('#flashOfferText');
    if (!el) return;
    const offer = homeSections.flashOffer || '';
    el.textContent = offer;
    el.hidden = !offer;
  }


  /* ---- Admin: home sections ---- */




  /* ---- Collections ---- */

  function findCollection(id) {
    return collections.find((c) => c.id === id) || null;
  }

  function renderCollectionGrid() {
    const grid = $('#collectionGrid');
    if (!grid) return;
    updateStorefrontVisibility();
    if (!collections.length) { grid.innerHTML = ''; return; }
    grid.innerHTML = collections.map((c, i) => {
      const total = c.productIds.filter((id) => getProduct(id)).length;
      return '<a class="promo promo--col" href="#/shop?collection=' + encodeURIComponent(c.id) + '" style="--i:' + i + '">' +
        (c.img ? '<img src="' + imgSrc(c.img, 900) + '" alt="' + escapeHtml(c.name) + ' collection" width="900" height="600" loading="lazy">' : '') +
        '<div class="promo__body">' +
          '<span class="promo__tag">Collection</span>' +
          '<h3>' + escapeHtml(c.name) + '</h3>' +
          '<span class="promo__link">' + total + (total === 1 ? ' piece' : ' pieces') + ' <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>' +
        '</div>' +
      '</a>';
    }).join('');
  }








  /* ---------------------------------------------------------------------
     18. Boot
  --------------------------------------------------------------------- */
  function init() {
    initLoader();
    const year = $('#footerYear');
    if (year) year.textContent = new Date().getFullYear();

    seedStaticData();
    rebuildFeaturedLists();
    catalogReady = true;
    /* Drop bag, wishlist and buy-now items that are no longer in the catalogue. */
    const validCart = state.cart.filter((item) => getProduct(item.id));
    if (validCart.length !== state.cart.length) {
      state.cart = validCart;
      store.set('cart', state.cart);
    }
    const validWish = state.wishlist.filter((id) => getProduct(id));
    if (validWish.length !== state.wishlist.length) {
      state.wishlist = validWish;
      store.set('wishlist', state.wishlist);
    }
    if (state.directItem && !getProduct(state.directItem.id)) clearDirectItem();
    if (!categories.length) seedCategories();
    applyFlashOffer();
    initHomeGrids();
    renderCategoryGrid();
    renderCollectionGrid();
    renderNavCategories();
    updateStorefrontVisibility();
    renderCart();
    renderWishlist();
    updateBadges();
    initCountdown();
    initTabs();
    initStickyHeader();
    initReveals();
    setupSearch('#searchInput', '#searchSuggest');
    setupSearch('#searchInputMobile', '#searchSuggestMobile');
    bindEvents();
    route();
    renderCheckoutSummary();
    syncWishlistButtons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
