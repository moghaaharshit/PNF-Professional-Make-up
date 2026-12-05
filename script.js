/* ==========================================================================
   PNF Professional Make-up — Pro makeup. Everyday glow.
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
      id: 'bz-01', name: 'PNF Velvet Matte Foundation', category: 'Face',
      price: 1299, mrp: 1799, rating: 4.8, reviews: 412, sold: 3210,
      badge: 'Bestseller', badgeType: 'best', createdAt: 12,
      desc: 'Full-coverage matte foundation with a lightweight, blendable texture.',
      story: 'A velvet-matte foundation that evens out pigmentation and dullness without feeling heavy. Buildable from medium to full coverage, made for Indian skin tones and tested through humid days and long events.',
      img: ['1526045478516-99145907023c', '1522335789203-aabd1fc54bc9', '1503236823255-94609f598e71'],
      colors: [{ n: 'Ivory', h: '#F3D9C0' }, { n: 'Beige', h: '#E8C39E' }, { n: 'Honey', h: '#D2A272' }, { n: 'Almond', h: '#B57C55' }],
      sizes: null
    },
    {
      id: 'bz-02', name: 'PNF Radiant Serum Foundation', category: 'Face',
      price: 1499, mrp: 1999, rating: 4.9, reviews: 356, sold: 2480,
      badge: 'Trending', badgeType: 'trending', createdAt: 8,
      desc: 'Skin-like serum foundation with hyaluronic acid and a dewy finish.',
      story: 'Half skincare, half foundation. A fluid serum base with hyaluronic acid and niacinamide that blurs pores and leaves a fresh, lit-from-within finish — light enough for daily use.',
      img: ['1556228720-195a672e8a03', '1571781926291-c477ebfd024b', '1608248543803-ba4f8c70ae0b'],
      colors: [{ n: 'Light', h: '#F0D2B6' }, { n: 'Medium', h: '#DCA87C' }, { n: 'Tan', h: '#B97F53' }],
      sizes: null
    },
    {
      id: 'bz-03', name: 'PNF Luminous Skin Tint', category: 'Face',
      price: 899, mrp: 1299, rating: 4.7, reviews: 268, sold: 1740,
      badge: 'New', badgeType: 'new', createdAt: 2,
      desc: 'Sheer tinted moisturiser with SPF 20 for an everyday glow.',
      story: 'A sheer skin tint that lets your skin show through while softening redness and marks. Comes with SPF 20 and a satin finish, so you can skip a step in the morning and still look put together.',
      img: ['1596704017254-9b121068fb31', '1556228720-195a672e8a03', '1526045478516-99145907023c'],
      colors: [{ n: 'Fair', h: '#F4DCC7' }, { n: 'Warm', h: '#E0B58D' }, { n: 'Deep', h: '#A9714B' }],
      sizes: null
    },
    {
      id: 'bz-04', name: 'PNF Silk Setting Powder', category: 'Face',
      price: 749, mrp: 999, rating: 4.6, reviews: 194, sold: 1320,
      badge: '', badgeType: '', createdAt: 21,
      desc: 'Finely milled loose powder that sets makeup without a chalky cast.',
      story: 'A weightless setting powder that locks foundation in place and controls shine through the day. The micro-fine texture blurs instead of settling, so it never looks dry or patchy on camera.',
      img: ['1596462502278-27bfdc403348', '1596704017254-9b121068fb31', '1522335789203-aabd1fc54bc9'],
      colors: [{ n: 'Translucent', h: '#F6EADB' }, { n: 'Banana', h: '#E9D08A' }],
      sizes: null
    },
    {
      id: 'bz-05', name: 'PNF Velvet Liquid Blush', category: 'Face',
      price: 699, mrp: 949, rating: 4.8, reviews: 231, sold: 1890,
      badge: 'Trending', badgeType: 'trending', createdAt: 5,
      desc: 'Cream-to-powder liquid blush with a soft, blended finish.',
      story: 'One dot melts into a natural flush that looks like it comes from inside. The cream-to-powder formula blends with fingers in seconds and lasts through heat, masks and long shifts.',
      img: ['1586495777744-4413f21062fa', '1503236823255-94609f598e71', '1522335789203-aabd1fc54bc9'],
      colors: [{ n: 'Rose', h: '#C96A72' }, { n: 'Peach', h: '#E2937A' }, { n: 'Berry', h: '#9E4B62' }],
      sizes: null
    },
    {
      id: 'bz-06', name: 'PNF Sculpt Contour Stick', category: 'Face',
      price: 849, mrp: 1199, rating: 4.5, reviews: 148, sold: 940,
      badge: '', badgeType: '', createdAt: 26,
      desc: 'Cream contour stick with a cool undertone for natural definition.',
      story: 'A smooth cream stick that shapes cheeks, jawline and nose with a believable shadow instead of an orange stripe. Blends with a damp sponge and sits comfortably under powder.',
      img: ['1515688594390-b649af70d282', '1596462502278-27bfdc403348', '1526045478516-99145907023c'],
      colors: [{ n: 'Light', h: '#D9B38C' }, { n: 'Medium', h: '#BE8E63' }, { n: 'Deep', h: '#8E5F3F' }],
      sizes: null
    },
    {
      id: 'bz-07', name: 'PNF Matte Lipstick', category: 'Lips',
      price: 549, mrp: 749, rating: 4.9, reviews: 524, sold: 4120,
      badge: 'Bestseller', badgeType: 'best', createdAt: 15,
      desc: 'Velvet matte lipstick with one-swipe pigment and a comfortable wear.',
      story: 'A true matte lipstick that does not dry your lips out. Loaded with pigment, it covers in one swipe and stays through chai, calls and a full day of talking — with no feathering at the edges.',
      img: ['1512496015851-a90fb38ba796', '1586495777744-4413f21062fa', '1503236823255-94609f598e71'],
      colors: [{ n: 'Ruby', h: '#B01E2E' }, { n: 'Nude', h: '#B57E6B' }, { n: 'Plum', h: '#6E3049' }, { n: 'Coral', h: '#D9584F' }],
      sizes: null
    },
    {
      id: 'bz-08', name: 'PNF Satin Lip Crayon', category: 'Lips',
      price: 499, mrp: 699, rating: 4.7, reviews: 276, sold: 1660,
      badge: 'New', badgeType: 'new', createdAt: 3,
      desc: 'Creamy lip crayon with a satin finish and a built-in sharpener.',
      story: 'A chubby lip crayon that lines, fills and blends without a brush. The satin finish keeps lips looking soft and full, and the built-in sharpener means the point never goes blunt.',
      img: ['1503236823255-94609f598e71', '1583241800698-e8ab01830a07', '1512496015851-a90fb38ba796'],
      colors: [{ n: 'Mauve', h: '#A96A76' }, { n: 'Brick', h: '#9E4A3C' }, { n: 'Rose', h: '#C87883' }],
      sizes: null
    },
    {
      id: 'bz-09', name: 'PNF Gloss Bomb Lip Gloss', category: 'Lips',
      price: 449, mrp: 599, rating: 4.6, reviews: 302, sold: 2180,
      badge: '', badgeType: '', createdAt: 18,
      desc: 'Non-sticky high-shine gloss with a hint of tint.',
      story: 'A glass-shine gloss that feels light instead of gluey. Wear it alone for a juicy tint or layer it over matte lipstick to soften the look without losing the colour underneath.',
      img: ['1583241800698-e8ab01830a07', '1503236823255-94609f598e71', '1487412947147-5cebf100ffc2'],
      colors: [{ n: 'Clear', h: '#F2E7DF' }, { n: 'Pink', h: '#E7A6B0' }, { n: 'Berry', h: '#9C4058' }],
      sizes: null
    },
    {
      id: 'bz-10', name: 'PNF Lip Liner', category: 'Lips',
      price: 349, mrp: 499, rating: 4.7, reviews: 188, sold: 1210,
      badge: '', badgeType: '', createdAt: 30,
      desc: 'Retractable lip liner that defines edges and stops bleeding.',
      story: 'A soft, retractable liner that outlines lips cleanly and keeps bold colours from travelling. It doubles as a base coat — fill the lip first, then apply stick or gloss on top.',
      img: ['1586495777744-4413f21062fa', '1512496015851-a90fb38ba796', '1503236823255-94609f598e71'],
      colors: [{ n: 'Nude', h: '#B98C7B' }, { n: 'Rosewood', h: '#8E5A55' }, { n: 'Red', h: '#A32533' }],
      sizes: null
    },
    {
      id: 'bz-11', name: 'PNF 12-Shade Eyeshadow Palette', category: 'Eyes',
      price: 1899, mrp: 2499, rating: 4.8, reviews: 341, sold: 1980,
      badge: 'Bestseller', badgeType: 'best', createdAt: 11,
      desc: 'Twelve blendable mattes and shimmers for day-to-night eyes.',
      story: 'Warm neutrals, deep smokes and two wet-look shimmers in one palette. The mattes blend without patchiness and the shimmer shades press on with a finger for a foil-like finish.',
      img: ['1515688594390-b649af70d282', '1596462502278-27bfdc403348', '1522335789203-aabd1fc54bc9'],
      colors: null,
      sizes: null
    },
    {
      id: 'bz-12', name: 'PNF Precision Liquid Eyeliner', category: 'Eyes',
      price: 549, mrp: 749, rating: 4.8, reviews: 296, sold: 2410,
      badge: '', badgeType: '', createdAt: 23,
      desc: 'Ultra-fine felt-tip liner with a smudge-proof matte black finish.',
      story: 'A 0.4mm felt tip that draws a hairline flick or a bold wing without skipping. The quick-dry formula stays matte and smudge-proof through humidity, sweat and long hours.',
      img: ['1583241800698-e8ab01830a07', '1522337360788-8b13dee7a37e', '1487412947147-5cebf100ffc2'],
      colors: [{ n: 'Black', h: '#16161A' }],
      sizes: null
    },
    {
      id: 'bz-13', name: 'PNF Volume Mascara', category: 'Eyes',
      price: 699, mrp: 899, rating: 4.7, reviews: 384, sold: 2760,
      badge: 'Trending', badgeType: 'trending', createdAt: 6,
      desc: 'Buildable volume mascara with a curved brush and flake-free wear.',
      story: 'A curved brush that lifts from the root and coats every lash without clumping. The formula builds volume in two coats and stays flake-free until you take it off with warm water.',
      img: ['1487412947147-5cebf100ffc2', '1522337360788-8b13dee7a37e', '1583241800698-e8ab01830a07'],
      colors: null,
      sizes: null
    },
    {
      id: 'bz-14', name: 'PNF Brow Sculpt Gel', category: 'Eyes',
      price: 499, mrp: 699, rating: 4.6, reviews: 162, sold: 1080,
      badge: 'New', badgeType: 'new', createdAt: 4,
      desc: 'Tinted brow gel that shapes, fills and locks hairs in place.',
      story: 'A flexible brow gel with a small spoolie that tames stray hairs and adds a wash of colour where brows are sparse. Dries clear, never stiff, and holds its shape all day.',
      img: ['1522337360788-8b13dee7a37e', '1487412947147-5cebf100ffc2', '1519014816548-bf5fe059798b'],
      colors: [{ n: 'Clear', h: '#E8E2DA' }, { n: 'Taupe', h: '#8A6F5C' }, { n: 'Espresso', h: '#4A342A' }],
      sizes: null
    },
    {
      id: 'bz-15', name: 'PNF Kajal & Kohl Pencil', category: 'Eyes',
      price: 299, mrp: 399, rating: 4.8, reviews: 466, sold: 3620,
      badge: 'Bestseller', badgeType: 'best', createdAt: 19,
      desc: 'Intense kajal pencil that glides on the waterline and stays put.',
      story: 'A soft kajal that lines the waterline without tugging and sets to a deep, smudge-resistant black. Smudge it out quickly for a smoky eye, or leave it sharp for a clean everyday line.',
      img: ['1522337360788-8b13dee7a37e', '1583241800698-e8ab01830a07', '1512496015851-a90fb38ba796'],
      colors: [{ n: 'Black', h: '#17171B' }, { n: 'Brown', h: '#4B3128' }],
      sizes: null
    },
    {
      id: 'bz-16', name: 'PNF Nail Lacquer', category: 'Nails',
      price: 349, mrp: 499, rating: 4.6, reviews: 214, sold: 1540,
      badge: 'New', badgeType: 'new', createdAt: 7,
      desc: 'Glossy nail lacquer with a salon finish and a wide brush.',
      story: 'A creamy, chip-resistant lacquer that levels itself for a smooth salon finish. The wide brush covers the nail in two strokes and dries to a high gloss in under two minutes.',
      img: ['1457972729786-0411a3b2b626', '1604654894610-df63bc536371', '1610992015732-2449b76344bc'],
      colors: [{ n: 'Rose Nude', h: '#D9A7A0' }, { n: 'Cherry', h: '#A31E32' }, { n: 'Mocha', h: '#7A5148' }],
      sizes: null
    },
    {
      id: 'bz-17', name: 'PNF Hydrating Face Serum', category: 'Skincare',
      price: 1199, mrp: 1799, rating: 4.8, reviews: 289, sold: 2010,
      badge: 'Bestseller', badgeType: 'best', createdAt: 14,
      desc: 'Hyaluronic acid and vitamin B5 serum for plump, calm skin.',
      story: 'A lightweight serum that pulls water into the skin and calms redness after a long day. Two drops under moisturiser soften dry patches and make foundation sit smoother.',
      img: ['1608248543803-ba4f8c70ae0b', '1571781926291-c477ebfd024b', '1556228720-195a672e8a03'],
      colors: null,
      sizes: null
    },
    {
      id: 'bz-18', name: 'PNF Daily Sunscreen SPF 50 PA+++', category: 'Skincare',
      price: 599, mrp: 799, rating: 4.7, reviews: 322, sold: 2540,
      badge: '', badgeType: '', createdAt: 25,
      desc: 'Weightless gel sunscreen that leaves no white cast.',
      story: 'A sweat-resistant gel sunscreen built for Indian summers. It sinks in fast, layers under makeup without pilling and leaves no chalky cast on deeper skin tones.',
      img: ['1556228720-195a672e8a03', '1596704017254-9b121068fb31', '1571781926291-c477ebfd024b'],
      colors: null,
      sizes: null
    },
    {
      id: 'bz-19', name: 'PNF Rose Face Mist', category: 'Skincare',
      price: 499, mrp: 699, rating: 4.5, reviews: 176, sold: 1180,
      badge: '', badgeType: '', createdAt: 33,
      desc: 'Rosewater and glycerin mist to refresh skin and set makeup.',
      story: 'A fine mist of rosewater and glycerin that hydrates through the day and melts powder into skin. Keep it in your bag for a quick refresh between appointments.',
      img: ['1571781926291-c477ebfd024b', '1608248543803-ba4f8c70ae0b', '1596704017254-9b121068fb31'],
      colors: null,
      sizes: null
    },
    {
      id: 'bz-20', name: 'PNF Nourishing Hair Oil', category: 'Hair',
      price: 649, mrp: 899, rating: 4.6, reviews: 158, sold: 1020,
      badge: 'New', badgeType: 'new', createdAt: 9,
      desc: 'Lightweight argan and coconut oil for smooth, frizz-free hair.',
      story: 'A non-greasy hair oil that smooths frizz, adds shine and protects ends before styling. Two pumps through damp hair are enough — no heaviness, no build-up.',
      img: ['1608248543803-ba4f8c70ae0b', '1571781926291-c477ebfd024b', '1526045478516-99145907023c'],
      colors: null,
      sizes: null
    },
    {
      id: 'bz-21', name: 'PNF Signature Eau de Parfum', category: 'Fragrance',
      price: 2499, mrp: 3499, rating: 4.9, reviews: 244, sold: 1290,
      badge: 'Trending', badgeType: 'trending', createdAt: 10,
      desc: 'Amber, neroli and warm cedar in a 50ml eau de parfum.',
      story: 'Sun-warmed amber and neroli over a base of cedar and musk. A 50ml eau de parfum blended in India with a 20% concentration, made to linger on skin and hair.',
      img: ['1620916566398-39f1143ab7be', '1541643600914-78b084683601', '1592945403244-b3fbafd7f539'],
      colors: null,
      sizes: null
    },
    {
      id: 'bz-22', name: 'PNF Pro Brush Set', category: 'Tools',
      price: 1499, mrp: 1999, rating: 4.8, reviews: 198, sold: 860,
      badge: '', badgeType: '', createdAt: 17,
      desc: 'Seven vegan brushes for face and eyes with a travel pouch.',
      story: 'Seven soft, densely packed synthetic brushes that cover foundation, powder, blush, contour, eyes and brows. Vegan fibres, no shedding, and a zip pouch that fits a salon kit.',
      img: ['1631214524020-7e18db9a8f92', '1519014816548-bf5fe059798b', '1522335789203-aabd1fc54bc9'],
      colors: null,
      sizes: null
    }
  ];
  /* The catalog ships with the site: this array is the storefront's only data source. */
  const PRODUCTS = STARTER_CATALOG.slice();
  const TRENDING_IDS = [];
  const BEST_IDS = [];
  const FLASH_IDS = [];

  const FREE_SHIPPING = 1499;
  const PROMO_CODE = 'PNF10';
  const MAX_QTY = 10;
  /* Every placed order is forwarded to the store's WhatsApp. */
  const WHATSAPP_ORDER_NUMBER = '919614695569';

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
        'Start a return from your confirmation email or write to hello@pnfmakeup.in with your order ID.',
        'Exchanges for a different shade are free, once per order. Refunds land within 5–7 business days.',
        'Sale items are eligible for exchange or store credit within 14 days.'
      ]
    },
    'shade-guide': {
      title: 'Shade guide',
      body: [
        'Foundation: match on your jawline in daylight. Ivory suits fair skin, Beige light-medium, Honey medium and Almond deep skin tones.',
        'Lip shades: Ruby and Coral are warm brights, Nude and Rose are easy everyday tones, Plum is a deep evening shade.',
        'Eyes: start with the lightest matte in the 12-shade palette, deepen the crease, then press a shimmer on the lid.',
        'Still unsure? WhatsApp our team on +91 96146 95569 with a daylight selfie and we will help you pick.'
      ]
    },
    faq: {
      title: 'Frequently asked questions',
      body: [
        'How long does delivery take? 2–4 days in metros, 4–7 days elsewhere, dispatched within 48 hours.',
        'Do you ship internationally? Not yet — India only for now.',
        'Is cash on delivery available? Yes, on every order up to ₹10,000 with no extra fee.',
        'How do I use my 10% code? Add PNF10 at cart or checkout. One use per order.',
        'Can I change my order? Email us within 2 hours of placing it and we will do our best.'
      ]
    },
    track: {
      title: 'Track your order',
      body: [
        'Once your order is dispatched, the tracking link is emailed to you automatically.',
        'You can also reply to your order confirmation email with your order ID and we will send the latest status.',
        'Need an update before dispatch? WhatsApp us on +91 96146 95569 with your order ID and we will check.'
      ]
    },
    story: {
      title: 'Our story',
      body: [
        'PNF Professional Make-up started in 2023 with a small studio in Bengaluru and one idea: pro-grade makeup that works on Indian skin tones.',
        'Every formula is developed with working makeup artists, tested through humid summers and long wedding shifts, and produced in small batches.',
        'No endless shade names. No gimmicks. Just products that blend easily, last through the day and look good in every light.',
        'Pro makeup. Everyday glow.'
      ]
    },
    sustainability: {
      title: 'Sustainability',
      body: [
        'Small batches mean less waste. We produce to demand and restock only the formulas people keep reordering.',
        'Our brushes are vegan and cruelty-free, and our cartons use recycled paper with soy-based ink.',
        'Packaging is plastic-light: recycled kraft boxes, paper tape and no unnecessary inserts.',
        'We are not perfect. Every year we publish what changed and what still needs work.'
      ]
    },
    careers: {
      title: 'Careers',
      body: [
        'We are a small team of 14 designers, marketers and operators in Bengaluru.',
        'We hire for taste, speed and ownership — not job titles.',
        'Open roles this quarter: content creator, customer experience associate, production intern.',
        'Send work you are proud of to careers@pnfmakeup.in. No cover letter needed.'
      ]
    },
    press: {
      title: 'Press',
      body: [
        'For interviews, samples and campaign assets, write to press@pnfmakeup.in.',
        'Recent coverage: Vogue India (Beauty Edit), Grazia (Makeup Report), Elle (Festive Beauty review).',
        'Brand assets and founder imagery are available on request.'
      ]
    },
    contact: {
      title: 'Talk to us',
      body: [
        'Email: hello@pnfmakeup.in — we reply within one business day.',
        'Call or WhatsApp: +91 96146 95569, Monday to Saturday, 9am–9pm IST.',
        'Studio: 4th Floor, Randhir House, Indiranagar, Bengaluru 560038. Visits by appointment.',
        'Order issues? Include your PNF order ID so we can move fast.'
      ]
    },
    privacy: {
      title: 'Privacy policy',
      body: [
        'We collect only what we need to fulfil your order: name, contact details and delivery address.',
        'Your data is never sold. Payment details are handled by our payment partner and never stored on our servers.',
        'Cart and wishlist preferences live in your own browser storage and can be cleared at any time.',
        'Your bag, wishlist and order history stay in this browser — nothing is stored on our servers.'
      ]
    },
    terms: {
      title: 'Terms of service',
      body: [
        'By shopping with PNF Professional Make-up you agree to provide accurate delivery information.',
        'Prices are in Indian Rupees and include applicable GST.',
        'Orders are confirmed on WhatsApp before dispatch, and payment is collected on delivery or online.',
        'For the full commercial terms, contact hello@pnfmakeup.in.'
      ]
    },
    cookies: {
      title: 'Cookie notice',
      body: [
        'We use a small amount of local storage to remember your bag, wishlist and applied promo code.',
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
  const imgSrc = (src, width) => (/^https?:\/\//i.test(String(src || '')) ? String(src) : U(src, width || 760));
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
    promo: store.get('promo', '') || '',
    filters: { cats: [], maxPrice: 5000, rating: false, sale: false, q: '' },
    sort: 'featured',
    lastOrder: store.get('lastOrder', null),
    orderIds: Array.isArray(store.get('orderIds', [])) ? store.get('orderIds', []) : [],
    ordersCache: store.get('ordersCache', {}) || {},
    customerEmail: store.get('customerEmail', '') || ''
  };

  const views = ['home', 'shop', 'product', 'checkout', 'order', 'orders'];
  const cartKey = (id, size, color) => id + '|' + (size || '-') + '|' + (color || '-');
  const getProduct = (id) => productById(id);
  const defaultSize = (p) => (p.sizes ? p.sizes[Math.min(1, p.sizes.length - 1)] : '');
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
    const s = size === undefined || size === null ? defaultSize(p) : size;
    const c = color === undefined || color === null ? defaultColor(p) : color;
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

  function cartTotals() {
    let subtotal = 0;
    let mrpTotal = 0;
    let count = 0;
    state.cart.forEach((item) => {
      const p = getProduct(item.id);
      if (!p) return;
      subtotal += unitPrice(p, item.size) * item.qty;
      mrpTotal += unitMrp(p, item.size) * item.qty;
      count += item.qty;
    });
    const delivery = subtotal === 0 || subtotal >= FREE_SHIPPING ? 0 : 49;
    const promoDiscount = state.promo === PROMO_CODE && subtotal > 0 ? Math.min(Math.round(subtotal * 0.1), 500) : 0;
    return {
      subtotal,
      savings: mrpTotal - subtotal,
      delivery,
      promoDiscount,
      total: Math.max(0, subtotal - promoDiscount + delivery),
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
    const mobileCats = $('#mobileCats');
    if (mobileCats) mobileCats.hidden = !list.length;
    const chips = $('#mobileCatChips');
    if (chips) {
      chips.innerHTML = list.map((name) =>
        '<a href="#/shop?cat=' + encodeURIComponent(name) + '" class="chip">' + escapeHtml(name) + '</a>'
      ).join('');
    }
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
    setMoney('#cartDiscount', '−' + money(totals.promoDiscount));
    setMoney('#cartTotal', totals.total);
    const discountRow = $('#cartDiscountRow');
    if (discountRow) discountRow.hidden = totals.promoDiscount === 0;
    syncPromoUI();
  }

  function setMoney(selector, value) {
    const el = $(selector);
    if (el) el.textContent = typeof value === 'number' ? money(value) : value;
  }

  function syncPromoUI() {
    const applied = state.promo === PROMO_CODE;
    const hint = $('#cartPromoHint');
    const coHint = $('#promoHint');
    const text = applied ? 'PNF10 applied — 10% off your order.' : '';
    [hint, coHint].forEach((el) => {
      if (!el) return;
      el.textContent = el === hint ? text : (applied ? 'PNF10 applied to your order.' : '');
      el.classList.toggle('is-error', false);
    });
    const cartPromo = $('#cartPromo');
    if (cartPromo) cartPromo.value = applied ? PROMO_CODE : '';
    const coPromo = $('#checkoutPromo');
    if (coPromo) coPromo.value = applied ? PROMO_CODE : '';
  }

  function promoError(message) {
    const hint = $('#cartPromoHint');
    if (hint) {
      hint.textContent = message;
      hint.classList.add('is-error');
    }
    const coHint = $('#promoHint');
    if (coHint) {
      coHint.textContent = message;
      coHint.classList.add('is-error');
    }
    toast(message, { warn: true });
  }

  function applyPromo(code) {
    const clean = String(code || '').trim().toUpperCase();
    if (!clean) {
      promoError('Enter a promo code first.');
      return;
    }
    if (clean !== PROMO_CODE) {
      promoError('That code is not valid. Try PNF10.');
      return;
    }
    state.promo = clean;
    store.set('promo', clean);
    saveCart();
    toast('Promo applied — 10% off (up to ₹500).');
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
            ?           '<div><p class="qv__label">Shade: <span id="qvColorName">' + escapeHtml(qv.color) + '</span></p><div class="swatches">' +
              p.colors.map((c) => '<button type="button" class="swatch' + (c.n === qv.color ? ' is-active' : '') + '" style="background:' + c.h + '" data-qv-color="' + escapeHtml(c.n) + '" aria-label="' + escapeHtml(c.n) + '" aria-pressed="' + (c.n === qv.color) + '"></button>').join('') +
              '</div></div>'
            : '') +
          (p.sizes
            ? '<div><p class="qv__label">Shade: <span id="qvSizeName">' + escapeHtml(qv.size) + '</span></p><div class="sizes">' +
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
        '<p class="pdp__tax">Inclusive of all taxes · Free shipping over ' + money(FREE_SHIPPING) + '</p>' +
        '<p class="pdp__desc">' + escapeHtml(p.story) + '</p>' +
        (p.colors && p.colors.length
          ? '<div class="pdp__block"><p class="pdp__label">Shade <span id="pdpColorName">' + escapeHtml(pdp.color) + '</span></p>' +
            '<div class="swatches">' + p.colors.map((c) =>
              '<button type="button" class="swatch' + (c.n === pdp.color ? ' is-active' : '') + '" style="background:' + c.h + '" data-color="' + escapeHtml(c.n) + '" aria-label="Shade ' + escapeHtml(c.n) + '" aria-pressed="' + (c.n === pdp.color) + '"></button>'
            ).join('') + '</div></div>'
          : '') +
        (p.sizes
          ? '<div class="pdp__block"><p class="pdp__label">Shade <span id="pdpSizeName">' + escapeHtml(pdp.size) + '</span>' +
            '<button type="button" data-info="shade-guide">Shade guide</button></p>' +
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
        '<div class="pdp__delivery">' +
          '<p class="pdp__delivery-title"><i class="fa-solid fa-location-dot" aria-hidden="true"></i> Check delivery</p>' +
          '<div class="pin-row"><label class="sr-only" for="pinInput">PIN code</label>' +
            '<input id="pinInput" type="text" inputmode="numeric" maxlength="6" placeholder="Enter 6-digit PIN code" autocomplete="postal-code">' +
            '<button type="button" class="btn btn--soft" data-pin-check>Check</button></div>' +
          '<p class="pdp__delivery-msg" id="pinResult" role="status" aria-live="polite">Free express delivery in 2–4 days.</p>' +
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
            '<p>Dispatched within 48 hours. Delivery in 2–4 business days for metros, 4–7 days elsewhere. Free returns within 30 days of delivery — products must be unused, sealed and in original packaging.</p></details>' +
          '<details><summary>Care instructions <i class="fa-solid fa-plus" aria-hidden="true"></i></summary>' +
            '<p>Store in a cool, dry place away from direct sunlight. Close the cap tightly and use within 12 months of opening. For external use only — patch test before first use.</p></details>' +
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
        addToCart(p.id, pdp.qty, pdp.size, pdp.color);
        navigate('#/checkout');
      });
    }

    /* PIN check */
    const pinCheck = $('[data-pin-check]', root);
    if (pinCheck) {
      pinCheck.addEventListener('click', () => {
        const input = $('#pinInput');
        const out = $('#pinResult');
        const value = (input.value || '').replace(/\D/g, '');
        if (value.length !== 6) {
          out.textContent = 'Please enter a valid 6-digit PIN code.';
          out.className = 'pdp__delivery-msg is-error';
          input.focus();
          return;
        }
        const eta = new Date();
        eta.setDate(eta.getDate() + 4);
        out.textContent = 'Delivering to ' + value + ' by ' + eta.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) + ' · Free express shipping';
        out.className = 'pdp__delivery-msg is-ok';
      });
      const pinInput = $('#pinInput');
      pinInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          pinCheck.click();
        }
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
      : '<p class="admin-hint">No categories yet.</p>';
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
        (p.name + ' ' + p.category + ' ' + p.desc + ' ' + (p.colors || []).map((c) => c.n).join(' ')).toLowerCase().includes(q)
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
          '<p>' + (emptyCatalog ? 'New products will show here as soon as they are added.' : 'Try a different category, widen your price range or clear the filters.') + '</p>' +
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
      return '<p class="search__empty">No matches for “' + escapeHtml(query) + '”. Try “lipstick”, “serum” or “perfume”.</p>';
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
    const totals = cartTotals();
    if (!state.cart.length) {
      wrap.innerHTML = '<p style="font-family:var(--font-alt);font-size:.84rem;color:var(--muted)">Your bag is empty.</p>';
    } else {
      wrap.innerHTML = state.cart.map((item) => {
        const p = getProduct(item.id);
        if (!p) return '';
        const variant = [item.size, item.color].filter(Boolean).join(' · ');
        return '<div class="summary-item">' +
          '<div class="summary-item__media"><img src="' + imgUrl(p, 0, 140) + '" alt="" aria-hidden="true" loading="lazy" width="70" height="84"><span>' + item.qty + '</span></div>' +
          '<div class="summary-item__body"><span class="summary-item__name">' + escapeHtml(p.name) + '</span>' +
          (variant ? '<span class="summary-item__meta">' + escapeHtml(variant) + '</span>' : '') + '</div>' +
          '<span class="summary-item__price">' + money(p.price * item.qty) + '</span>' +
        '</div>';
      }).join('');
    }
    setMoney('#coSubtotal', totals.subtotal);
    setMoney('#coSavings', totals.savings);
    setMoney('#coDelivery', totals.delivery === 0 ? 'Free' : money(totals.delivery));
    setMoney('#coDiscount', '−' + money(totals.promoDiscount));
    setMoney('#coTotal', totals.total);
    const row = $('#coDiscountRow');
    if (row) row.hidden = totals.promoDiscount === 0;
    const place = $('#placeOrder');
    if (place) {
      place.disabled = state.cart.length === 0;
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

  function validateCheckout() {
    let firstInvalid = null;
    Object.keys(checkoutRules).forEach((name) => {
      const input = $('#checkoutForm [name="' + name + '"]');
      if (!input) return;
      const message = checkoutRules[name](input.value || '');
      setFieldError(name, message);
      if (message && !firstInvalid) firstInvalid = input;
    });
    return firstInvalid;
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

  function whatsappOrderMessage(order) {
    const lines = [];
    lines.push('*New order · ' + order.id + '*');
    lines.push('');
    lines.push('*Customer details*');
    lines.push('Name: ' + order.name);
    lines.push('Phone: +91 ' + order.phone.replace(/\D/g, '').slice(-10));
    lines.push('Email: ' + order.email);
    lines.push('Address: ' + [order.address, order.landmark, order.city + ' - ' + order.pincode, order.state].filter(Boolean).join(', '));
    if (order.location && order.location.mapUrl) lines.push('Location: ' + order.location.mapUrl);
    lines.push('');
    lines.push('*Products*');
    order.items.forEach((item, i) => {
      const variant = [item.size, item.color].filter(Boolean).join(' / ');
      lines.push((i + 1) + '. ' + item.name + (variant ? ' (' + variant + ')' : '') + ' × ' + item.qty + ' — ' + money(item.price * item.qty));
    });
    lines.push('');
    lines.push('Subtotal: ' + money(order.totals.subtotal));
    if (order.totals.promoDiscount > 0) lines.push('Promo discount: −' + money(order.totals.promoDiscount));
    lines.push('Delivery: ' + (order.totals.delivery === 0 ? 'Free' : money(order.totals.delivery)));
    lines.push('*Total: ' + money(order.totals.total) + '*');
    lines.push('Payment: ' + order.payment);
    lines.push('Placed: ' + order.placedAt);
    return lines.join('\n');
  }

  function sendOrderToWhatsApp(order) {
    const url = 'https://wa.me/' + WHATSAPP_ORDER_NUMBER + '?text=' + encodeURIComponent(whatsappOrderMessage(order));
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) window.location.href = url;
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

  function placeOrder(event) {
    event.preventDefault();
    if (!state.cart.length) {
      toast('Your bag is empty — add something first.', { warn: true });
      navigate('#/shop');
      return;
    }
    const invalid = validateCheckout();
    if (invalid) {
      toast('Please check the highlighted details.', { warn: true });
      invalid.focus();
      invalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const data = new FormData($('#checkoutForm'));
    const totals = cartTotals();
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
      payment: data.get('payment') === 'online' ? 'Online payment' : 'Cash on delivery',
      items: state.cart.map((item) => {
        const p = getProduct(item.id);
        return { id: item.id, name: p ? p.name : 'Item', qty: item.qty, size: item.size, color: item.color, price: p ? unitPrice(p, item.size) : 0 };
      }),
      totals,
      eta: eta.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }),
      placedAt: new Date().toLocaleString('en-IN'),
      location: checkoutCoords
        ? { lat: checkoutCoords.lat, lng: checkoutCoords.lng, mapUrl: mapLink(checkoutCoords.lat, checkoutCoords.lng) }
        : null
    };
    state.lastOrder = order;
    store.set('lastOrder', order);
    if (state.orderIds.indexOf(order.id) === -1) state.orderIds.unshift(order.id);
    state.orderIds = state.orderIds.slice(0, 40);
    store.set('orderIds', state.orderIds);
    state.ordersCache[order.id] = order;
    store.set('ordersCache', state.ordersCache);
    state.customerEmail = order.email || '';
    store.set('customerEmail', state.customerEmail);
    state.cart = [];
    state.promo = '';
    store.set('cart', []);
    store.set('promo', '');
    checkoutCoords = null;
    saveCart();
    updateBadges();
    renderOrder(order);
    navigate('#/order');
    toast('Order placed — thank you, ' + order.name.split(' ')[0] + '!');
    sendOrderToWhatsApp(order);
  }

  function renderOrder(order) {
    if (!order) return;
    const set = (sel, value) => { const el = $(sel); if (el) el.textContent = value; };
    set('#orderName', order.name.split(' ')[0] || 'friend');
    set('#orderEmail', order.email);
    set('#orderId', order.id);
    set('#orderPayment', order.payment);
    set('#orderTotal', money(order.totals.total));
    set('#orderAddress', [order.address, order.landmark, order.city + ', ' + order.state + ' - ' + order.pincode].filter(Boolean).join(', '));
    set('#orderEta', order.eta);
    const items = $('#orderItems');
    if (items) {
      items.innerHTML = order.items.map((item) => {
        const p = getProduct(item.id);
        const variant = [item.size, item.color].filter(Boolean).join(' · ');
        return '<div class="summary-item">' +
          '<div class="summary-item__media">' + (p ? '<img src="' + imgUrl(p, 0, 140) + '" alt="" aria-hidden="true" loading="lazy" width="70" height="84">' : '') + '<span>' + item.qty + '</span></div>' +
          '<div class="summary-item__body"><span class="summary-item__name">' + escapeHtml(item.name) + '</span>' +
          (variant ? '<span class="summary-item__meta">' + escapeHtml(variant) + '</span>' : '') + '</div>' +
          '<span class="summary-item__price">' + money(item.price * item.qty) + '</span>' +
        '</div>';
      }).join('');
    }
  }

  /* ---- My orders (storefront) ---- */
  const ORDER_STATUS_META = {
    pending: { label: 'Order placed', className: 'is-pending' },
    shipped: { label: 'Shipped', className: 'is-shipped' },
    completed: { label: 'Delivered', className: 'is-done' }
  };

  function orderStatusMeta(status) {
    return ORDER_STATUS_META[status] || ORDER_STATUS_META.pending;
  }

  function orderWhen(order) {
    if (order.placedAt) return order.placedAt;
    if (order.createdAt) return new Date(Number(order.createdAt)).toLocaleString('en-IN');
    return '';
  }

  function myOrderCard(order) {
    const status = orderStatusMeta(order.status);
    const items = Array.isArray(order.items) ? order.items : [];
    const total = Number(order.totals && order.totals.total) || 0;
    const thumbs = items.slice(0, 4).map((it) => {
      const p = getProduct(it.id);
      return '<span class="my-order__thumb">' + (p ? '<img src="' + imgUrl(p, 0, 120) + '" alt="" loading="lazy" width="46" height="56">' : '') + '</span>';
    }).join('');
    const extra = items.length > 4 ? '<span class="my-order__more">+' + (items.length - 4) + ' more</span>' : '';
    const addr = [order.city, order.state].filter(Boolean).join(', ');
    return '<article class="my-order">' +
      '<div class="my-order__top"><div><strong>' + escapeHtml(order.id) + '</strong>' +
        '<span class="my-order__meta">' + escapeHtml(orderWhen(order)) + ' · ' + items.length + (items.length === 1 ? ' item' : ' items') + ' · ' + money(total) + '</span></div>' +
        '<span class="my-order__status ' + status.className + '">' + status.label + '</span></div>' +
      '<div class="my-order__items">' + thumbs + extra + '</div>' +
      (addr ? '<span class="my-order__addr">Delivering to ' + escapeHtml(addr) + '</span>' : '') +
      '<div class="my-order__foot"><span class="my-order__total">' + money(total) + '</span>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-order-view="' + escapeHtml(order.id) + '">View order <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button></div>' +
    '</article>';
  }

  function renderOrdersList(orders) {
    const wrap = $('#ordersList');
    if (!wrap) return;
    if (!orders.length) {
      wrap.innerHTML = '<div class="empty">' +
        '<span class="empty__icon"><i class="fa-solid fa-box" aria-hidden="true"></i></span>' +
        '<h3>No orders yet</h3>' +
        '<p>Your PNF Professional Make-up orders will appear here with live status the moment you check out.</p>' +
        '<a class="btn btn--primary" href="#/shop">Start shopping</a>' +
      '</div>';
      return;
    }
    wrap.innerHTML = orders.map(myOrderCard).join('');
  }

  function renderOrdersFromCache() {
    const ids = state.orderIds || [];
    const orders = ids.map((id) => state.ordersCache[id]).filter(Boolean)
      .sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
    renderOrdersList(orders);
  }

  function loadMyOrders() {
    const cache = state.ordersCache || {};
    const ids = (state.orderIds || []).slice();
    const orders = ids.map((id) => cache[id]).filter(Boolean)
      .sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));
    renderOrdersList(orders);
  }

  function downloadReceipt() {
    const order = state.lastOrder;
    if (!order) {
      toast('No order to save yet.', { warn: true });
      return;
    }
    const lines = [
      'PNF Professional Make-up — ORDER SUMMARY',
      'Pro makeup. Everyday glow.',
      '',
      'Order ID: ' + order.id,
      'Placed: ' + order.placedAt,
      'Customer: ' + order.name,
      'Email: ' + order.email,
      'Phone: +91 ' + order.phone,
      'Payment: ' + order.payment,
      '',
      'DELIVERY ADDRESS',
      order.address,
      order.landmark,
      order.city + ', ' + order.state + ' - ' + order.pincode,
      'Estimated delivery: ' + order.eta,
      '',
      'ITEMS',
      order.items.map((i) => i.qty + ' x ' + i.name + (i.size ? ' (' + i.size + ')' : '') + (i.color ? ' / ' + i.color : '') + ' — ' + money(i.price * i.qty)).join('\n'),
      '',
      'Subtotal: ' + money(order.totals.subtotal),
      'You save: ' + money(order.totals.savings),
      'Delivery: ' + (order.totals.delivery === 0 ? 'Free' : money(order.totals.delivery)),
      'Promo discount: ' + money(order.totals.promoDiscount),
      'TOTAL: ' + money(order.totals.total),
      '',
      'Order details are also sent to our WhatsApp: +91 96146 95569.'
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pnf-order-' + order.id + '.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast('Order details downloaded.');
  }

  /* ---------------------------------------------------------------------
     14. Info modal for footer pages
  --------------------------------------------------------------------- */
  function openInfoModal(key) {
    const info = INFO[key];
    if (!info) {
      toast('This page could not be found.', { warn: true });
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
          '<a class="btn btn--ghost" href="mailto:hello@pnfmakeup.in">Email us</a>' +
        '</div>' +
      '</div>';
    openModal(html);
  }

  /* ---------------------------------------------------------------------
     14b. SEO — per-view metadata and product structured data
  --------------------------------------------------------------------- */
  const SITE_URL = 'https://pnfmakeup.in/';
  const SEO_DEFAULT = {
    title: 'PNF Professional Make-up — Makeup, Skincare & Beauty Online Store India',
    description: 'Shop PNF Professional Make-up for foundations, lipsticks, eyeshadows, skincare and pro beauty tools. Free shipping over ₹1,499 and 30-day returns across India.',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=80'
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
        title: 'Shop makeup, skincare & beauty tools — PNF Professional Make-up',
        description: 'Browse the full PNF Professional Make-up edit: foundations, lipsticks, eyeshadows, skincare, hair care, fragrance and pro brushes. Filter by category, price and rating, with free shipping over ₹1,499.',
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
      if (!state.cart.length) {
        toast('Your bag is empty — let’s find something you love.', { warn: true });
        showView('shop');
        readShopParams(new URLSearchParams());
        renderShop();
        return;
      }
      showView('checkout');
      updateSeo({ title: 'Secure checkout — PNF Professional Make-up', robots: 'noindex, follow', path: '/checkout' });
      setProductSchema(null);
      renderCheckoutSummary();
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    if (section === 'orders') {
      showView('orders');
      updateSeo({ title: 'My orders — PNF Professional Make-up', robots: 'noindex, nofollow', path: '/orders' });
      setProductSchema(null);
      renderOrdersFromCache();
      loadMyOrders();
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    if (section === 'order') {
      if (!state.lastOrder) {
        showView('home');
        return;
      }
      renderOrder(state.lastOrder);
      showView('order');
      updateSeo({ title: 'Order ' + state.lastOrder.id + ' — PNF Professional Make-up', robots: 'noindex, nofollow', path: '/order' });
      setProductSchema(null);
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

  function bindAccountNav() {
    const tabOrders = $('#tabOrders');
    if (tabOrders) tabOrders.addEventListener('click', openOrders);

    const ordersList = $('#ordersList');
    if (ordersList) ordersList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-order-view]');
      if (!btn) return;
      const order = (state.ordersCache || {})[btn.dataset.orderView];
      if (!order) return;
      state.lastOrder = order;
      store.set('lastOrder', order);
      renderOrder(order);
      navigate('#/order');
    });

    /* Newsletter — stored on this device only. */
    const newsForm = $('#newsletterForm');
    if (newsForm) {
      newsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = $('#newsletterEmail');
        const status = $('#newsletterStatus');
        const email = input ? input.value.trim() : '';
        if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) {
          if (status) { status.textContent = 'Enter a valid email address to join.'; status.classList.add('is-error'); }
          if (input) input.focus();
          return;
        }
        store.set('newsletter', email);
        if (status) { status.classList.remove('is-error'); status.textContent = 'You\u2019re in! Use code PNF10 for 10% off your first order.'; }
        if (input) input.value = '';
        toast('You\u2019re in the PNF Professional Make-up club \u2014 code PNF10 is yours.');
      });
    }
  }

  function openOrders() {
    navigate('#/orders');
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
      homeLimits.obsessed = SECTION_PAGE;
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

    $('#cartToggle').addEventListener('click', () => openDrawer('cart'));
    const wishlistToggle = $('#wishlistToggle');
    if (wishlistToggle) wishlistToggle.addEventListener('click', () => openDrawer('wishlist'));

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

    /* Cart drawer promo */
    $('#cartPromoForm').addEventListener('submit', (e) => {
      e.preventDefault();
      applyPromo($('#cartPromo').value);
    });
    $('#applyPromoCheckout').addEventListener('click', () => applyPromo($('#checkoutPromo').value));
    $('#checkoutPromo').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyPromo(e.target.value);
      }
    });

    /* Checkout form */
    const checkoutForm = $('#checkoutForm');
    checkoutForm.addEventListener('submit', placeOrder);
    const useLocation = $('#useLocation');
    if (useLocation) useLocation.addEventListener('click', useCurrentLocation);
    checkoutForm.addEventListener('input', (e) => {
      const name = e.target.name;
      if (checkoutRules[name]) {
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
    $('#downloadReceipt').addEventListener('click', downloadReceipt);

    /* Newsletter + shopper account */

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

  /* ---------------------------------------------------------------------
     18. Storefront data — built locally from the catalog (no backend)
  --------------------------------------------------------------------- */
  function rebuildFeaturedLists() {
    const bySold = PRODUCTS.slice().sort((a, b) => b.sold - a.sold).map((p) => p.id);
    const byDiscount = PRODUCTS.slice().sort((a, b) => pct(b) - pct(a)).map((p) => p.id);
    const take = (arr, n) => arr.slice(0, Math.max(0, Math.min(n, arr.length)));
    TRENDING_IDS.length = 0;
    TRENDING_IDS.push(...take(bySold, 8));
    BEST_IDS.length = 0;
    BEST_IDS.push(...take(bySold, 4));
    FLASH_IDS.length = 0;
    FLASH_IDS.push(...take(byDiscount, 4));
  }

  /* A category owns its products; the product's category name is the source of truth. */
  function categoryProductIds(cat) {
    const ids = cat.productIds.slice();
    PRODUCTS.forEach((p) => { if (p.category === cat.name && ids.indexOf(p.id) === -1) ids.push(p.id); });
    return ids;
  }

  /* Categories are derived from the catalog, so the home grid and filters work offline. */
  let categories = [];

  function buildLocalCategories() {
    categories = storefrontCategories().map((name) => {
      const items = PRODUCTS.filter((p) => p.category === name);
      return {
        id: 'cat-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        name: name,
        img: (items[0] && items[0].img && items[0].img[0]) || '',
        productIds: items.map((p) => p.id),
        order: 0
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
        '<img src="' + imgSrc(c.img, 520) + '" alt="' + escapeHtml(c.name) + ' collection" width="520" height="650" loading="lazy">' +
        '<span class="cat-card__label"><strong>' + escapeHtml(c.name) + '</strong><small>' + count + (count === 1 ? ' product' : ' products') + '</small></span>' +
        '<span class="cat-card__go" aria-hidden="true"><i class="fa-solid fa-arrow-up-right-from-square"></i></span>' +
      '</a>';
    }).join('');
  }

  /* The featured collection cards are catalog edits, not stored documents. */
  let collections = [];

  function buildLocalCollections() {
    const byDate = PRODUCTS.slice().sort((a, b) => a.createdAt - b.createdAt);
    const bySold = PRODUCTS.slice().sort((a, b) => b.sold - a.sold);
    const make = (id, name, list) => ({
      id: id,
      name: name,
      img: (list[0] && list[0].img && list[0].img[0]) || '',
      productIds: list.slice(0, 6).map((p) => p.id),
      order: 0
    });
    collections = [make('new-in', 'New in', byDate), make('best-sellers', 'Best sellers', bySold)];
  }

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
          '<span class="promo__link">' + total + (total === 1 ? ' product' : ' products') + ' <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>' +
        '</div>' +
      '</a>';
    }).join('');
  }

  /* ---- Home sections ---- */
  const HOME_SECTION_KEYS = ['obsessed', 'best', 'flash'];
  const HOME_SECTION_META = {
    obsessed: { label: 'Everyone obsessed', grid: '#trendingGrid', ids: () => TRENDING_IDS, opts: {} },
    best: { label: 'Best sellers forever', grid: '#bestGrid', ids: () => BEST_IDS, opts: { onDark: true } },
    flash: { label: 'Flash sale · limited time', grid: '#flashGrid', ids: () => FLASH_IDS, opts: { stock: true, stockLabel: 'Flash price' } }
  };
  const SECTION_PAGE = 6;
  const homeSections = { flashOffer: '' };
  const homeLimits = { obsessed: SECTION_PAGE, best: SECTION_PAGE, flash: SECTION_PAGE };
  let trendFilter = 'all';

  function sectionIds(key) {
    return HOME_SECTION_META[key].ids().slice();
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
    const list = sectionList(key);
    const limit = homeLimits[key] || SECTION_PAGE;
    renderProducts(grid, list.slice(0, limit), meta.opts);
    const btn = document.querySelector('[data-load-more="' + key + '"]');
    if (btn) btn.hidden = list.length <= limit;
  }

  function renderAllHomeSections() {
    HOME_SECTION_KEYS.forEach((key) => { homeLimits[key] = SECTION_PAGE; renderHomeSection(key); });
    updateStorefrontVisibility();
  }

  function applyFlashOffer() {
    const el = $('#flashOfferText');
    if (!el) return;
    const offer = homeSections.flashOffer || '';
    el.textContent = offer;
    el.hidden = !offer;
  }

  function bindLoadMore() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-load-more]');
      if (!btn) return;
      const key = btn.dataset.loadMore;
      if (!HOME_SECTION_META[key]) return;
      homeLimits[key] = (homeLimits[key] || SECTION_PAGE) + SECTION_PAGE;
      renderHomeSection(key);
    });
  }

  /* ---------------------------------------------------------------------
     19. Loader
  --------------------------------------------------------------------- */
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

  /* ---------------------------------------------------------------------
     20. Boot
  --------------------------------------------------------------------- */
  function init() {
    initLoader();
    const year = $('#footerYear');
    if (year) year.textContent = new Date().getFullYear();

    rebuildFeaturedLists();
    buildLocalCategories();
    buildLocalCollections();
    initHomeGrids();
    renderCategoryGrid();
    renderCollectionGrid();
    renderNavCategories();
    updateStorefrontVisibility();
    renderCart();
    renderWishlist();
    updateBadges();
    syncPromoUI();
    initCountdown();
    initTabs();
    initStickyHeader();
    initReveals();
    bindLoadMore();
    bindAccountNav();
    setupSearch('#searchInput', '#searchSuggest');
    setupSearch('#searchInputMobile', '#searchSuggestMobile');
    bindEvents();
    route();

    if (state.lastOrder) renderOrder(state.lastOrder);
    renderCheckoutSummary();
    syncWishlistButtons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
