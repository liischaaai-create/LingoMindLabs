/* LingoMind Labs — interactive behaviour & motion */
(function () {
  'use strict';

  // ---- Data -----------------------------------------------------------------
  var programData = [
    { num: "1", stage: "STAGE 1", title: "Digital Explorer", titleColor: "#3fae5f", color: "#5fc27e", pillBg: "#e7f6eb", rowBorder: "rgba(63,174,95,0.14)", badge: "3 Months · Beginners", desc: "Individuals discover the power of digital tools and AI to create, express, and communicate. They produce real projects they can share with the world.", modules: [
      { name: "Designing My Dream Future", project: "Vision Board" },
      { name: "Becoming My Digital Twin", project: "Clone Video" },
      { name: "AI Art Studio", project: "Character Design" },
      { name: "Lights Camera AI", project: "Movie Trailer" },
      { name: "Game Design", project: "Interactive Game" },
      { name: "Podcasting", project: "Podcast Episode" },
      { name: "Story Creation", project: "Storybook" },
      { name: "Website Design", project: "Personal Website" },
      { name: "Presentation Skills", project: "Keynote Presentation" },
      { name: "Creator Channel", project: "YouTube Channel" }
    ] },
    { num: "2", stage: "STAGE 2", title: "AI Builder", titleColor: "#c79a3f", color: "#cea948", pillBg: "#fbf3dd", rowBorder: "rgba(199,154,63,0.16)", badge: "3 Months · Intermediate", desc: "Individuals learn to build with AI: automating tasks, creating chatbots, designing no-code apps, and developing real AI-powered solutions.", modules: [
      { name: "Prompt Engineering", project: "Prompt Library" },
      { name: "AI Research", project: "Research Assistant" },
      { name: "Smart Websites", project: "Business Website" },
      { name: "AI Chatbot", project: "Custom Chatbot" },
      { name: "Automation", project: "Automated Workflow" },
      { name: "No-Code Apps", project: "App Prototype" },
      { name: "AI Data", project: "Data Dashboard" },
      { name: "Content Studio", project: "Digital Portfolio" }
    ] },
    { num: "3", stage: "STAGE 3", title: "Tech Leader", titleColor: "#ec7c6f", color: "#ef8f84", pillBg: "#fdece9", rowBorder: "rgba(236,124,111,0.16)", badge: "3 Months · Advanced", desc: "Individuals master real coding languages, build AI systems from scratch, and develop entrepreneurial skills, culminating in an investor pitch.", modules: [
      { name: "Python Foundations", project: "Python App" },
      { name: "AI Agents", project: "AI Assistant" },
      { name: "Web Development", project: "Hosted Website" },
      { name: "App Development", project: "Mobile App" },
      { name: "Game Studio", project: "Published Game" },
      { name: "Machine Learning", project: "Prediction Model" },
      { name: "Entrepreneurship", project: "Startup Concept" },
      { name: "Leadership", project: "Investor Pitch" }
    ] }
  ];

  var faqData = [
    { q: "My child has never coded. Is that okay?", a: "Absolutely. The Digital Explorer stage was built for complete beginners. We start with creative tools like AI art, storytelling, and game design — no prior experience needed. Children pick it up faster than most parents expect." },
    { q: "What age group is this for?", a: "Our programs are designed for 8+ years old with content and pacing adapted to each individual's age and stage." },
    { q: "How is this different from a regular coding class?", a: "Regular coding classes teach syntax. We teach children to think, create, and lead — using AI, real projects, and entrepreneurship, so they become creators, not just coders." },
    { q: "What are the class timings and batch size?", a: "Classes run on weekends (Saturday & Sunday) in small batches to ensure every individual gets focused, personal attention." },
    { q: "What if my child misses a class?", a: "No problem. All lessons and resources are available on our Google Classroom portal, and we provide makeup support so no one falls behind." },
    { q: "How much does it cost?", a: "Pricing depends on the program stage you choose. Book a free trial class and we'll walk you through the options with no obligation." },
    { q: "Can my child join mid-year?", a: "Yes. Our stage-based structure means individuals can begin at the level that fits them best, at any point in the year." }
  ];

  // Paste your Google Apps Script Web App URL between the quotes to relay leads to a sheet.
  var SHEET_ENDPOINT = "PASTE_YOUR_APPS_SCRIPT_URL_HERE";

  var openProgram = 0;
  var openFaq = 0;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  // ---- Render: programs accordion ------------------------------------------
  function renderPrograms() {
    var wrap = document.querySelector('[data-programs]');
    if (!wrap) return;
    wrap.innerHTML = programData.map(function (p, i) {
      var open = openProgram === i;
      var chevron = open ? '▲' : '▼';
      var btnLabel = open ? 'Hide Curriculum' : 'View Curriculum';
      var moduleHeader = p.modules.length + ' MODULES · REAL PROJECTS';
      var rows = p.modules.map(function (m, j) {
        var rowBg = j % 2 === 1 ? 'rgba(0,0,0,0.012)' : '#ffffff';
        return '<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 22px;border-top:1px solid ' + p.rowBorder + ';background:' + rowBg + ';transition:background-color .18s ease;">' +
          '<span style="font-size:16px;color:#3a3733;font-weight:500;">' + esc(m.name) + '</span>' +
          '<span style="flex:none;background:' + p.pillBg + ';color:' + p.titleColor + ';font-weight:700;font-size:13px;padding:7px 15px;border-radius:18px;white-space:nowrap;">' + esc(m.project) + '</span>' +
        '</div>';
      }).join('');
      var panel = open ? (
        '<div style="margin-top:22px;border:1px solid ' + p.rowBorder + ';border-radius:16px;overflow:hidden;">' +
          '<div style="display:flex;align-items:center;gap:10px;background:' + p.pillBg + ';padding:15px 22px;border-bottom:1px solid ' + p.rowBorder + ';">' +
            '<span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:50%;border:2px solid ' + p.titleColor + ';color:' + p.titleColor + ';font-size:11px;font-weight:800;">✓</span>' +
            '<span style="font-size:13px;font-weight:800;letter-spacing:1.5px;color:' + p.titleColor + ';">' + moduleHeader + '</span>' +
          '</div>' + rows +
        '</div>'
      ) : '';
      return '<div data-prog-card="1" data-prog-index="' + i + '" style="background:#fff;border:1px solid rgba(0,0,0,0.07);border-radius:20px;padding:30px 34px;box-shadow:0 6px 20px rgba(0,0,0,0.04);">' +
        '<div data-prog-toggle style="display:flex;align-items:center;justify-content:space-between;cursor:pointer;">' +
          '<div style="display:flex;align-items:center;gap:20px;">' +
            '<div style="width:48px;height:48px;border-radius:14px;background:' + p.color + ';color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:20px;">' + p.num + '</div>' +
            '<div><div style="font-size:12px;font-weight:700;letter-spacing:1.5px;color:#b3ac9f;">' + p.stage + '</div><div style="font-size:24px;font-weight:800;color:' + p.titleColor + ';">' + esc(p.title) + '</div></div>' +
          '</div>' +
          '<span style="background:' + p.pillBg + ';color:' + p.titleColor + ';font-weight:700;font-size:13px;padding:8px 16px;border-radius:20px;">' + esc(p.badge) + '</span>' +
        '</div>' +
        '<p style="color:#6b6459;font-size:16px;line-height:1.55;margin:22px 0 22px;">' + esc(p.desc) + '</p>' +
        '<button data-prog-toggle style="display:inline-flex;align-items:center;gap:9px;background:transparent;border:1.5px solid ' + p.titleColor + ';color:' + p.titleColor + ';font-weight:700;font-size:14px;padding:11px 22px;border-radius:24px;cursor:pointer;font-family:\'Poppins\',sans-serif;transition:background-color .2s ease;">' + btnLabel + ' <span style="font-size:12px;">' + chevron + '</span></button>' +
        panel +
      '</div>';
    }).join('');

    wrap.querySelectorAll('[data-prog-card]').forEach(function (card) {
      var i = parseInt(card.getAttribute('data-prog-index'), 10);
      card.querySelectorAll('[data-prog-toggle]').forEach(function (t) {
        t.addEventListener('click', function () {
          openProgram = openProgram === i ? -1 : i;
          renderPrograms();
        });
      });
    });
  }

  // ---- Render: FAQ accordion ------------------------------------------------
  function renderFaqs() {
    var wrap = document.querySelector('[data-faqs]');
    if (!wrap) return;
    wrap.innerHTML = faqData.map(function (f, i) {
      var open = openFaq === i;
      var icon = open ? '∧' : '∨';
      var answer = open ? '<p style="color:#8a857b;font-size:16px;line-height:1.6;margin-top:18px;">' + esc(f.a) + '</p>' : '';
      return '<div data-faq-index="' + i + '" style="background:#fff;border:1px solid rgba(0,0,0,0.08);border-radius:16px;padding:22px 28px;box-shadow:0 3px 12px rgba(0,0,0,0.03);">' +
        '<div data-faq-toggle style="display:flex;align-items:center;justify-content:space-between;cursor:pointer;">' +
          '<span style="font-size:19px;font-weight:700;color:#3a3733;">' + esc(f.q) + '</span>' +
          '<span style="color:#c79a3f;font-size:18px;font-weight:700;">' + icon + '</span>' +
        '</div>' + answer +
      '</div>';
    }).join('');

    wrap.querySelectorAll('[data-faq-index]').forEach(function (item) {
      var i = parseInt(item.getAttribute('data-faq-index'), 10);
      item.querySelector('[data-faq-toggle]').addEventListener('click', function () {
        openFaq = openFaq === i ? -1 : i;
        renderFaqs();
      });
    });
  }

  // ---- Booking modal & sticky bar ------------------------------------------
  var modal = null, bar = null;

  function openModal(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (!modal) return;
    document.querySelector('[data-success]').style.display = 'none';
    document.querySelector('[data-form]').style.display = 'block';
    document.querySelector('[data-form-error]').style.display = 'none';
    modal.style.display = 'flex';
    if (bar) bar.style.display = 'none';
  }
  function closeModal() {
    if (modal) modal.style.display = 'none';
    onScroll();
  }
  function submitForm() {
    var val = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
    var name = val('lm-name'), age = val('lm-age'), phone = val('lm-phone');
    if (!name || !age || !phone) {
      document.querySelector('[data-form-error]').style.display = 'block';
      return;
    }
    if (SHEET_ENDPOINT && SHEET_ENDPOINT.indexOf('PASTE') !== 0) {
      try {
        fetch(SHEET_ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ name: name, age: age, phone: phone, page: 'LingoMind Labs', ts: new Date().toISOString() }).toString()
        }).catch(function () {});
      } catch (err) {}
    }
    document.querySelector('[data-form]').style.display = 'none';
    document.querySelector('[data-form-error]').style.display = 'none';
    document.querySelector('[data-success]').style.display = 'block';
  }

  function onScroll() {
    if (bar) {
      var show = window.scrollY > 700 && (!modal || modal.style.display === 'none');
      bar.style.display = show ? 'flex' : 'none';
    }
    var prog = document.querySelector('[data-progress]');
    if (prog) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
    }
  }

  // ---- Motion / micro-interactions (ported from the design) -----------------
  function initMotion() {
    var root = document.querySelector('[data-lm-root]');
    if (!root || root.__lmMotion) return;
    root.__lmMotion = true;
    var EASE = 'cubic-bezier(.16,.84,.44,1)';
    var MOTION_OK = document.visibilityState !== 'hidden'
      && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var reveals = [];
    var showEl = function (el) { el.style.opacity = '1'; el.style.transform = 'none'; };

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'none';
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    var prep = function (el, delay) {
      if (el.__lmPrep) return;
      el.__lmPrep = true;
      reveals.push(el);
      if (!MOTION_OK) return;
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity .75s ' + EASE + ' ' + delay + 'ms, transform .75s ' + EASE + ' ' + delay + 'ms';
      io.observe(el);
    };

    root.querySelectorAll('section').forEach(function (sec, si) {
      if (si === 0) return; // hero handled separately
      [].slice.call(sec.children).forEach(function (child) {
        if (child.matches('h2, p') || (child.tagName === 'DIV' && child.getAttribute('style') && /display:\s*inline-block/.test(child.getAttribute('style')))) {
          prep(child, 0);
        }
      });
      sec.querySelectorAll('[style*="grid-template-columns"], [style*="flex-direction"]').forEach(function (grid) {
        var kids = [].slice.call(grid.children);
        if (kids.length > 1 && kids.length <= 8) kids.forEach(function (c, i) { prep(c, i * 85); });
      });
    });
    root.querySelectorAll('#curriculum [style*="gap:28px"], #curriculum [style*="gap: 28px"]').forEach(function (r, i) { prep(r, i * 120); });

    // Hover lift + subtle pointer-driven 3D tilt on content cards only.
    root.querySelectorAll('div[style*="box-shadow"]').forEach(function (card) {
      if (card.closest('nav') || card.closest('#programs')) return;
      if (!/border-radius:\s*(16|18|20)px/.test(card.getAttribute('style') || '')) return;
      var baseShadow = card.style.boxShadow;
      var icon = card.querySelector('[style*="background: rgb(251, 243, 221)"], [style*="background:#fbf3dd"]');
      if (icon) icon.style.transition = 'transform .35s ' + EASE;
      card.style.transformStyle = 'preserve-3d';
      card.addEventListener('mouseenter', function () {
        card.style.transition = 'box-shadow .3s ease, transform .12s ease';
        if (icon) icon.style.transform = 'scale(1.12) rotate(-4deg)';
      });
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.boxShadow = '0 18px 44px rgba(0,0,0,0.12)';
        card.style.transform = 'translateY(-6px) perspective(1000px) rotateX(' + (-py * 3.2).toFixed(2) + 'deg) rotateY(' + (px * 4).toFixed(2) + 'deg)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transition = 'box-shadow .35s ease, transform .45s ' + EASE;
        card.style.boxShadow = baseShadow;
        card.style.transform = card.__lmPrep ? 'none' : '';
        if (icon) icon.style.transform = 'none';
      });
    });

    // Program accordion cards: stable shadow glow on hover (no transform).
    root.querySelectorAll('[data-prog-card]').forEach(function (card) {
      var baseShadow = card.style.boxShadow || '0 6px 20px rgba(0,0,0,0.04)';
      card.style.transition = 'box-shadow .3s ease, border-color .3s ease';
      card.addEventListener('mouseenter', function () { card.style.boxShadow = '0 16px 40px rgba(0,0,0,0.10)'; });
      card.addEventListener('mouseleave', function () { card.style.boxShadow = baseShadow; });
    });

    // Button press / lift feedback.
    root.querySelectorAll('a[href]').forEach(function (a) {
      var st = a.getAttribute('style') || '';
      if (!/border-radius:\s*(3|2[46])/.test(st)) return;
      a.style.transition = 'transform .25s ease, box-shadow .25s ease';
      a.addEventListener('mouseenter', function () { a.style.transform = 'translateY(-2px)'; });
      a.addEventListener('mouseleave', function () { a.style.transform = 'none'; });
    });

    // Count-up on numeric stats when they scroll into view.
    var countUp = function (el) {
      var raw = el.textContent.trim();
      var m = raw.match(/^([\d,]+)(.*)$/);
      if (!m) return;
      var target = parseInt(m[1].replace(/,/g, ''), 10);
      if (!isFinite(target)) return;
      var suffix = m[2];
      var dur = 1400, t0 = performance.now();
      var tick = function (now) {
        var p = Math.min((now - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target).toLocaleString() + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { countUp(e.target); countIO.unobserve(e.target); } });
    }, { threshold: 0.6 });
    root.querySelectorAll('[style*="font-size:40px"][style*="font-weight:800"], [style*="font-size: 40px"][style*="font-weight: 800"]').forEach(function (el) {
      if (/^[\d,]+/.test(el.textContent.trim())) countIO.observe(el);
    });

    // Animated gold shimmer on gradient-clip highlight headings.
    root.querySelectorAll('[style*="color:transparent"], [style*="color: transparent"]').forEach(function (el) {
      el.style.backgroundImage = 'linear-gradient(90deg,#c79a3f,#ecd089,#c79a3f,#ecd089)';
      el.style.backgroundClip = 'text';
      el.style.webkitBackgroundClip = 'text';
      el.style.backgroundSize = '200% auto';
      el.style.animation = 'lmShimmer 4s linear infinite';
    });

    // Pulsing "live" dots on admission badges.
    root.querySelectorAll('span[style*="width:7px"][style*="border-radius:50%"], span[style*="width: 7px"][style*="border-radius: 50%"]').forEach(function (d) {
      d.style.animation = 'lmPulse 2.2s ease-out infinite';
    });

    // Wire every trial/enroll CTA to open the booking modal.
    root.querySelectorAll('a[href]').forEach(function (a) {
      var t = (a.textContent || '').toLowerCase();
      if (t.indexOf('book free trial') !== -1 || t.indexOf('enroll now') !== -1) {
        a.addEventListener('click', openModal);
      }
    });

    // Founder photo: clip-wipe + scale reveal on scroll-in.
    var photo = root.querySelector('[data-founder-photo]');
    if (photo) {
      photo.__lmPrep = true;
      reveals.push(photo);
      if (MOTION_OK) {
        photo.style.opacity = '0';
        photo.style.transform = 'translateY(26px) scale(.96)';
        photo.style.transition = 'opacity .9s ' + EASE + ', transform .9s ' + EASE;
        var photoIO = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) { if (e.isIntersecting) { showEl(e.target); photoIO.unobserve(e.target); } });
        }, { threshold: 0.25 });
        photoIO.observe(photo);
      }
    }

    // Nav-link hover: gold color + animated underline.
    root.querySelectorAll('nav a[href^="#"]').forEach(function (a) {
      if (/border-radius:\s*30px/.test(a.getAttribute('style') || '')) return;
      a.style.backgroundImage = 'linear-gradient(#c79a3f,#c79a3f)';
      a.style.backgroundRepeat = 'no-repeat';
      a.style.backgroundPosition = 'left 100%';
      a.style.backgroundSize = '0% 2px';
      a.style.transition = 'color .25s ease, background-size .3s ' + EASE;
      a.addEventListener('mouseenter', function () { a.style.color = '#c79a3f'; a.style.backgroundSize = '100% 2px'; });
      a.addEventListener('mouseleave', function () { a.style.color = '#5c574f'; a.style.backgroundSize = '0% 2px'; });
    });

    // Hero capability chips: lift + tint on hover, gentle staggered float.
    root.querySelectorAll('section:first-of-type span[style*="border-radius:26px"], section:first-of-type span[style*="border-radius: 26px"]').forEach(function (chip, i) {
      chip.style.transition = 'transform .3s ' + EASE + ', box-shadow .3s ease';
      chip.style.animation = 'lmFloat ' + (4 + (i % 3)) + 's ease-in-out ' + (i * 0.3) + 's infinite';
      chip.addEventListener('mouseenter', function () { chip.style.animationPlayState = 'paused'; chip.style.transform = 'translateY(-4px) scale(1.05)'; chip.style.boxShadow = '0 10px 22px rgba(199,154,63,0.25)'; });
      chip.addEventListener('mouseleave', function () { chip.style.transform = 'none'; chip.style.boxShadow = '0 3px 10px rgba(0,0,0,0.04)'; chip.style.animationPlayState = 'running'; });
    });

    // Tag / module pills: lift on hover.
    root.querySelectorAll('span[style*="border-radius:18px"][style*="border:1px solid"], span[style*="border-radius:18px"][style*="border: 1px solid"], span[style*="border-radius: 18px"][style*="border: 1px solid"]').forEach(function (pill) {
      pill.style.transition = 'transform .25s ease, background-color .25s ease';
      pill.addEventListener('mouseenter', function () { pill.style.transform = 'translateY(-2px) scale(1.04)'; });
      pill.addEventListener('mouseleave', function () { pill.style.transform = 'none'; });
    });

    // Primary gradient buttons: brightness + glow lift on hover.
    root.querySelectorAll('a, button').forEach(function (b) {
      var bg = getComputedStyle(b).backgroundImage || '';
      if (!/gradient/.test(bg) || !/220,\s*181,\s*88/.test(bg)) return;
      var baseFilter = b.style.filter || '';
      b.style.transition = (b.style.transition ? b.style.transition + ', ' : '') + 'filter .3s ease';
      b.addEventListener('mouseenter', function () { b.style.filter = 'brightness(1.07) saturate(1.05)'; });
      b.addEventListener('mouseleave', function () { b.style.filter = baseFilter; });
    });

    // Nav: shrink + solidify on scroll.
    var nav = root.querySelector('nav');
    if (nav) {
      nav.style.transition = 'padding .3s ease, background-color .3s ease, box-shadow .3s ease';
      var onNav = function () {
        var s = window.scrollY > 40;
        nav.style.padding = s ? '11px 64px' : '18px 64px';
        nav.style.background = s ? 'rgba(250,247,240,0.96)' : 'rgba(250,247,240,0.85)';
        nav.style.boxShadow = s ? '0 6px 24px rgba(0,0,0,0.06)' : 'none';
      };
      window.addEventListener('scroll', onNav, { passive: true });
      onNav();
    }

    // Magnetic primary buttons.
    root.querySelectorAll('a, button').forEach(function (b) {
      var bg = getComputedStyle(b).backgroundImage || '';
      if (!/gradient/.test(bg) || !/220,\s*181,\s*88/.test(bg)) return;
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        var mx = (e.clientX - r.left - r.width / 2) / r.width;
        var my = (e.clientY - r.top - r.height / 2) / r.height;
        b.style.transform = 'translate(' + (mx * 10).toFixed(1) + 'px, ' + (my * 8 - 2).toFixed(1) + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = 'none'; });
    });

    // Parallax drift on founder photo.
    if (photo) {
      var img = photo.querySelector('img');
      if (img) {
        var onPar = function () {
          var r = photo.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) return;
          var prog = (window.innerHeight - r.top) / (window.innerHeight + r.height);
          img.style.transform = 'translateY(' + ((prog - 0.5) * -28).toFixed(1) + 'px) scale(1.06)';
        };
        window.addEventListener('scroll', onPar, { passive: true });
        onPar();
      }
    }

    // Cursor-follow glow on the dark final CTA.
    var darkCta = root.querySelector('#enroll');
    if (darkCta) {
      darkCta.style.backgroundColor = '#0f0d0a';
      darkCta.addEventListener('mousemove', function (e) {
        var r = darkCta.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width * 100).toFixed(1);
        var y = ((e.clientY - r.top) / r.height * 100).toFixed(1);
        darkCta.style.backgroundImage = 'radial-gradient(420px circle at ' + x + '% ' + y + '%, rgba(199,154,63,0.20), transparent 60%)';
      });
      darkCta.addEventListener('mouseleave', function () { darkCta.style.backgroundImage = 'none'; });
    }

    // Timeline connector line: draw downward when the pathway enters view.
    var tline = root.querySelector('#curriculum [style*="position:absolute"][style*="width:2px"], #curriculum [style*="position: absolute"][style*="width: 2px"]');
    if (tline) {
      tline.style.transformOrigin = 'top';
      tline.style.transform = 'scaleY(0)';
      var lineIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.style.animation = 'lmDrawLine 1.2s cubic-bezier(.16,.84,.44,1) both';
            lineIO.unobserve(e.target);
          }
        });
      }, { threshold: 0.2 });
      lineIO.observe(tline);
    }

    // Hero entrance: stagger the hero's direct children on load.
    var hero = root.querySelector('section');
    if (hero) {
      [].slice.call(hero.children).forEach(function (el, i) {
        if (el.getAttribute && el.getAttribute('aria-hidden') === 'true') return; // skip orbs
        el.__lmPrep = true;
        reveals.push(el);
        if (!MOTION_OK) return;
        el.style.opacity = '0';
        el.style.transform = 'translateY(28px)';
        el.style.transition = 'opacity .8s ' + EASE + ' ' + (i * 80) + 'ms, transform .8s ' + EASE + ' ' + (i * 80) + 'ms';
      });
      if (MOTION_OK) requestAnimationFrame(function () { requestAnimationFrame(function () {
        [].slice.call(hero.children).forEach(function (el) { if (el.__lmPrep) showEl(el); });
      }); });
    }

    // Failsafe: guarantee visibility shortly after load.
    setTimeout(function () { reveals.forEach(showEl); }, 1600);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') reveals.forEach(showEl);
    });
  }

  // ---- Boot -----------------------------------------------------------------
  function boot() {
    // current year
    var year = new Date().getFullYear();
    document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = year; });

    modal = document.querySelector('[data-modal]');
    bar = document.querySelector('[data-bar]');

    renderPrograms();
    renderFaqs();

    document.querySelectorAll('[data-open-modal]').forEach(function (b) { b.addEventListener('click', openModal); });
    var closeBtn = document.querySelector('[data-close-modal]');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (modal) modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    var card = document.querySelector('[data-modal-card]');
    if (card) card.addEventListener('click', function (e) { e.stopPropagation(); });
    var submitBtn = document.querySelector('[data-submit]');
    if (submitBtn) submitBtn.addEventListener('click', submitForm);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    setTimeout(initMotion, 60);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
