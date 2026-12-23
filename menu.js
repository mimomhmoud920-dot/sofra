/* منيو سفرة — منطق الصفحة: العرض، البحث، السلة، ورسالة واتساب */
(function () {
  'use strict';

  var M = window.SOFRA_MENU;
  var R = M.restaurant;
  var STORE = 'sofra-demo-cart-v1';
  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];

  var ALL = M.offers.concat(M.items);
  var byId = {};
  ALL.forEach(function (it) { byId[it.id] = it; });

  var cart = {};
  try { cart = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { cart = {}; }
  Object.keys(cart).forEach(function (k) { if (!byId[k]) delete cart[k]; });

  /* ---------- أدوات ---------- */
  function ar(n) {
    var s = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
    return s.replace(/\d/g, function (d) { return AR[+d]; });
  }
  function money(n) { return ar(n) + ' ج.م'; }
  function norm(s) {
    return (s || '').toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
  }
  var toastEl = null, toastTm = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTm);
    toastTm = setTimeout(function () { toastEl.classList.remove('show'); }, 3400);
  }
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(cart)); } catch (e) {} }

  /* ---------- هيدر ---------- */
  document.title = R.name + ' — المنيو' + (R.demo ? ' | منيو تجريبي' : '');
  document.getElementById('rName').textContent = R.name;
  document.getElementById('barTitle').innerHTML = R.name + '<small>' + R.tagline + '</small>';
  document.getElementById('rMeta').innerHTML =
    '<span><i class="open-dot"></i> مفتوح دلوقتي</span>' +
    '<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>' + R.hours + '</span>' +
    '<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z"/><circle cx="12" cy="10" r="2.4"/></svg>' + R.address + '</span>';
  var callBtn = document.getElementById('callBtn');
  callBtn.addEventListener('click', function () {
    if (R.phone) { location.href = 'tel:' + R.phone.replace(/\D/g, ''); }
    else { toast('رقم المطعم بيتضاف لما المنيو يبقى لمطعم حقيقي.'); }
  });

  /* ---------- الأقسام ---------- */
  var chips = document.getElementById('chips');
  M.categories.forEach(function (c, i) {
    var b = el('<button class="chip' + (i === 0 ? ' active' : '') + '" role="tab" data-cat="' + c.id + '">' + c.name + '</button>');
    b.addEventListener('click', function () {
      var target = document.getElementById('cat-' + c.id);
      if (!target) return;
      var y = target.getBoundingClientRect().top + window.pageYOffset - 118;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
    chips.appendChild(b);
  });

  /* ---------- العروض ---------- */
  var offersSec = document.getElementById('offersSec');
  var offersBox = document.getElementById('offers');
  if (M.offers.length) {
    offersSec.hidden = false;
    M.offers.forEach(function (o) {
      var pct = o.oldPrice ? Math.round((1 - o.price / o.oldPrice) * 100) : 0;
      var card = el(
        '<article class="offer" data-id="' + o.id + '">' +
          (pct ? '<span class="offer-badge">-' + ar(pct) + '٪</span>' : '') +
          '<img src="' + o.img + '" alt="' + o.name + '" loading="lazy" width="112" height="140">' +
          '<div class="offer-body">' +
            '<h3>' + o.name + '</h3>' +
            '<p class="desc">' + o.desc + '</p>' +
            '<div class="prices"><b>' + ar(o.price) + ' ج.م</b>' + (o.oldPrice ? '<span class="was">بدل ' + ar(o.oldPrice) + '</span>' : '') + '</div>' +
            '<div class="act" data-act="' + o.id + '"></div>' +
          '</div>' +
        '</article>'
      );
      offersBox.appendChild(card);
    });
  }

  /* ---------- الأصناف ---------- */
  var body = document.getElementById('menuBody');
  M.categories.forEach(function (c) {
    var items = M.items.filter(function (i) { return i.cat === c.id; });
    if (!items.length) return;
    var block = el(
      '<section class="cat-block" id="cat-' + c.id + '" data-cat="' + c.id + '">' +
        '<h2>' + c.name + '</h2><p class="cat-sub">' + (c.sub || '') + '</p>' +
        '<div class="items"></div>' +
      '</section>'
    );
    var box = block.querySelector('.items');
    items.forEach(function (it) {
      var row = el(
        '<article class="item" data-id="' + it.id + '" data-name="' + norm(it.name + ' ' + it.desc) + '">' +
          '<div class="item-img"><img src="' + it.img + '" alt="' + it.name + '" loading="lazy" width="96" height="96"></div>' +
          '<div class="item-body">' +
            '<h3>' + it.name + '</h3>' +
            '<p>' + it.desc + '</p>' +
            '<div class="row"><span class="price-tag">' + ar(it.price) + ' ج.م' + (it.oldPrice ? '<span class="was">بدل ' + ar(it.oldPrice) + '</span>' : '') + '</span>' +
              '<div class="act" data-act="' + it.id + '"></div>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
      box.appendChild(row);
    });
    body.appendChild(block);
  });

  /* ---------- أزرار الإضافة ---------- */
  var addSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

  function paintAct(id) {
    var holder = document.querySelector('[data-act="' + id + '"]');
    if (!holder) return;
    var q = cart[id] || 0;
    if (!q) {
      holder.innerHTML = '<button class="add-btn" type="button" aria-label="أضف">' + addSvg + '</button>';
      holder.querySelector('button').addEventListener('click', function () { setQty(id, 1); });
    } else {
      holder.innerHTML = '<div class="qty"><button type="button" data-d="-1" aria-label="قلل">−</button><span>' + ar(q) + '</span><button type="button" data-d="1" aria-label="زود">+</button></div>';
      holder.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () { setQty(id, (cart[id] || 0) + Number(b.dataset.d)); });
      });
    }
  }
  function paintAll() { ALL.forEach(function (it) { paintAct(it.id); }); }

  function setQty(id, q) {
    if (q <= 0) delete cart[id]; else cart[id] = Math.min(q, 99);
    save(); paintAct(id); paintCart();
    if (navigator.vibrate) navigator.vibrate(8);
  }

  /* ---------- السلة ---------- */
  var cartbar = document.getElementById('cartbar');
  var cartCount = document.getElementById('cartCount');
  var cartTotal = document.getElementById('cartTotal');

  function totals() {
    var sub = 0, count = 0;
    Object.keys(cart).forEach(function (id) { sub += byId[id].price * cart[id]; count += cart[id]; });
    var type = document.querySelector('input[name="otype"]:checked').value;
    var fee = (type === 'delivery' && sub > 0) ? R.deliveryFee : 0;
    return { sub: sub, count: count, fee: fee, total: sub + fee, type: type };
  }

  function paintCart() {
    var t = totals();
    cartCount.textContent = ar(t.count);
    cartTotal.textContent = ar(t.total);
    cartbar.classList.toggle('show', t.count > 0);

    var lines = document.getElementById('cartLines');
    lines.innerHTML = '';
    Object.keys(cart).forEach(function (id) {
      var it = byId[id];
      var row = el(
        '<div class="cline">' +
          '<img src="' + it.img + '" alt="" width="44" height="44">' +
          '<div class="nm">' + it.name + '<small>' + ar(it.price) + ' ج.م × ' + ar(cart[id]) + '</small></div>' +
          '<div class="qty"><button type="button" data-d="-1" aria-label="قلل">−</button><span>' + ar(cart[id]) + '</span><button type="button" data-d="1" aria-label="زود">+</button></div>' +
        '</div>'
      );
      row.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () { setQty(id, cart[id] + Number(b.dataset.d)); });
      });
      lines.appendChild(row);
    });
    document.getElementById('cartEmpty').hidden = t.count > 0;
    document.getElementById('orderForm').style.display = t.count ? '' : 'none';

    document.getElementById('tSub').textContent = money(t.sub);
    document.getElementById('tDel').textContent = money(t.fee);
    document.getElementById('tTotal').textContent = money(t.total);
    document.getElementById('tDelRow').style.display = t.type === 'delivery' ? '' : 'none';
    document.getElementById('fAddr').style.display = t.type === 'delivery' ? '' : 'none';
  }

  /* ---------- فتح وقفل الورقة ---------- */
  var sheet = document.getElementById('sheet');
  var back = document.getElementById('sheetBack');
  function openSheet() {
    sheet.classList.add('show'); back.classList.add('show');
    sheet.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeSheet() {
    sheet.classList.remove('show'); back.classList.remove('show');
    sheet.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  document.getElementById('openCart').addEventListener('click', openSheet);
  document.getElementById('closeSheet').addEventListener('click', closeSheet);
  back.addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });
  document.querySelectorAll('input[name="otype"]').forEach(function (r) {
    r.addEventListener('change', paintCart);
  });

  /* ---------- البحث ---------- */
  var search = document.getElementById('search');
  var noRes = document.getElementById('noResults');
  search.addEventListener('input', function () {
    var q = norm(search.value.trim());
    var shown = 0;
    document.querySelectorAll('.item').forEach(function (row) {
      var hit = !q || row.dataset.name.indexOf(q) > -1;
      row.style.display = hit ? '' : 'none';
      if (hit) shown++;
    });
    document.querySelectorAll('.cat-block').forEach(function (b) {
      var any = b.querySelectorAll('.item:not([style*="none"])').length > 0;
      b.style.display = any ? '' : 'none';
    });
    offersSec.style.display = q ? 'none' : '';
    noRes.hidden = shown > 0;
  });

  /* ---------- تمييز القسم الحالي ---------- */
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.dataset.cat;
        document.querySelectorAll('.chip').forEach(function (c) {
          c.classList.toggle('active', c.dataset.cat === id);
        });
        var active = document.querySelector('.chip.active');
        if (active) {
          var box = active.parentElement;
          box.scrollTo({ left: active.offsetLeft - box.clientWidth / 2 + active.clientWidth / 2, behavior: 'smooth' });
        }
      });
    }, { rootMargin: '-130px 0px -60% 0px' });
    document.querySelectorAll('.cat-block').forEach(function (b) { obs.observe(b); });
  }

  /* ---------- بناء رسالة الواتساب ---------- */
  function buildMessage(t) {
    var lines = [];
    if (R.demo) lines.push('طلب من المنيو التجريبي (سفرة) — مش طلب حقيقي');
    lines.push(R.name);
    lines.push('—————');
    Object.keys(cart).forEach(function (id) {
      var it = byId[id];
      lines.push(ar(cart[id]) + ' × ' + it.name + ' — ' + ar(it.price * cart[id]) + ' ج.م');
    });
    lines.push('—————');
    lines.push('المجموع: ' + ar(t.sub) + ' ج.م');
    if (t.type === 'delivery') lines.push('التوصيل: ' + ar(t.fee) + ' ج.م');
    lines.push('الإجمالي: ' + ar(t.total) + ' ج.م');
    lines.push('نوع الطلب: ' + (t.type === 'delivery' ? 'توصيل' : 'استلام من الفرع'));
    lines.push('الاسم: ' + document.getElementById('cName').value.trim());
    lines.push('الموبايل: ' + document.getElementById('cPhone').value.trim());
    if (t.type === 'delivery') lines.push('العنوان: ' + document.getElementById('cAddr').value.trim());
    var note = document.getElementById('cNote').value.trim();
    if (note) lines.push('ملاحظات: ' + note);
    return lines.join('\n');
  }

  function bad(field, on) { document.getElementById(field).classList.toggle('err', !!on); }

  document.getElementById('sendOrder').addEventListener('click', function () {
    var t = totals();
    if (!t.count) return;
    var name = document.getElementById('cName').value.trim();
    var phone = document.getElementById('cPhone').value.replace(/\D/g, '');
    var addr = document.getElementById('cAddr').value.trim();
    var okPhone = /^01[0125]\d{8}$/.test(phone) || /^201[0125]\d{8}$/.test(phone);
    var okName = name.length >= 2;
    var okAddr = t.type === 'pickup' || addr.length >= 5;

    bad('fName', !okName); bad('fPhone', !okPhone); bad('fAddr', !okAddr);
    if (!okName) { document.getElementById('cName').focus(); return; }
    if (!okPhone) { document.getElementById('cPhone').focus(); return; }
    if (!okAddr) { document.getElementById('cAddr').focus(); return; }

    var msg = buildMessage(t);
    if (R.demo || !R.whatsapp) { showPreview(msg); return; }
    window.open('https://wa.me/' + R.whatsapp + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });

  /* ---------- معاينة الرسالة ---------- */
  function showPreview(msg) {
    document.getElementById('waPreviewMsg').textContent = msg;
    document.getElementById('orderForm').hidden = true;
    document.getElementById('waPreview').hidden = false;
    sheet.scrollTop = 0;
  }
  document.getElementById('backToForm').addEventListener('click', function () {
    document.getElementById('waPreview').hidden = true;
    document.getElementById('orderForm').hidden = false;
  });

  /* ---------- تهيئة ---------- */
  var note = document.getElementById('sheetNote');
  if (R.demo) note.textContent = R.demoNote;

  var params = new URLSearchParams(location.search);
  if (params.get('open') === 'cart' && !Object.keys(cart).length) {
    cart = { i1: 2, i6: 1, i10: 1 };
  }
  paintAll();
  paintCart();
  if (params.get('open') === 'cart') {
    document.getElementById('cName').value = 'أحمد';
    document.getElementById('cPhone').value = '01000000000';
    document.getElementById('cAddr').value = '٩ شارع ٩، المعادي، الدور التاني';
    paintCart();
    document.documentElement.classList.add('shot');
    openSheet();
  }
})();
