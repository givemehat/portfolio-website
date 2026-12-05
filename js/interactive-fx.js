/* ===== INTERACTIVE-JS ==========================================
   A small, dependency-free interaction layer.

   Everything here is opt-in by capability:
   - reduced motion  → static, original behaviour
   - touch devices   → no pointer tricks
   - no backdrop-filter → sidebar keeps its solid surface (CSS)

   Effects
   1. Liquid glass sidebar  (specular sheen tracking)
   2. Follow Text           (hero headline)
  3. Glass Shatter         (panel transition)
   4. Flashlight mode       (opt-in explore mode)
=============================================================== */
(function () {
  "use strict";

  var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var touchQuery = window.matchMedia("(hover: none)");

  function prefersReduced() {
    return reduceQuery.matches;
  }

  document.addEventListener("DOMContentLoaded", function () {
    initImageLightbox();
    initLiquidGlass();
    initPondRipple();
    initPhotoTrail();
    initFollowText();
    initGlassShatter();
    initFlashlight();
  });

  /* -------------------------------------------------------------
     0. PROJECT PHOTO LIGHTBOX — click any project image to open it
  ------------------------------------------------------------- */
  function initImageLightbox() {
    var SEL = ".card-cover-openable, .card--project img";

    function srcOf(el) {
      var s = el.getAttribute("data-image");
      if (s) return s;
      if (el.tagName === "IMG") return el.currentSrc || el.src || "";
      var bg = el.style.backgroundImage || "";
      var m = bg.match(/url\((['"]?)(.*?)\1\)/i);
      if (m) return m[2];
      var cs = window.getComputedStyle(el).backgroundImage || "";
      m = cs.match(/url\((['"]?)(.*?)\1\)/i);
      return m ? m[2] : "";
    }

    function labelOf(el) {
      var card = el.closest ? el.closest(".card") : null;
      var h = card && card.querySelector("h3");
      return h ? h.textContent.trim() : "Project image";
    }

    function open(src, alt) {
      var lb = document.getElementById("cert-lightbox");
      var img = document.getElementById("lightbox-img");
      if (!lb || !img || !src) return;
      img.src = src;
      img.alt = alt || "Enlarged image";
      lb.style.display = "flex";
      lb.classList.add("active");
      var closeBtn = document.getElementById("close-lightbox-btn");
      if (closeBtn) closeBtn.focus();
    }

    document.addEventListener(
      "click",
      function (e) {
        var el = e.target.closest ? e.target.closest(SEL) : null;
        if (!el) return;
        var src = srcOf(el);
        if (!src) return;
        e.preventDefault();
        e.stopPropagation();
        open(src, labelOf(el));
      },
      true
    );

    document.addEventListener(
      "keydown",
      function (e) {
        if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar") return;
        var el = e.target.closest ? e.target.closest(SEL) : null;
        if (!el) return;
        var src = srcOf(el);
        if (!src) return;
        e.preventDefault();
        e.stopPropagation();
        open(src, labelOf(el));
      },
      true
    );
  }

  /* -------------------------------------------------------------
     5. POND RIPPLE — restrained hero ripples (behind content)
  ------------------------------------------------------------- */
  function initPondRipple() {
    if (prefersReduced()) return;
    var hero = document.querySelector(".hero");
    if (!hero) return;

    var canvas = document.createElement("canvas");
    canvas.id = "hero-ripples";
    canvas.className = "hero-ripples";
    canvas.setAttribute("aria-hidden", "true");
    hero.insertBefore(canvas, hero.firstChild);
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var ripples = [];
    var MAX = 8;
    var raf = null;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var last = 0;

    function resize() {
      var r = hero.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width * dpr));
      canvas.height = Math.max(1, Math.floor(r.height * dpr));
      canvas.style.width = r.width + "px";
      canvas.style.height = r.height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    function spawn(x, y) {
      if (ripples.length >= MAX) ripples.shift();
      ripples.push({ x: x, y: y, r: 2, life: 0, max: 70 + Math.random() * 40 });
      if (raf === null) raf = requestAnimationFrame(tick);
    }

    function tick() {
      raf = null;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      var now = performance.now();
      for (var i = ripples.length - 1; i >= 0; i--) {
        var p = ripples[i];
        p.life += 1;
        p.r += 1.4;
        var t = p.life / (p.max / 1.4);
        if (t >= 1) { ripples.splice(i, 1); continue; }
        var alpha = (1 - t) * 0.18; // restrained
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(201,164,76," + alpha.toFixed(3) + ")"; // gold
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      if (ripples.length) raf = requestAnimationFrame(tick);
    }

    hero.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var now = performance.now();
      if (now - last < 70) return;
      last = now;
      var r = hero.getBoundingClientRect();
      spawn(e.clientX - r.left, e.clientY - r.top);
    }, { passive: true });

    // touch: ripple on tap, not continuous tracking
    hero.addEventListener("pointerdown", function (e) {
      var r = hero.getBoundingClientRect();
      spawn(e.clientX - r.left, e.clientY - r.top);
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden && raf !== null) { cancelAnimationFrame(raf); raf = null; }
    });
  }

  /* -------------------------------------------------------------
     6. PHOTO TRAIL — restrained, existing images, non-blocking
  ------------------------------------------------------------- */
  function initPhotoTrail() {
    if (prefersReduced() || touchQuery.matches) return;
    var area = document.getElementById("panel-projects");
    if (!area) return;

    var trail = document.createElement("div");
    trail.className = "photo-trail";
    trail.setAttribute("aria-hidden", "true");
    area.appendChild(trail);

    var images = [];
    var lastSpawn = 0;
    var MAXT = 5;

    function collect() {
      var seen = {};
      var list = [];
      Array.prototype.forEach.call(
        area.querySelectorAll(".card-cover--image[data-image], .card--project img"),
        function (el) {
          var src = el.getAttribute("data-image") || el.currentSrc || el.src || "";
          if (src && !seen[src]) { seen[src] = 1; list.push(src); }
        }
      );
      images = list;
    }

    area.addEventListener("pointermove", function (e) {
      if (!images.length) { collect(); }
      if (!images.length) return;
      if (e.pointerType === "touch") return;
      var now = performance.now();
      if (now - lastSpawn < 110) return;
      lastSpawn = now;
      // do not spawn over real content controls
      if (e.target.closest("a, button, input, textarea, select, [role=button]")) return;

      var rect = area.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;

      var img = document.createElement("img");
      img.className = "photo-trail-img";
      img.alt = "";
      img.src = images[Math.floor(Math.random() * images.length)];
      img.style.left = x + "px";
      img.style.top = y + "px";
      img.style.setProperty("--rot", (Math.random() * 16 - 8).toFixed(1) + "deg");
      trail.appendChild(img);

      while (trail.children.length > MAXT) { trail.removeChild(trail.firstChild); }
      var node = img;
      setTimeout(function () { if (node.parentNode) node.parentNode.removeChild(node); }, 700);
    }, { passive: true });
  }

  /* -------------------------------------------------------------
     1. LIQUID GLASS SIDEBAR — pointer specular highlight
  ------------------------------------------------------------- */
  function initLiquidGlass() {
    var sidebar = document.getElementById("sidebar");
    if (!sidebar) return;
    sidebar.classList.add("lg-surface");

    if (touchQuery.matches || prefersReduced()) return;

    var frame = null;
    var px = 0;
    var py = 0;

    function paint() {
      frame = null;
      sidebar.style.setProperty("--lg-x", px + "px");
      sidebar.style.setProperty("--lg-y", py + "px");
    }

    sidebar.addEventListener("pointermove", function (e) {
      var rect = sidebar.getBoundingClientRect();
      px = e.clientX - rect.left;
      py = e.clientY - rect.top;
      if (frame === null) frame = requestAnimationFrame(paint);
    });

    sidebar.addEventListener("pointerleave", function () {
      sidebar.style.setProperty("--lg-x", "26%");
      sidebar.style.setProperty("--lg-y", "8%");
    });
  }

  /* -------------------------------------------------------------
     2. FOLLOW TEXT — letters lean toward the cursor
  ------------------------------------------------------------- */
  function initFollowText() {
    var heading = document.getElementById("hero-name");
    if (!heading) return;

    var original = heading.innerHTML;
    var chars = [];

    // Reduced-motion and touch users keep the headline completely untouched.
    if (prefersReduced() || touchQuery.matches) return;

    function appendText(target, text) {
      var leading = /^\s/.test(text);
      var trailing = /\s$/.test(text);
      var words = text.split(/\s+/).filter(Boolean);

      if (leading) target.appendChild(document.createTextNode(" "));
      words.forEach(function (word, wi) {
        if (wi > 0) target.appendChild(document.createTextNode(" "));
        var wordEl = document.createElement("span");
        wordEl.className = "ft-word";
        for (var i = 0; i < word.length; i++) {
          var ch = document.createElement("span");
          ch.className = "ft-char";
          ch.textContent = word[i];
          wordEl.appendChild(ch);
          chars.push(ch);
        }
        target.appendChild(wordEl);
      });
      if (trailing) target.appendChild(document.createTextNode(" "));
    }

    // Rebuild the headline into word/char spans without changing words
    var rebuilt = document.createDocumentFragment();
    Array.prototype.forEach.call(heading.childNodes, function (node) {
      if (node.nodeType === 3) {
        appendText(rebuilt, node.textContent);
      } else if (node.nodeType === 1) {
        var clone = node.cloneNode(false);
        appendText(clone, node.textContent);
        rebuilt.appendChild(clone);
      }
    });

    heading.innerHTML = "";
    heading.appendChild(rebuilt);

    if (!chars.length) {
      heading.innerHTML = original;
      return;
    }

    var RADIUS = 150;
    var MAX_SHIFT = 9;
    var MAX_ROTATE = 7;

    var cache = null;
    var frame = null;
    var pointer = { x: 0, y: 0 };
    var engaged = false;

    function measure() {
      // measure while nothing is transformed, so the values stay stable
      chars.forEach(function (ch) {
        ch.style.transform = "";
      });
      cache = chars.map(function (ch) {
        var r = ch.getBoundingClientRect();
        return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
      });
    }

    function paint() {
      frame = null;
      if (!cache) measure();
      for (var i = 0; i < chars.length; i++) {
        var c = cache[i];
        var dx = pointer.x - c.cx;
        var dy = pointer.y - c.cy;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist > RADIUS) {
          chars[i].style.transform = "";
          continue;
        }
        var falloff = 1 - dist / RADIUS;
        var nx = dist ? dx / dist : 0;
        var ny = dist ? dy / dist : 0;
        var tx = nx * MAX_SHIFT * falloff;
        var ty = ny * MAX_SHIFT * falloff;
        var rot = nx * MAX_ROTATE * falloff;
        chars[i].style.transform =
          "translate3d(" +
          tx.toFixed(2) +
          "px," +
          ty.toFixed(2) +
          "px,0) rotate(" +
          rot.toFixed(2) +
          "deg)";
      }
    }

    function onEnter() {
      if (!engaged) {
        engaged = true;
        heading.classList.add("ft-live");
        measure();
      }
    }

    function onMove(e) {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!engaged) onEnter();
      if (frame === null) frame = requestAnimationFrame(paint);
    }

    function release() {
      engaged = false;
      heading.classList.remove("ft-live");
      chars.forEach(function (ch) {
        ch.style.transform = "";
      });
      cache = null;
    }

    heading.addEventListener("pointerenter", onEnter);
    heading.addEventListener("pointermove", onMove);
    heading.addEventListener("pointerleave", release);

    window.addEventListener(
      "scroll",
      function () {
        if (engaged) cache = null;
      },
      { passive: true },
    );
    window.addEventListener("resize", function () {
      cache = null;
    });
  }

  /* -------------------------------------------------------------
     3. GLASS SHATTER — panel transition
  ------------------------------------------------------------- */
  function initGlassShatter() {
    var stage = document.createElement("div");
    stage.id = "shatter-stage";
    stage.setAttribute("aria-hidden", "true");
    document.body.appendChild(stage);

    var busy = false;

    // capture phase: run before the panel router's own click handler
    document.addEventListener(
      "click",
      function (e) {
        var tab = e.target.closest ? e.target.closest("#tab-bar a[data-section]") : null;
        if (!tab) return;

        var section = tab.getAttribute("data-section");
        var target = document.getElementById("panel-" + section);
        if (!target) return;

        if (busy) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }

        // nothing to animate — let the router handle it normally
        if (
          prefersReduced() ||
          window.matchMedia("(max-width: 820px)").matches ||
          target.classList.contains("active")
        ) {
          return;
        }

        if (!window.app || typeof window.app.showPanel !== "function") return;

        e.preventDefault();
        e.stopPropagation();
        run(target, section);
      },
      true,
    );

    function run(target, section) {
      busy = true;

      var rect = stage.getBoundingClientRect();
      var w = rect.width || window.innerWidth;
      var h = rect.height || window.innerHeight;
      var cx = w / 2;
      var cy = h / 2;

      var SECTORS = 10;
      var radii = [0, 0.3, 0.72, 1.25].map(function (k) {
        return Math.max(w, h) * k;
      });

      function pt(angle, radius) {
        return (
          (cx + Math.cos(angle) * radius).toFixed(1) +
          "px " +
          (cy + Math.sin(angle) * radius).toFixed(1) +
          "px"
        );
      }

      var plan = [];
      for (var i = 0; i < SECTORS; i++) {
        var a0 = (i / SECTORS) * Math.PI * 2;
        var a1 = ((i + 1) / SECTORS) * Math.PI * 2;
        var mid = (a0 + a1) / 2;

        for (var ring = 0; ring < 3; ring++) {
          var inner = radii[ring];
          var outer = radii[ring + 1];
          plan.push({
            clip:
              ring === 0
                ? "polygon(" +
                  cx.toFixed(1) +
                  "px " +
                  cy.toFixed(1) +
                  "px, " +
                  pt(a0, outer) +
                  ", " +
                  pt(a1, outer) +
                  ")"
                : "polygon(" +
                  pt(a0, inner) +
                  ", " +
                  pt(a1, inner) +
                  ", " +
                  pt(a1, outer) +
                  ", " +
                  pt(a0, outer) +
                  ")",
            angle: mid,
            ring: ring,
          });
        }
      }

      var frag = document.createDocumentFragment();
      var shards = [];

      plan.forEach(function (item) {
        var el = document.createElement("div");
        el.className = "shard";
        el.style.clipPath = item.clip;
        el.style.webkitClipPath = item.clip;

        // A crisp glinting leading edge + a faint diagonal reflection,
        // over a dark glass tint so the fracture reads clearly.
        var deg = ((item.angle * 180) / Math.PI + 90).toFixed(1);
        el.style.backgroundImage =
          "linear-gradient(" +
          deg +
          "deg, rgba(255,255,255,0.62) 0px, rgba(255,255,255,0.12) 14px, rgba(255,255,255,0) 70px, rgba(255,255,255,0.05) 100%)," +
          "linear-gradient(" +
          (Number(deg) + 32) +
          "deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 42%)," +
          "linear-gradient(rgba(10,12,18,0.42), rgba(10,12,18,0.3))";

        frag.appendChild(el);
        shards.push({ el: el, item: item });
      });

      stage.appendChild(frag);

      stage.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 110,
        easing: "ease-out",
        fill: "both",
      });

      requestAnimationFrame(function () {
        shards.forEach(function (entry) {
          var item = entry.item;
          var spread = [0.3, 0.22, 0.15][item.ring];
          var reach =
            spread *
            Math.min(w, h) *
            (0.6 + Math.random() * 0.8);
          var dx = Math.cos(item.angle) * reach;
          var dy = Math.sin(item.angle) * reach;
          var rot = (Math.random() - 0.5) * 28;

          entry.el.animate(
            [
              {
                transform: "translate3d(0,0,0) rotate(0deg) scale(1)",
                opacity: 1,
              },
              {
                transform:
                  "translate3d(" +
                  dx.toFixed(1) +
                  "px," +
                  dy.toFixed(1) +
                  "px,0) rotate(" +
                  rot.toFixed(1) +
                  "deg) scale(1.07)",
                opacity: 0,
              },
            ],
            {
              duration: 440 + Math.random() * 180,
              delay: [20, 70, 130][item.ring] + Math.random() * 70,
              easing: "cubic-bezier(.22,.61,.36,1)",
              fill: "both",
            },
          );
        });
      });

      // swap the panel while the glass is still covering the screen
      window.setTimeout(function () {
        window.app.showPanel(section);
      }, 320);

      window.setTimeout(function () {
        stage.innerHTML = "";
        stage.getAnimations && stage.getAnimations().forEach(function (a) {
          a.cancel();
        });
        stage.style.opacity = "";
        busy = false;
      }, 900);
    }
  }

  /* -------------------------------------------------------------
     4. FLASHLIGHT MODE
  ------------------------------------------------------------- */
  function initFlashlight() {
    var toggle = document.getElementById("flashlight-toggle");
    if (!toggle) return;

    var veil = document.createElement("div");
    veil.id = "flashlight-veil";
    veil.setAttribute("aria-hidden", "true");

    var glow = document.createElement("div");
    glow.id = "flashlight-glow";
    glow.setAttribute("aria-hidden", "true");

    document.body.appendChild(veil);
    document.body.appendChild(glow);

    var on = false;
    var frame = null;
    var pos = { x: 0, y: 0 };
    var hinted = false;

    function paint() {
      frame = null;
      var w = window.innerWidth;
      var h = window.innerHeight;
      veil.style.transform =
        "translate3d(" +
        (pos.x - w / 2).toFixed(1) +
        "px," +
        (pos.y - h / 2).toFixed(1) +
        "px,0)";
      glow.style.transform =
        "translate3d(" + pos.x.toFixed(1) + "px," + pos.y.toFixed(1) + "px,0)";
    }

    function onMove(e) {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (frame === null) frame = requestAnimationFrame(paint);
    }

    function onKey(e) {
      if (e.key === "Escape" && on) disable();
    }

    function enable() {
      on = true;
      document.body.classList.add("flashlight");
      toggle.setAttribute("aria-pressed", "true");
      toggle.setAttribute("title", "Exit flashlight mode (Esc)");
      toggle.setAttribute("aria-label", "Exit flashlight mode");

      if (pos.x === 0 && pos.y === 0) {
        pos.x = window.innerWidth / 2;
        pos.y = window.innerHeight * 0.45;
      }
      paint();

      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("keydown", onKey);

      if (!hinted && window.showToast) {
        hinted = true;
        window.showToast(
          "Flashlight on — move the cursor to explore. Press Esc to exit.",
          "info",
        );
      }
    }

    function disable() {
      on = false;
      document.body.classList.remove("flashlight");
      toggle.setAttribute("aria-pressed", "false");
      toggle.setAttribute("title", "Flashlight mode");
      toggle.setAttribute("aria-label", "Toggle flashlight mode");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("keydown", onKey);
    }

    toggle.addEventListener("click", function () {
      if (on) disable();
      else enable();
    });

    window.addEventListener("resize", function () {
      if (on) paint();
    });
  }
})();
