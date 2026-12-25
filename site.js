/* ==========================================================================
   ST INDOOR ZONE — SENIOR MOTION, 3D CURSOR-GLIDE HOROLOGY & COMMERCE ENGINE
   ========================================================================== */
(function () {
  "use strict";

  var SCRIPT_URL = "https://script.google.com/macros/s/AKfycbypeES_mQD72R75tp34eOTV7pRYbgEmIsdKfL8HnxLmR3ro4Yf1xwtlNtCR9C5GvTvfbw/exec";
  var DELIVERY_FEE = 120;
  var WA_NUM = "8801635990895";

  var DOTS = {
    "Black": "#141414",
    "White": "#f2f2f2",
    "Brown": "#8a5a2b",
    "Grey": "#8d9296",
    "Blue-Red": "linear-gradient(135deg,#1f5fbf 50%,#c8202b 50%)",
    "Black-Blue": "linear-gradient(135deg,#111 50%,#1f5fbf 50%)",
    "Black-Green": "linear-gradient(135deg,#111 50%,#1e9d57 50%)"
  };

  var CATALOG = [
    {
      id: "rolex-edition",
      name: "Rolex Edition",
      shortName: "Rolex",
      watermark: "ROLEX",
      tag: "Steel Sport",
      category: "watch",
      lock: "Premium butterfly lock",
      lockType: "butterfly",
      price: 1000,
      img: "rolexpepsi.jpg",
      hoverImg: "rolexpepsi.jpg",
      desc: "Red and blue bezel with a steel body. Sporty look for everyday wear. Fitted with a premium butterfly lock.",
      colors: ["Blue-Red", "Black-Blue", "Black-Green"],
      photos: { "Blue-Red": "rolexpepsi.jpg", "Black-Blue": "rolexpepsi.jpg", "Black-Green": "rolexpepsi.jpg" },
      gallery: ["rolexpepsi.jpg"]
    },
    {
      id: "hublot-spider",
      name: "Hublot Spider",
      shortName: "Spider",
      watermark: "SPIDER",
      tag: "Chain Edition",
      category: "watch",
      lock: "Premium butterfly lock",
      lockType: "butterfly",
      price: 950,
      img: "hublotchain-2.jpeg",
      hoverImg: "hublotchain-1.jpeg",
      desc: "Bold chain-style strap with a statement openwork dial. Made to stand out. Fitted with a premium butterfly lock.",
      colors: ["Black", "White"],
      photos: { "Black": "hublotchain-1.jpeg", "White": "hublotchain-2.jpeg" },
      gallery: ["hublotchain-2.jpeg", "hublotchain-1.jpeg", "hero-spider.jpg"]
    },
    {
      id: "hublot-classic-fusion",
      name: "Hublot Classic Fusion",
      shortName: "Fusion",
      watermark: "FUSION",
      tag: "Signature",
      category: "watch",
      lock: "Deployant folding clasp",
      lockType: "clasp",
      price: 950,
      img: "hublotbelt.jpeg",
      hoverImg: "hublotbelt-1.jpeg",
      desc: "A refined silhouette crafted for everyday and formal wear. Secured with a deployant folding clasp.",
      colors: ["Black", "Brown"],
      photos: { "Black": "hublotbelt.jpeg", "Brown": "hublotbelt-1.jpeg" },
      gallery: ["hublotbelt.jpeg", "hublotbelt-1.jpeg", "hublotbelt-2.jpeg"]
    },
    {
      id: "poedagar-watch",
      name: "Poedagar Watch",
      shortName: "Poedagar",
      watermark: "POEDAGAR",
      tag: "Stainless Steel",
      category: "watch",
      lock: "Premium butterfly lock",
      lockType: "butterfly",
      price: 580,
      img: "poedagar930.jpeg",
      hoverImg: "poedagar930.jpeg",
      desc: "Brushed stainless steel body with deep sunburst blue dial for everyday and formal wear. Fitted with a premium butterfly lock.",
      colors: [],
      photos: {},
      gallery: ["poedagar930.jpeg"]
    },
    {
      id: "titan-classic",
      name: "Titan Classic",
      shortName: "Titan",
      watermark: "TITAN",
      tag: "Minimalist",
      category: "watch",
      lock: "Folding magnetic clasp",
      lockType: "clasp",
      price: 480,
      img: "titanbelt.jpeg",
      hoverImg: "titanbelt-1.jpeg",
      desc: "Clean cushion-case dial for everyday and formal wear. Secured with a sleek folding magnetic clasp.",
      colors: ["Grey", "Black"],
      photos: { "Grey": "titanbelt.jpeg", "Black": "titanbelt-1.jpeg" },
      gallery: ["titanbelt.jpeg", "titanbelt-1.jpeg", "titanbelt-2.jpeg"]
    },
    {
      id: "aura-watch",
      name: "Aura Watch",
      shortName: "Aura",
      watermark: "AURA",
      tag: "Best Value",
      category: "watch",
      lock: "Premium butterfly lock",
      lockType: "butterfly",
      price: 360,
      img: "rolexaura-web.jpg",
      hoverImg: "rolexaura-1.jpeg",
      desc: "Clean dial and a polished finish on a lightweight body. Effortless with formal or casual outfits. Fitted with a premium butterfly lock.",
      colors: ["White", "Black"],
      photos: { "White": "rolexaura-web.jpg", "Black": "rolexaura-1.jpeg" },
      gallery: ["rolexaura-web.jpg", "rolexaura-1.jpeg"]
    },
    {
      id: "first-sling-pucks",
      name: "First Sling Pucks Board Game",
      watermark: "SLING",
      tag: "40% OFF",
      category: "game",
      lock: "2+ players · Compact wooden board",
      lockType: "game",
      price: 600,
      img: "boardpic.jpeg",
      hoverImg: "boardgame-tile.jpg",
      desc: "Fun and engaging tabletop sling pucks board game for family and friend game nights. 40% OFF (was 1,000 BDT).",
      colors: [],
      photos: {},
      gallery: ["boardpic.jpeg", "boardgame-tile.jpg", "board-game.jpeg"]
    }
  ];

  var WATCHES = CATALOG.filter(function (item) { return item.category === "watch"; });
  var prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasFinePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function fm(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function escHtml(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }
  function getProduct(ref) {
    if (typeof ref === "number" || /^\d+$/.test(String(ref))) return CATALOG[+ref];
    for (var i = 0; i < CATALOG.length; i++) {
      if (CATALOG[i].id === ref) return CATALOG[i];
    }
    return null;
  }

  /* --------------------------------------------------------------------------
     1. META PIXEL LEAD TRACKING
     -------------------------------------------------------------------------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="wa.me"],a[href*="m.me"]');
    if (a && window.fbq) fbq("track", "Lead");
  });

  /* --------------------------------------------------------------------------
     2. SPLIT-VELVET CURTAIN PRELOADER
     -------------------------------------------------------------------------- */
  (function initPreloader() {
    var el = document.querySelector(".preloader");
    if (!el) return;
    var seen = false;
    try { seen = sessionStorage.getItem("stz_intro_seen_v2") === "1"; } catch (e) {}
    if (seen || prefersReduced) { el.remove(); return; }
    try { sessionStorage.setItem("stz_intro_seen_v2", "1"); } catch (e) {}
    setTimeout(function () {
      el.classList.add("done");
      setTimeout(function () { if (el.parentNode) el.remove(); }, 950);
    }, 440);
  })();

  /* --------------------------------------------------------------------------
     3. BESPOKE MAGNETIC DUAL-LAYER LUXURY CURSOR (Desktop Fine Pointer)
     -------------------------------------------------------------------------- */
  (function initCursor() {
    if (!hasFinePointer || prefersReduced) return;
    var dot = document.createElement("div");
    dot.className = "lux-cursor-dot";
    var ring = document.createElement("div");
    ring.className = "lux-cursor-ring";
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    var mx = -100, my = -100, rx = -100, ry = -100;
    var active = false;

    window.addEventListener("pointermove", function (e) {
      mx = e.clientX;
      my = e.clientY;
      if (!active) {
        rx = mx; ry = my; active = true;
        document.body.classList.add("cursor-active");
      }
      var el = e.target;
      var inGlide = el && el.closest && el.closest(".glide-viewport, .glide-rail");
      var inView = el && el.closest && el.closest(".pimg, .world-pane, .gal-main, .story-frame");
      var inClick = el && el.closest && el.closest("a, button, select, input, textarea");

      ring.classList.toggle("is-glide", !!inGlide && !el.closest(".glide-arrow"));
      ring.classList.toggle("is-view", !inGlide && !!inView && !inClick);
      ring.classList.toggle("is-hover", !inGlide && !inView && !!inClick);
      if (inGlide && !el.closest(".glide-arrow")) {
        ring.textContent = "\u2039 GLIDE \u203A";
      } else if (!inGlide && inView && !inClick) {
        ring.textContent = "VIEW";
      } else {
        ring.textContent = "";
      }
    }, { passive: true });

    document.addEventListener("mouseleave", function () {
      active = false;
      document.body.classList.remove("cursor-active");
    });

    function tick() {
      if (active && !document.hidden) {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        dot.style.transform = "translate3d(" + mx.toFixed(1) + "px," + my.toFixed(1) + "px,0)";
        ring.style.transform = "translate3d(" + rx.toFixed(1) + "px," + ry.toFixed(1) + "px,0)";
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  })();

  /* --------------------------------------------------------------------------
     4. AMBIENT FLOATING GOLD & EMERALD STARDUST CANVAS
     -------------------------------------------------------------------------- */
  (function initAmbience() {
    if (prefersReduced) return;
    var canvas = document.createElement("canvas");
    canvas.id = "ambience";
    canvas.setAttribute("aria-hidden", "true");
    document.body.insertBefore(canvas, document.body.firstChild);
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var particles = [];
    var count = window.innerWidth < 768 ? 24 : 46;
    var px = 0, py = 0, tx = 0, ty = 0;

    function resize() {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = Math.floor(w * dpr); canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function seed() {
      particles = [];
      for (var i = 0; i < count; i++) {
        var isGold = i % 4 !== 0;
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.9 + Math.random() * 2.5,
          vy: 0.15 + Math.random() * 0.36,
          vx: (Math.random() - 0.5) * 0.2,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.14 + Math.random() * 0.36,
          depth: 0.4 + Math.random() * 1.2,
          color: isGold ? "232, 200, 114" : "32, 204, 168"
        });
      }
    }
    resize(); seed();
    window.addEventListener("resize", function () { resize(); seed(); }, { passive: true });
    if (hasFinePointer) {
      window.addEventListener("pointermove", function (e) {
        tx = (e.clientX / w - 0.5) * 30;
        ty = (e.clientY / h - 0.5) * 20;
      }, { passive: true });
    }
    function frame(now) {
      if (!document.hidden) {
        ctx.clearRect(0, 0, w, h);
        px += (tx - px) * 0.04;
        py += (ty - py) * 0.04;
        var t = now * 0.001;
        for (var i = 0; i < particles.length; i++) {
          var p = particles[i];
          p.y -= p.vy;
          p.x += p.vx + Math.sin(t * 0.55 + p.phase) * 0.18;
          if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }
          if (p.x < -20) p.x = w + 20;
          if (p.x > w + 20) p.x = -20;
          var dx = p.x + px * p.depth;
          var dy = p.y + py * p.depth;
          var a = p.alpha * (0.65 + 0.35 * Math.sin(t * 1.35 + p.phase));
          var g = ctx.createRadialGradient(dx, dy, 0, dx, dy, p.r * 3.5);
          g.addColorStop(0, "rgba(" + p.color + "," + a.toFixed(3) + ")");
          g.addColorStop(1, "rgba(" + p.color + ",0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(dx, dy, p.r * 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  /* --------------------------------------------------------------------------
     5. NAVBAR PROGRESS, SCROLL-DRIVEN DIAL ROTATION & MOBILE DRAWER
     -------------------------------------------------------------------------- */
  (function initNavAndScroll() {
    var nav = document.querySelector(".nav");
    var orbits = document.querySelectorAll(".hero-orbit");
    var bar = null;
    if (nav) {
      bar = document.createElement("div");
      bar.className = "nav-progress";
      nav.appendChild(bar);
    }

    function onScroll() {
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      if (nav) nav.classList.toggle("scrolled", y > 24);
      if (bar) {
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = (docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0).toFixed(2) + "%";
      }
      if (!prefersReduced && orbits.length) {
        var deg = (y * 0.08).toFixed(2);
        orbits.forEach(function (o) { o.style.transform = "rotate(" + deg + "deg)"; });
      }
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var toggle = document.getElementById("menuToggle");
    var mobileMenu = document.getElementById("mobileMenu");
    if (toggle && mobileMenu) {
      function setOpen(open) {
        toggle.classList.toggle("open", open);
        toggle.setAttribute("aria-expanded", String(open));
        mobileMenu.classList.toggle("open", open);
        mobileMenu.setAttribute("aria-hidden", String(!open));
        document.body.classList.toggle("modal-open", open);
      }
      toggle.addEventListener("click", function () { setOpen(!mobileMenu.classList.contains("open")); });
      mobileMenu.addEventListener("click", function (e) { if (e.target.tagName === "A" || e.target === mobileMenu) setOpen(false); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && mobileMenu.classList.contains("open")) setOpen(false); });
    }
  })();

  /* --------------------------------------------------------------------------
     6. SHOWSTOPPER: 3D CURSOR-GLIDE ALL-WATCHES SHOWCASE (index.html & watch.html)
     Glide cursor left <-> right, drag/swipe, scrub rail, or click to view all 6 watches with live details!
     -------------------------------------------------------------------------- */
  var commerceApi = null; // exposed by initCommerce below

  function initHorologyGlide() {
    var hosts = document.querySelectorAll("[data-watch-stage]");
    if (!hosts.length) return;

    hosts.forEach(function (host) {
      var isWatchPage = host.getAttribute("data-watch-stage") === "salon";
      var startIdx = 2; // Start centered on Hublot Classic Fusion so both flanks have rich 3D depth!

      host.innerHTML =
        '<div class="glide-watermark" aria-hidden="true">' + escHtml(WATCHES[startIdx].watermark) + '</div>' +
        '<div class="wrap">' +
          '<div class="glide-header">' +
            '<div>' +
              '<div class="eyebrow left">' + (isWatchPage ? "Interactive 3D Watch Salon" : "All 6 Timepieces · Interactive Stage") + '</div>' +
              '<h2 class="title">' + (isWatchPage ? 'Glide through every <em>masterpiece</em>' : 'Slide to explore <em>all watches</em>') + '</h2>' +
            '</div>' +
            '<div class="glide-hint">' +
              '<span class="glide-hint-arrows" aria-hidden="true">&lsaquo; &mdash; &rsaquo;</span>' +
              '<span>Move cursor or slide left &harr; right</span>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="glide-viewport" tabindex="0" role="region" aria-label="Interactive 3D Watch Carousel — move cursor or drag left and right">' +
          '<button type="button" class="glide-arrow prev" aria-label="Previous watch">&lsaquo;</button>' +
          '<button type="button" class="glide-arrow next" aria-label="Next watch">&rsaquo;</button>' +
          '<div class="glide-stage">' +
            WATCHES.map(function (w, idx) {
              return '<div class="glide-card" data-gidx="' + idx + '" data-id="' + escHtml(w.id) + '">' +
                '<div class="glide-card-glint"></div>' +
                '<span class="glide-card-badge">0' + (idx + 1) + ' &middot; ' + escHtml(w.tag) + '</span>' +
                '<img src="' + escHtml(w.img) + '" alt="' + escHtml(w.name) + '" draggable="false">' +
                '<div class="glide-card-foot"><b>' + escHtml(w.name) + '</b><span>' + fm(w.price) + ' BDT</span></div>' +
              '</div>';
            }).join("") +
          '</div>' +
        '</div>' +

        '<div class="wrap">' +
          '<div class="glide-scrubber-wrap">' +
            '<div class="glide-rail" aria-label="Scrub across all 6 watches">' +
              '<div class="glide-rail-fill"></div>' +
              '<div class="glide-needle"></div>' +
              WATCHES.map(function (w, idx) {
                return '<button type="button" class="glide-stop' + (idx === startIdx ? " active" : "") + '" data-gstop="' + idx + '" aria-label="Show ' + escHtml(w.name) + '">' +
                  '<i></i><span>0' + (idx + 1) + ' ' + escHtml(w.shortName || w.name.split(" ")[0]) + '</span>' +
                '</button>';
              }).join("") +
            '</div>' +
          '</div>' +

          '<div class="glide-details spot-card">' +
            '<div class="gd-left">' +
              '<div class="gd-top"><span class="gd-index"></span><span class="gd-tag"></span></div>' +
              '<h3 class="gd-name"></h3>' +
              '<p class="gd-desc"></p>' +
              '<div class="gd-swatches"></div>' +
            '</div>' +
            '<div class="gd-right">' +
              '<div class="gd-price-row"><div class="gd-price"></div><span class="gd-warranty">1 Year Warranty</span></div>' +
              '<dl class="gd-specs"></dl>' +
              '<div class="gd-actions">' +
                '<button type="button" class="btn btn-gold gd-add" data-magnetic>Add to Cart</button>' +
                '<button type="button" class="btn btn-line gd-qv">Inspect Angles</button>' +
                '<a class="btn btn-line gd-wa" target="_blank" rel="noopener">WhatsApp</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';

      var viewport = host.querySelector(".glide-viewport");
      var cards = Array.prototype.slice.call(host.querySelectorAll(".glide-card"));
      var stops = Array.prototype.slice.call(host.querySelectorAll(".glide-stop"));
      var rail = host.querySelector(".glide-rail");
      var railFill = host.querySelector(".glide-rail-fill");
      var needle = host.querySelector(".glide-needle");
      var watermark = host.querySelector(".glide-watermark");
      var detailsBox = host.querySelector(".glide-details");

      var gdIndex = host.querySelector(".gd-index");
      var gdTag = host.querySelector(".gd-tag");
      var gdName = host.querySelector(".gd-name");
      var gdDesc = host.querySelector(".gd-desc");
      var gdSwatches = host.querySelector(".gd-swatches");
      var gdPrice = host.querySelector(".gd-price");
      var gdSpecs = host.querySelector(".gd-specs");
      var gdAdd = host.querySelector(".gd-add");
      var gdQv = host.querySelector(".gd-qv");
      var gdWa = host.querySelector(".gd-wa");

      var maxIdx = WATCHES.length - 1;
      var currentPos = startIdx;
      var targetPos = startIdx;
      var activeIdx = -1;
      var selectedColors = {};
      var lockCursorUntil = 0;

      // Drag/swipe state
      var isDragging = false;
      var dragStartX = 0;
      var dragStartPos = 0;
      var draggedDist = 0;

      function renderDetails(idx) {
        if (idx === activeIdx) return;
        activeIdx = idx;
        var w = WATCHES[idx];
        var chosenCol = selectedColors[w.id] || (w.colors.length ? w.colors[0] : "");

        detailsBox.classList.add("swapping");
        setTimeout(function () { detailsBox.classList.remove("swapping"); }, 140);

        watermark.textContent = w.watermark;
        gdIndex.textContent = "0" + (idx + 1) + " / 0" + WATCHES.length;
        gdTag.textContent = w.tag;
        gdName.textContent = w.name;
        gdDesc.textContent = w.desc;
        gdPrice.innerHTML = fm(w.price) + "<small>BDT</small>";
        gdSpecs.innerHTML =
          "<dt>Lock</dt><dd>" + escHtml(w.lock) + "</dd>" +
          "<dt>Colours</dt><dd>" + escHtml(w.colors.length ? w.colors.join(" \u00b7 ") : "Single colour") + "</dd>" +
          "<dt>In the box</dt><dd>Premium box, chain cutter, extra battery</dd>";

        if (w.colors.length) {
          gdSwatches.innerHTML = w.colors.map(function (c) {
            var bg = DOTS[c] || "#888";
            return '<button type="button" class="swatch-btn gd-col' + (c === chosenCol ? " active" : "") + '" data-col="' + escHtml(c) + '">' +
              '<i class="dot" style="background:' + bg + '"></i>' + escHtml(c) + '</button>';
          }).join("");
        } else {
          gdSwatches.innerHTML = '<span class="swatch-btn active" style="cursor:default"><i class="dot" style="background:#1c5fa8"></i>Stainless Steel</span>';
        }

        gdWa.href = "https://wa.me/" + WA_NUM + "?text=" + encodeURIComponent("Hi ST Indoor Zone, I want to order the " + w.name + " (" + w.price + " BDT).");

        stops.forEach(function (st, si) { st.classList.toggle("active", si === idx); });
      }

      // Live colour switch inside Details Panel -> updates active 3D center watch photo!
      gdSwatches.addEventListener("click", function (e) {
        var btn = e.target.closest(".gd-col");
        if (!btn) return;
        var w = WATCHES[activeIdx];
        var col = btn.getAttribute("data-col");
        selectedColors[w.id] = col;
        gdSwatches.querySelectorAll(".gd-col").forEach(function (b) { b.classList.toggle("active", b === btn); });
        var newPhoto = (w.photos && w.photos[col]) || w.img;
        var imgEl = cards[activeIdx].querySelector("img");
        if (imgEl && newPhoto) {
          imgEl.style.opacity = "0.35";
          setTimeout(function () { imgEl.src = newPhoto; imgEl.style.opacity = "1"; }, 120);
        }
      });

      gdAdd.addEventListener("click", function () {
        var w = WATCHES[activeIdx];
        var col = selectedColors[w.id] || (w.colors.length ? w.colors[0] : "");
        if (commerceApi) commerceApi.add(w, col, gdAdd);
      });

      gdQv.addEventListener("click", function () {
        if (commerceApi) commerceApi.quickView(WATCHES[activeIdx]);
      });

      // Cursor Left <-> Right Continuous Scrubbing over the 3D Watch Stage & Scrubber Rail!
      function scrubFromClientX(clientX, rect) {
        var norm = (clientX - rect.left) / Math.max(1, rect.width);
        // Remap 9%..91% to 0..1 so edges comfortably lock onto first & last watch
        var mapped = Math.max(0, Math.min(1, (norm - 0.09) / 0.82));
        targetPos = mapped * maxIdx;
      }

      if (hasFinePointer) {
        viewport.addEventListener("pointermove", function (e) {
          if (isDragging) return;
          if (Date.now() < lockCursorUntil) return;
          if (e.target.closest(".glide-arrow")) return;
          scrubFromClientX(e.clientX, viewport.getBoundingClientRect());
        }, { passive: true });

        viewport.addEventListener("pointerleave", function () {
          if (!isDragging) targetPos = Math.round(targetPos);
        });

        rail.addEventListener("pointermove", function (e) {
          scrubFromClientX(e.clientX, rail.getBoundingClientRect());
        }, { passive: true });

        rail.addEventListener("pointerleave", function () {
          targetPos = Math.round(targetPos);
        });
      }

      // Pointer Drag / Touch Swipe physics
      viewport.addEventListener("pointerdown", function (e) {
        if (e.target.closest(".glide-arrow")) return;
        isDragging = true;
        dragStartX = e.clientX;
        dragStartPos = currentPos;
        draggedDist = 0;
        if (viewport.setPointerCapture) {
          try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
        }
      });

      window.addEventListener("pointermove", function (e) {
        if (!isDragging) return;
        var dx = e.clientX - dragStartX;
        draggedDist = Math.abs(dx);
        var stepPx = window.innerWidth < 768 ? 190 : 250;
        targetPos = Math.max(0, Math.min(maxIdx, dragStartPos - dx / stepPx));
      }, { passive: true });

      window.addEventListener("pointerup", function () {
        if (!isDragging) return;
        isDragging = false;
        targetPos = Math.round(targetPos);
        lockCursorUntil = Date.now() + 700;
      });

      // Click flanking card to jump & lock cleanly, or click center card to Quick View!
      cards.forEach(function (card, idx) {
        card.addEventListener("click", function () {
          if (draggedDist > 10) return;
          if (idx === activeIdx) {
            if (commerceApi) commerceApi.quickView(WATCHES[idx]);
          } else {
            targetPos = idx;
            lockCursorUntil = Date.now() + 950;
          }
        });
      });

      // Arrows, scrubber stop clicks, and keyboard navigation
      host.querySelector(".glide-arrow.prev").addEventListener("click", function () {
        targetPos = Math.max(0, Math.round(targetPos) - 1);
        lockCursorUntil = Date.now() + 950;
      });
      host.querySelector(".glide-arrow.next").addEventListener("click", function () {
        targetPos = Math.min(maxIdx, Math.round(targetPos) + 1);
        lockCursorUntil = Date.now() + 950;
      });
      stops.forEach(function (st, idx) {
        st.addEventListener("click", function () {
          targetPos = idx;
          lockCursorUntil = Date.now() + 950;
        });
      });
      viewport.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          targetPos = Math.max(0, Math.round(targetPos) - 1);
          lockCursorUntil = Date.now() + 950;
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          targetPos = Math.min(maxIdx, Math.round(targetPos) + 1);
          lockCursorUntil = Date.now() + 950;
        }
      });

      // 60FPS Spring Coverflow Renderer
      function layout3D() {
        var spacing = window.innerWidth < 768 ? 195 : 295;
        var nearest = Math.max(0, Math.min(maxIdx, Math.round(currentPos)));
        renderDetails(nearest);

        var pct = (currentPos / maxIdx) * 100;
        railFill.style.width = pct.toFixed(2) + "%";
        needle.style.left = pct.toFixed(2) + "%";
        watermark.style.transform = "translateX(calc(-50% + " + ((nearest - currentPos) * 90).toFixed(1) + "px))";

        for (var i = 0; i < cards.length; i++) {
          var off = i - currentPos;
          var absOff = Math.abs(off);
          var tx = off * spacing;
          var tz = -absOff * 190;
          var ry = Math.max(-56, Math.min(56, off * -26));
          var sc = Math.max(0.66, 1 - absOff * 0.13);
          var op = Math.max(0, 1 - absOff * 0.30);
          var blur = absOff > 0.45 ? Math.min(3.5, (absOff - 0.45) * 1.4) : 0;

          var c = cards[i];
          c.style.transform =
            "translate3d(" + tx.toFixed(1) + "px, 0, " + tz.toFixed(1) + "px) " +
            "rotateY(" + ry.toFixed(2) + "deg) scale(" + sc.toFixed(3) + ")";
          c.style.opacity = op.toFixed(3);
          c.style.zIndex = String(30 - Math.round(absOff * 5));
          c.style.filter = blur > 0.05 ? "blur(" + blur.toFixed(2) + "px) brightness(" + Math.max(0.5, 1 - absOff * 0.22).toFixed(2) + ")" : "";
          c.classList.toggle("is-center", absOff < 0.35);
          c.style.pointerEvents = op < 0.08 ? "none" : "auto";
        }
      }

      layout3D();
      if (!prefersReduced) {
        function animLoop() {
          if (!document.hidden) {
            var diff = targetPos - currentPos;
            if (Math.abs(diff) > 0.0008) {
              currentPos += diff * 0.11;
              layout3D();
            }
          }
          requestAnimationFrame(animLoop);
        }
        requestAnimationFrame(animLoop);
      } else {
        // Under reduced motion, snap immediately on interactions
        setInterval(function () {
          if (currentPos !== targetPos) { currentPos = targetPos; layout3D(); }
        }, 120);
      }
      window.addEventListener("resize", layout3D, { passive: true });
    });
  }

  /* --------------------------------------------------------------------------
     7. UNIVERSAL SCROLL REVEALS, COUNTERS, 3D TILT & MAGNETIC BUTTONS
     -------------------------------------------------------------------------- */
  (function initReveals() {
    document.querySelectorAll("[data-stagger]").forEach(function (group) {
      var step = parseInt(group.getAttribute("data-stagger"), 10) || 90;
      group.querySelectorAll(":scope > [data-reveal]").forEach(function (el, idx) {
        if (!el.style.getPropertyValue("--delay")) el.style.setProperty("--delay", (idx * step) + "ms");
      });
    });

    var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    if (!nodes.length || prefersReduced || !("IntersectionObserver" in window)) return;

    var vh = window.innerHeight || 900;
    var belowFold = [];
    nodes.forEach(function (n) {
      if (n.getBoundingClientRect().top > vh * 0.94) {
        n.classList.add("pending");
        belowFold.push(n);
      }
    });
    if (!belowFold.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.remove("pending");
          en.target.classList.add("revealed");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -24px 0px" });
    belowFold.forEach(function (n) { io.observe(n); });
  })();

  (function initCounters() {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    function animate(el) {
      var target = parseInt(el.getAttribute("data-count"), 10) || 0;
      var prefix = el.getAttribute("data-prefix") || "";
      var suffix = el.getAttribute("data-suffix") || "";
      if (prefersReduced) { el.textContent = prefix + fm(target) + suffix; return; }
      var start = performance.now();
      function tick(now) {
        var p = Math.min(1, (now - start) / 1200);
        el.textContent = prefix + fm(Math.round(target * (1 - Math.pow(1 - p, 4)))) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
    if (!("IntersectionObserver" in window)) { counters.forEach(animate); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animate(en.target); io.unobserve(en.target); }
      });
    }, { threshold: 0.35 });
    counters.forEach(function (c) { io.observe(c); });
  })();

  function bindMicroInteractions() {
    if (!hasFinePointer || prefersReduced) return;
    document.querySelectorAll(".spot-card").forEach(function (card) {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = "1";
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var x = e.clientX - r.left, y = e.clientY - r.top;
        card.style.setProperty("--mx", x.toFixed(1) + "px");
        card.style.setProperty("--my", y.toFixed(1) + "px");
        if (card.hasAttribute("data-tilt")) {
          var rx = ((y / r.height) - 0.5) * -6;
          var ry = ((x / r.width) - 0.5) * 6;
          card.style.transform = "perspective(950px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) translateY(-6px)";
        }
      });
      card.addEventListener("pointerleave", function () {
        if (card.hasAttribute("data-tilt")) card.style.transform = "";
      });
    });

    document.querySelectorAll("[data-magnetic]").forEach(function (btn) {
      if (btn.dataset.magBound) return;
      btn.dataset.magBound = "1";
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.2;
        btn.style.transform = "translate(" + dx.toFixed(1) + "px," + (dy - 2).toFixed(1) + "px)";
      });
      btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
    });

    // Hover zoom magnifier on Board Game gallery
    var galMain = document.querySelector(".gal-main");
    if (galMain) {
      galMain.addEventListener("pointermove", function (e) {
        var r = galMain.getBoundingClientRect();
        galMain.style.setProperty("--zx", (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%");
        galMain.style.setProperty("--zy", (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%");
        galMain.classList.add("zooming");
      });
      galMain.addEventListener("pointerleave", function () { galMain.classList.remove("zooming"); });
    }
  }

  /* --------------------------------------------------------------------------
     8. HERO ARCH SLIDESHOW, CHAT POPOVER & PRIVACY TOC
     -------------------------------------------------------------------------- */
  (function initHeroArch() {
    var arch = document.getElementById("heroArch");
    if (!arch) return;
    var slides = arch.querySelectorAll(".arch-slide");
    var dots = arch.querySelectorAll(".arch-dots button");
    var capTitle = document.getElementById("archTitle");
    var capSub = document.getElementById("archSub");
    var idx = 0, timer = null;
    function show(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle("active", i === idx); });
      dots.forEach(function (d, i) { d.classList.toggle("active", i === idx); });
      if (capTitle) capTitle.textContent = slides[idx].getAttribute("data-title") || "";
      if (capSub) capSub.textContent = slides[idx].getAttribute("data-sub") || "";
    }
    function start() {
      if (prefersReduced) return;
      clearInterval(timer);
      timer = setInterval(function () { show(idx + 1); }, 4800);
    }
    dots.forEach(function (d, i) { d.addEventListener("click", function () { show(i); start(); }); });
    show(0); start();
  })();

  (function initChatPopover() {
    var btn = document.getElementById("chatBtn");
    var menu = document.getElementById("chatMenu");
    if (!btn || !menu) return;
    function set(v) { menu.hidden = !v; btn.setAttribute("aria-expanded", String(v)); }
    btn.addEventListener("click", function (e) { e.stopPropagation(); set(menu.hidden); });
    document.addEventListener("click", function (e) { if (!menu.contains(e.target)) set(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
  })();

  (function initPrivacyToc() {
    var toc = document.getElementById("docToc");
    if (!toc) return;
    var links = Array.prototype.slice.call(toc.querySelectorAll("a[href^='#']"));
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
    if (!sections.length) return;
    function update() {
      var pos = window.scrollY + 150;
      var activeId = sections[0].id;
      for (var i = 0; i < sections.length; i++) if (sections[i].offsetTop <= pos) activeId = sections[i].id;
      links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + activeId); });
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
  })();

  /* --------------------------------------------------------------------------
     9. UNIFIED CART, QUICK-VIEW LIGHTBOX, COLOUR PICKER & CHECKOUT ENGINE
     -------------------------------------------------------------------------- */
  (function initCommerce() {
    var cartBtn = document.getElementById("openCart");
    if (!cartBtn) return;

    var chrome = document.createElement("div");
    chrome.innerHTML =
      '<div class="lux-toast" id="luxToast" role="status" aria-live="polite"></div>' +
      '<div class="overlay" id="qvOv" hidden>' +
        '<div class="modal qv-modal" role="dialog" aria-label="Product quick view">' +
          '<div class="qv-grid">' +
            '<div class="qv-media"><div class="qv-stage"><img id="qvImg" src="" alt=""></div><div class="qv-thumbs" id="qvThumbs"></div></div>' +
            '<div class="qv-info">' +
              '<button class="x qv-close" type="button" id="qvX" aria-label="Close preview">&times;</button>' +
              '<div class="eyebrow left" style="margin-bottom:4px" id="qvCat">Horology</div>' +
              '<h3 id="qvTitle" style="padding-right:42px"></h3>' +
              '<div class="price" id="qvPrice" style="margin-bottom:4px"></div>' +
              '<p id="qvDesc" style="margin:0 0 6px"></p>' +
              '<dl class="pdet" id="qvSpecs"></dl>' +
              '<div id="qvColorsWrap"><div style="font-size:11.5px;letter-spacing:.2em;text-transform:uppercase;color:#d4af37;margin-bottom:8px">Select Colour</div><div class="pcol" id="qvColors"></div></div>' +
              '<div class="pact" style="margin-top:auto;padding-top:12px">' +
                '<button class="btn btn-gold" type="button" id="qvAdd">Add to Cart</button>' +
                '<a class="btn btn-line" id="qvWa" target="_blank" rel="noopener">WhatsApp</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="overlay" id="pickOv" hidden>' +
        '<div class="modal" role="dialog" aria-label="Choose your colour">' +
          '<h3>Choose your colour</h3><p id="pickName"></p><div class="opts" id="pickOpts"></div>' +
          '<button class="btn btn-line" type="button" id="pickX" style="width:100%">Cancel</button>' +
        '</div>' +
      '</div>' +
      '<div class="overlay" id="coOv" hidden>' +
        '<form class="modal wide" id="coForm" aria-label="Order details">' +
          '<h3>Your details</h3><p>Cash on Delivery all over Bangladesh. We confirm by phone or email.</p>' +
          '<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">' +
          '<label class="fld">Full name<input name="name" required autocomplete="name"></label>' +
          '<label class="fld">Phone<input name="phone" type="tel" required pattern="01[0-9]{9}" placeholder="01XXXXXXXXX" autocomplete="tel"></label>' +
          '<label class="fld">Email<input name="email" type="email" required autocomplete="email"></label>' +
          '<label class="fld">Full address<textarea name="address" rows="3" required autocomplete="street-address"></textarea></label>' +
          '<button class="btn btn-gold" type="submit" id="coBtn" style="width:100%;margin-bottom:10px">Place order</button>' +
          '<button class="btn btn-line" type="button" id="coX" style="width:100%">Back</button>' +
        '</form>' +
      '</div>' +
      '<div class="overlay" id="drOv" style="z-index:88" hidden></div>' +
      '<button type="button" id="cartBar" class="cart-bar" hidden aria-label="View cart">' +
        '<svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 11h10.2L20 7H6.2M9 20h.01M17 20h.01" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '<span>View Cart (<span id="barCnt">0</span>) <small>&middot; <span id="barTot"></span></small></span>' +
      '</button>' +
      '<aside class="drawer" id="drawer" aria-label="Your cart">' +
        '<div class="dr-head"><h3>Your Cart</h3><button class="x" type="button" id="closeCart" aria-label="Close cart">&times;</button></div>' +
        '<div class="dr-scroll">' +
          '<div class="dr-body" id="items"></div>' +
          '<div class="dr-foot" id="foot" hidden>' +
            '<div class="dr-sum">Order summary</div>' +
            '<div class="row"><span>Subtotal</span><span id="sub"></span></div>' +
            '<div class="row gold"><span>Delivery charge</span><span>' + DELIVERY_FEE + ' BDT</span></div>' +
            '<div class="row grand"><span>Total to pay</span><span id="tot"></span></div>' +
            '<div class="note">Flat ' + DELIVERY_FEE + ' BDT delivery charge for the whole order (Cash on Delivery).</div>' +
            '<button class="btn btn-gold" type="button" id="goOrder">Proceed to Order</button>' +
            '<button class="btn btn-line" type="button" id="cont">Continue Shopping</button>' +
          '</div>' +
        '</div>' +
      '</aside>';
    document.body.appendChild(chrome);

    var $ = function (id) { return document.getElementById(id); };
    var cart = [];
    try { cart = JSON.parse(localStorage.getItem("stz_cart") || "[]"); } catch (e) {}

    function save() { try { localStorage.setItem("stz_cart", JSON.stringify(cart)); } catch (e) {} }
    function syncModalState() {
      var anyOpen = $("drawer").classList.contains("open") || !$("pickOv").hidden || !$("coOv").hidden || !$("qvOv").hidden;
      document.body.classList.toggle("modal-open", anyOpen);
    }
    function openOverlay(id, show) { $(id).hidden = !show; syncModalState(); }
    function setDrawer(open) { $("drawer").classList.toggle("open", open); $("drOv").hidden = !open; syncModalState(); }

    var toastTimer = null;
    function showToast(msg) {
      var t = $("luxToast");
      if (!t) return;
      t.textContent = msg;
      t.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2200);
    }

    function flashBtn(btn) {
      if (!btn) return;
      var orig = btn.getAttribute("data-orig-label") || btn.textContent;
      btn.setAttribute("data-orig-label", orig);
      btn.textContent = "Added \u2713";
      setTimeout(function () { btn.textContent = orig; }, 1200);
    }

    function addToCart(p, col, btnRef) {
      var key = p.name + (col ? " - " + col : "");
      var existing = cart.filter(function (i) { return i.key === key; })[0];
      if (existing) existing.qty++;
      else cart.push({ key: key, name: p.name, colour: col || "", price: p.price, qty: 1, img: (p.photos && col && p.photos[col]) || p.img });
      save();
      if (window.fbq) fbq("track", "AddToCart", { content_name: key, value: p.price, currency: "BDT" });
      openOverlay("pickOv", false);
      renderCart();
      flashBtn(btnRef);
      showToast("Added " + key + " to cart");
      cartBtn.classList.add("bump");
      setTimeout(function () { cartBtn.classList.remove("bump"); }, 420);
    }

    function changeQty(key, delta) {
      cart.forEach(function (i) { if (i.key === key) i.qty += delta; });
      cart = cart.filter(function (i) { return i.qty > 0; });
      save(); renderCart();
    }

    function renderCart() {
      var n = 0, sub = 0, html = "";
      cart.forEach(function (i) {
        n += i.qty; sub += i.price * i.qty;
        var dc = DOTS[i.colour];
        html += '<div class="ci2"><img src="' + escHtml(i.img) + '" alt="" onerror="this.style.visibility=\'hidden\'">' +
          '<div class="ci2-t"><b>' + escHtml(i.name) + '</b>' +
          (i.colour ? '<span class="ci2-c"><i style="background:' + (dc || "#888") + '"></i>' + escHtml(i.colour) + '</span>' : '') +
          '<small>' + fm(i.price) + ' BDT each</small><div class="ci2-r"><div class="qty">' +
          '<button type="button" data-k="' + escHtml(i.key) + '" data-d="-1" aria-label="Remove one">\u2212</button><span>' + i.qty + '</span>' +
          '<button type="button" data-k="' + escHtml(i.key) + '" data-d="1" aria-label="Add one">+</button></div>' +
          '<strong>' + fm(i.price * i.qty) + ' BDT</strong></div></div>' +
          '<button type="button" class="rm" data-k="' + escHtml(i.key) + '" data-d="-999" aria-label="Remove item">&times;</button></div>';
      });
      $("items").innerHTML = html || '<div class="empty">Your cart is empty.<br><span style="font-size:13.5px;color:#6b8580">Slide through our watches or board game to begin.</span></div>';
      if ($("cnt")) $("cnt").textContent = n;
      $("barCnt").textContent = n;
      $("barTot").textContent = fm(sub) + " BDT";
      $("cartBar").hidden = !n;
      $("foot").hidden = !n;
      $("sub").textContent = fm(sub) + " BDT";
      $("tot").textContent = fm(sub + DELIVERY_FEE) + " BDT";
      document.body.classList.toggle("has-cart", n > 0);
    }

    var qvProduct = null, qvSelectedColor = "";
    function openQuickView(p) {
      qvProduct = p;
      qvSelectedColor = (p.colors && p.colors.length) ? p.colors[0] : "";
      $("qvCat").textContent = p.category === "game" ? "Board Game" : "Signature Horology";
      $("qvTitle").textContent = p.name;
      $("qvPrice").innerHTML = fm(p.price) + "<small>BDT</small>";
      $("qvDesc").textContent = p.desc;
      $("qvSpecs").innerHTML = p.category === "game"
        ? '<dt>Players</dt><dd>2+ players</dd><dt>Offer</dt><dd>40% OFF (was 1,000 BDT)</dd><dt>Delivery</dt><dd>All over Bangladesh (120 BDT COD)</dd>'
        : '<dt>Lock</dt><dd>' + escHtml(p.lock) + '</dd><dt>Warranty</dt><dd>1 year machine warranty</dd><dt>Included</dt><dd>Premium box, chain cutter, extra battery</dd><dt>Delivery</dt><dd>120 BDT all over Bangladesh (COD)</dd>';
      var imgs = p.gallery && p.gallery.length ? p.gallery : [p.img];
      $("qvImg").src = imgs[0]; $("qvImg").alt = p.name;
      $("qvThumbs").innerHTML = imgs.map(function (src, idx) {
        return '<button type="button" class="' + (idx === 0 ? "on" : "") + '" data-qvsrc="' + escHtml(src) + '"><img src="' + escHtml(src) + '" alt=""></button>';
      }).join("");
      if (p.colors && p.colors.length) {
        $("qvColorsWrap").hidden = false;
        $("qvColors").innerHTML = p.colors.map(function (c, idx) {
          return '<button type="button" class="swatch-btn' + (idx === 0 ? " active" : "") + '" data-qvc="' + escHtml(c) + '"><i class="dot" style="background:' + (DOTS[c] || "#888") + '"></i>' + escHtml(c) + '</button>';
        }).join("");
      } else {
        $("qvColorsWrap").hidden = true;
      }
      $("qvWa").href = "https://wa.me/" + WA_NUM + "?text=" + encodeURIComponent("Hi ST Indoor Zone, I want to order " + p.name + " (" + p.price + " BDT).");
      openOverlay("qvOv", true);
    }

    commerceApi = { add: addToCart, quickView: openQuickView };

    document.addEventListener("click", function (e) {
      var t = e.target, b;
      if ((b = t.closest(".card-swatch"))) {
        e.preventDefault(); e.stopPropagation();
        var card = b.closest(".pcard");
        var prod = getProduct(b.getAttribute("data-id") || (card && card.getAttribute("data-id")));
        var col = b.getAttribute("data-color");
        if (card && prod) {
          card.querySelectorAll(".card-swatch").forEach(function (s) { s.classList.toggle("active", s === b); });
          card.setAttribute("data-selected-color", col);
          var mainImg = card.querySelector(".pimg .main-img");
          var pimgBox = card.querySelector(".pimg");
          if (mainImg) { mainImg.src = (prod.photos && prod.photos[col]) || prod.img; if (pimgBox) pimgBox.classList.add("swatch-locked"); }
        }
        return;
      }
      if ((b = t.closest(".qv-btn"))) { e.preventDefault(); e.stopPropagation(); var qp = getProduct(b.getAttribute("data-id")); if (qp) openQuickView(qp); return; }
      if ((b = t.closest("#qvThumbs button"))) { $("qvImg").src = b.getAttribute("data-qvsrc"); $("qvThumbs").querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); }); return; }
      if ((b = t.closest("#qvColors button"))) {
        qvSelectedColor = b.getAttribute("data-qvc");
        $("qvColors").querySelectorAll("button").forEach(function (x) { x.classList.toggle("active", x === b); });
        if (qvProduct && qvProduct.photos && qvProduct.photos[qvSelectedColor]) $("qvImg").src = qvProduct.photos[qvSelectedColor];
        return;
      }
      if (t.id === "qvAdd" && qvProduct) { addToCart(qvProduct, qvSelectedColor, t); openOverlay("qvOv", false); return; }
      if (t.id === "qvOv" || t.id === "qvX") { openOverlay("qvOv", false); return; }
      if ((b = t.closest(".add"))) {
        e.preventDefault();
        var p = getProduct(b.getAttribute("data-id") || b.getAttribute("data-i"));
        if (!p) return;
        var parentCard = b.closest(".pcard");
        var preColor = parentCard ? parentCard.getAttribute("data-selected-color") : "";
        if (preColor) addToCart(p, preColor, b);
        else if (p.colors && p.colors.length > 1) {
          $("pickName").textContent = p.name;
          $("pickOpts").innerHTML = p.colors.map(function (c) {
            return '<button class="opt" type="button" data-c="' + escHtml(c) + '" data-id="' + escHtml(p.id) + '">' +
              '<img src="' + escHtml((p.photos && p.photos[c]) || p.img) + '" alt="" onerror="this.remove()">' +
              '<i class="dot" style="background:' + (DOTS[c] || "#888") + '"></i><span>' + escHtml(c) + '</span></button>';
          }).join("");
          openOverlay("pickOv", true);
        } else addToCart(p, (p.colors && p.colors[0]) || "", b);
        return;
      }
      if ((b = t.closest(".opt"))) { var op = getProduct(b.getAttribute("data-id")); if (op) addToCart(op, b.getAttribute("data-c"), null); return; }
      if ((b = t.closest(".qty button, .rm"))) { changeQty(b.getAttribute("data-k"), +b.getAttribute("data-d")); return; }
      if (t.id === "pickOv" || t.id === "pickX") { openOverlay("pickOv", false); return; }
      if (t.closest("#openCart") || t.closest("#cartBar")) { setDrawer(true); return; }
      if (t.id === "closeCart" || t.id === "drOv" || t.id === "cont") { setDrawer(false); return; }
      if (t.id === "goOrder") { setDrawer(false); openOverlay("coOv", true); return; }
      if (t.id === "coX" || t.id === "coOv") { openOverlay("coOv", false); return; }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { openOverlay("qvOv", false); openOverlay("pickOv", false); openOverlay("coOv", false); setDrawer(false); }
    });

    $("coForm").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!cart.length) return;
      var f = {}; new FormData(this).forEach(function (v, k) { f[k] = v; });
      if (f.website) return;
      var sub = 0; cart.forEach(function (i) { sub += i.price * i.qty; });
      var total = sub + DELIVERY_FEE;
      var itemsStr = cart.map(function (i) { return i.key + " x" + i.qty + " (" + (i.price * i.qty) + " BDT)"; }).join(", ");
      var payload = {
        product: itemsStr + " + Delivery " + DELIVERY_FEE + " BDT",
        price: String(total), subtotal: String(sub), delivery: String(DELIVERY_FEE), total: String(total),
        name: f.name, phone: f.phone, email: f.email, address: f.address
      };
      var btn = $("coBtn"); btn.disabled = true; btn.textContent = "Confirming order...";
      fetch(SCRIPT_URL, { method: "POST", mode: "no-cors", body: new URLSearchParams(payload) }).then(function () {
        try {
          sessionStorage.setItem("stOrder", JSON.stringify({
            id: Date.now(), items: cart.map(function (i) { return { name: i.key, qty: i.qty, price: i.price }; }),
            subtotal: sub, delivery: DELIVERY_FEE, total: total, name: f.name, phone: f.phone, email: f.email, address: f.address
          }));
        } catch (x) {}
        cart = []; save(); location.href = "thankyou.html";
      }).catch(function () {
        btn.disabled = false; btn.textContent = "Place order";
        alert("Something went wrong. Please order on WhatsApp instead.");
      });
    });

    renderCart();
  })();

  /* --------------------------------------------------------------------------
     10. WATCHES PAGE: IMMERSIVE SCROLL CHAPTERS + FILTER/SORT + VIEW SWITCHER
     -------------------------------------------------------------------------- */
  (function initWatchSalon() {
    var storyList = document.getElementById("watchStory");
    var grid = document.getElementById("watchGrid");
    var bar = document.getElementById("salonBar");
    if (!bar || (!storyList && !grid)) return;

    var railEl = document.getElementById("chapterRail");
    var activeFilter = "all";
    var viewMode = "story"; // Default: Immersive Scroll Chapters!
    var sortSelect = document.getElementById("watchSort");
    var countLabel = document.getElementById("shownCount");

    var AURAS = [
      "rgba(31, 95, 191, 0.18)",   // Rolex Edition
      "rgba(212, 175, 55, 0.18)",  // Hublot Spider
      "rgba(196, 134, 48, 0.18)",  // Hublot Classic Fusion
      "rgba(28, 108, 194, 0.18)",  // Poedagar Watch
      "rgba(32, 204, 168, 0.17)",  // Titan Classic
      "rgba(26, 168, 118, 0.18)"   // Aura Watch
    ];

    // Build all 6 Immersive Luxury Watch Chapters dynamically from verified WATCHES catalog
    if (storyList) {
      storyList.innerHTML = WATCHES.map(function (w, idx) {
        var num = "0" + (idx + 1);
        var flip = idx % 2 === 1 ? " is-flip" : "";
        var gallery = w.gallery && w.gallery.length ? w.gallery : [w.img];
        var swatchesHtml = w.colors.length
          ? w.colors.map(function (c, ci) {
              var bg = DOTS[c] || "#888";
              return '<button type="button" class="swatch-btn story-swatch' + (ci === 0 ? " active" : "") + '" data-id="' + escHtml(w.id) + '" data-color="' + escHtml(c) + '">' +
                '<i class="dot" style="background:' + bg + '"></i>' + escHtml(c) + '</button>';
            }).join("")
          : '<span class="swatch-btn active" style="cursor:default"><i class="dot" style="background:#1c5fa8"></i>Stainless Steel</span>';

        var thumbsHtml = gallery.length > 1
          ? '<div class="story-thumbs">' + gallery.map(function (src, gi) {
              return '<button type="button" class="story-thumb' + (gi === 0 ? " on" : "") + '" data-src="' + escHtml(src) + '" aria-label="View angle ' + (gi + 1) + '"><img src="' + escHtml(src) + '" alt="" loading="lazy"></button>';
            }).join("") + '</div>'
          : '';

        return '<article class="story-chapter spot-card' + flip + '" id="chapter-' + escHtml(w.id) + '" data-id="' + escHtml(w.id) + '" data-order="' + idx + '" data-price="' + w.price + '" data-lock="' + escHtml(w.lockType) + '" data-selected-color="' + escHtml(w.colors[0] || "") + '" style="--aura:' + AURAS[idx % AURAS.length] + '">' +
          '<div class="story-bg-word" aria-hidden="true">' + num + ' ' + escHtml(w.watermark) + '</div>' +
          '<div class="story-inner">' +
            '<div class="story-visual">' +
              '<svg class="story-ring" viewBox="0 0 400 400" fill="none" aria-hidden="true">' +
                '<circle cx="200" cy="200" r="192" stroke="#d4af37" stroke-width="0.7" stroke-dasharray="3 10"/>' +
                '<circle cx="200" cy="200" r="158" stroke="#20cca8" stroke-width="0.55" stroke-dasharray="6 14"/>' +
              '</svg>' +
              '<div class="story-frame" data-qv-id="' + escHtml(w.id) + '">' +
                '<span class="story-num-pill">Chapter ' + num + ' &middot; ' + escHtml(w.tag) + '</span>' +
                '<div class="story-sheen"></div>' +
                '<img class="story-main-img" src="' + escHtml(w.img) + '" alt="' + escHtml(w.name) + '" loading="lazy">' +
                '<button type="button" class="story-inspect-pill qv-btn" data-id="' + escHtml(w.id) + '">Inspect Angles</button>' +
              '</div>' +
              thumbsHtml +
            '</div>' +
            '<div class="story-info">' +
              '<div class="story-kicker">Edition ' + num + ' of 0' + WATCHES.length + ' &middot; ' + escHtml(w.tag) + '</div>' +
              '<h3 class="story-title">' + escHtml(w.name) + '</h3>' +
              '<p class="story-desc">' + escHtml(w.desc) + '</p>' +
              '<div class="pcol">' + swatchesHtml + '</div>' +
              '<div class="story-specs">' +
                '<div class="story-spec"><b>Clasp / Lock</b><span>' + escHtml(w.lock) + '</span></div>' +
                '<div class="story-spec"><b>Colours</b><span>' + escHtml(w.colors.length ? w.colors.join(" \u00b7 ") : "Single colour") + '</span></div>' +
                '<div class="story-spec"><b>Warranty</b><span>1 Year Machine Warranty</span></div>' +
                '<div class="story-spec"><b>In the Box</b><span>Premium box, chain cutter, extra battery</span></div>' +
              '</div>' +
              '<div class="story-price-bar">' +
                '<div class="story-price">' + fm(w.price) + '<small>BDT</small></div>' +
                '<span class="story-cod">Cash on Delivery &middot; 120 BDT</span>' +
              '</div>' +
              '<div class="story-actions">' +
                '<button class="btn btn-gold story-add" type="button" data-id="' + escHtml(w.id) + '" data-magnetic>Add to Cart</button>' +
                '<a class="btn btn-line" href="https://wa.me/' + WA_NUM + '?text=' + encodeURIComponent("Hi ST Indoor Zone, I want to order the " + w.name + " (" + w.price + " BDT).") + '" target="_blank" rel="noopener">Order on WhatsApp</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</article>';
      }).join("");

      // Interactive swatch, thumbnail & Add-to-Cart handlers inside Story Chapters
      storyList.addEventListener("click", function (e) {
        var sw = e.target.closest(".story-swatch");
        if (sw) {
          var chap = sw.closest(".story-chapter");
          var prod = getProduct(sw.getAttribute("data-id"));
          var col = sw.getAttribute("data-color");
          if (chap && prod) {
            chap.querySelectorAll(".story-swatch").forEach(function (b) { b.classList.toggle("active", b === sw); });
            chap.setAttribute("data-selected-color", col);
            var img = chap.querySelector(".story-main-img");
            var nextSrc = (prod.photos && prod.photos[col]) || prod.img;
            if (img && nextSrc) {
              img.style.opacity = "0.28";
              setTimeout(function () { img.src = nextSrc; img.style.opacity = "1"; }, 130);
            }
          }
          return;
        }
        var th = e.target.closest(".story-thumb");
        if (th) {
          var ch = th.closest(".story-chapter");
          var im = ch && ch.querySelector(".story-main-img");
          if (im) {
            im.style.opacity = "0.28";
            setTimeout(function () { im.src = th.getAttribute("data-src"); im.style.opacity = "1"; }, 130);
            ch.querySelectorAll(".story-thumb").forEach(function (x) { x.classList.toggle("on", x === th); });
          }
          return;
        }
        var addB = e.target.closest(".story-add");
        if (addB) {
          var ch2 = addB.closest(".story-chapter");
          var p2 = getProduct(addB.getAttribute("data-id"));
          var col2 = ch2 ? ch2.getAttribute("data-selected-color") : "";
          if (p2 && commerceApi) commerceApi.add(p2, col2, addB);
          return;
        }
        var fr = e.target.closest(".story-frame");
        if (fr && !e.target.closest(".qv-btn")) {
          var p3 = getProduct(fr.getAttribute("data-qv-id"));
          if (p3 && commerceApi) commerceApi.quickView(p3);
        }
      });
    }

    var gridCards = grid ? Array.prototype.slice.call(grid.querySelectorAll(".pcard")) : [];
    var storyChapters = storyList ? Array.prototype.slice.call(storyList.querySelectorAll(".story-chapter")) : [];

    function rebuildRail(visibleChapters) {
      if (!railEl) return;
      railEl.innerHTML = visibleChapters.map(function (ch, idx) {
        var prod = getProduct(ch.dataset.id);
        var label = "0" + (idx + 1) + " " + (prod ? (prod.shortName || prod.name) : "");
        return '<button type="button" class="chapter-dot' + (idx === 0 ? " on" : "") + '" data-target="' + ch.id + '" aria-label="Scroll to ' + escHtml(label) + '"><i></i><span>' + escHtml(label) + '</span></button>';
      }).join("");
    }

    if (railEl) {
      railEl.addEventListener("click", function (e) {
        var dot = e.target.closest(".chapter-dot");
        if (!dot) return;
        var target = document.getElementById(dot.getAttribute("data-target"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    // Continuous 60fps Scroll-Driven Kinematics for all visible Watch Chapters!
    var scrollRaf = null;
    function updateChapterScroll() {
      scrollRaf = null;
      if (!storyList || viewMode !== "story") {
        if (railEl) railEl.classList.remove("visible");
        return;
      }
      var vh = window.innerHeight || 900;
      var visible = storyChapters.filter(function (c) { return !c.classList.contains("is-hidden"); });
      var listRect = storyList.getBoundingClientRect();
      var inStoryBand = listRect.top < vh * 0.72 && listRect.bottom > vh * 0.28;
      if (railEl) railEl.classList.toggle("visible", inStoryBand && visible.length > 1);

      var closestIdx = 0, minDist = 99999;
      visible.forEach(function (ch, idx) {
        var r = ch.getBoundingClientRect();
        var center = r.top + r.height * 0.5;
        var norm = (center - vh * 0.5) / Math.max(320, vh * 0.85);
        var clamped = Math.max(-1.25, Math.min(1.25, norm));
        var absP = Math.min(1, Math.abs(clamped));
        if (!prefersReduced) {
          ch.style.setProperty("--p", clamped.toFixed(3));
          ch.style.setProperty("--abs-p", absP.toFixed(3));
        } else {
          ch.style.setProperty("--p", "0");
          ch.style.setProperty("--abs-p", "0");
        }
        var d = Math.abs(center - vh * 0.5);
        if (d < minDist) { minDist = d; closestIdx = idx; }
        ch.classList.toggle("is-active", absP < 0.42);
      });

      if (railEl) {
        var dots = railEl.querySelectorAll(".chapter-dot");
        dots.forEach(function (d, i) { d.classList.toggle("on", i === closestIdx); });
      }
    }

    function requestChapterUpdate() {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(updateChapterScroll);
    }
    window.addEventListener("scroll", requestChapterUpdate, { passive: true });
    window.addEventListener("resize", requestChapterUpdate, { passive: true });

    function applyFilterAndSort() {
      var mode = sortSelect ? sortSelect.value : "featured";
      function sortArr(arr) {
        var copy = arr.slice();
        if (mode === "asc") copy.sort(function (a, b) { return (+a.dataset.price) - (+b.dataset.price); });
        else if (mode === "desc") copy.sort(function (a, b) { return (+b.dataset.price) - (+a.dataset.price); });
        else copy.sort(function (a, b) { return (+a.dataset.order) - (+b.dataset.order); });
        return copy;
      }
      function matches(el) {
        var price = +el.dataset.price, lock = el.dataset.lock;
        return activeFilter === "all" || (activeFilter === "under600" && price < 600) || (activeFilter === "signature" && price >= 950) || (activeFilter === "butterfly" && lock === "butterfly") || (activeFilter === "clasp" && lock === "clasp");
      }

      var visibleCount = 0;
      if (grid) {
        sortArr(gridCards).forEach(function (card) {
          var ok = matches(card);
          card.classList.toggle("is-hidden", !ok);
          if (ok) { card.classList.add("revealed"); visibleCount++; }
          grid.appendChild(card);
        });
      }
      if (storyList) {
        var visStories = [];
        sortArr(storyChapters).forEach(function (ch) {
          var ok = matches(ch);
          ch.classList.toggle("is-hidden", !ok);
          if (ok) {
            ch.classList.toggle("is-flip", visStories.length % 2 === 1);
            visStories.push(ch);
          }
          storyList.appendChild(ch);
        });
        visibleCount = visStories.length;
        rebuildRail(visStories);
      }

      if (storyList) storyList.classList.toggle("is-hidden-view", viewMode !== "story");
      if (grid) grid.classList.toggle("is-hidden-view", viewMode !== "grid");
      if (countLabel) countLabel.textContent = visibleCount + (visibleCount === 1 ? " timepiece" : " timepieces");
      requestChapterUpdate();
    }

    bar.addEventListener("click", function (e) {
      var pill = e.target.closest(".fpill");
      if (pill) {
        activeFilter = pill.getAttribute("data-filter");
        bar.querySelectorAll(".fpill").forEach(function (p) { p.classList.toggle("on", p === pill); });
        applyFilterAndSort();
        return;
      }
      var vbtn = e.target.closest(".view-toggle button");
      if (vbtn) {
        viewMode = vbtn.getAttribute("data-view");
        bar.querySelectorAll(".view-toggle button").forEach(function (b) { b.classList.toggle("on", b === vbtn); });
        applyFilterAndSort();
      }
    });
    if (sortSelect) sortSelect.addEventListener("change", applyFilterAndSort);

    applyFilterAndSort();
  })();

  // Mount interactive 3D watch glide stages, then bind spotlight/magnetic micro-interactions
  initHorologyGlide();
  bindMicroInteractions();
})();
