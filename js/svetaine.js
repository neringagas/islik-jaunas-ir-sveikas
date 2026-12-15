(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = typeof window.gsap !== "undefined" && !reduce;

  /* Meniu telefone */
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav__toggle");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Uždaryti" : "Meniu";
  });
  document.querySelectorAll(".nav__links a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Meniu";
    });
  });

  /* Vienas įėjimo judesys pirmame ekrane */
  if (hasGsap) {
    var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".hero__photo img", { scale: 1.12, opacity: 0, duration: 1.6 }, 0)
      .from(".hero .ln", { y: 40, opacity: 0, duration: .9, stagger: .12 }, .2)
      .to(".hero__photo img", { scale: 1.07, duration: 14, ease: "sine.inOut", repeat: -1, yoyo: true }, 1.6);
  }

  /* Kortelių pasvirimas pagal pelę */
  if (hasGsap && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".card").forEach(function (card) {
      var box = card.querySelector(".card__img");
      card.addEventListener("pointermove", function (e) {
        var r = box.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        gsap.to(box, { rotateY: x * 16, rotateX: -y * 16, transformPerspective: 700, duration: .5, ease: "power2.out" });
      });
      card.addEventListener("pointerleave", function () {
        gsap.to(box, { rotateY: 0, rotateX: 0, duration: .8, ease: "elastic.out(1, .5)" });
      });
    });
  }

  /* Judesys slenkant puslapį */
  if (hasGsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    var up = function (el, extra) {
      return Object.assign({ y: 44, opacity: 0, duration: .9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 86%", once: true } }, extra || {});
    };

    gsap.utils.toArray("main section:not(.hero) .h2").forEach(function (h) { gsap.from(h, up(h)); });
    gsap.utils.toArray(".prod__group").forEach(function (h) { gsap.from(h, up(h, { y: 24 })); });

    gsap.from(".quiz__side p, .quiz__bar, .quiz__count", up(".quiz", { y: 20, stagger: .08 }));
    gsap.from(".q__text, .opt", up(".quiz__stage", { y: 30, stagger: .08 }));

    ScrollTrigger.batch(".card", {
      start: "top 88%", once: true,
      onEnter: function (b) { gsap.from(b, { y: 60, opacity: 0, duration: .8, stagger: .1, ease: "power3.out" }); }
    });

    gsap.utils.toArray(".prod__photo, .about__photo").forEach(function (img) {
      gsap.fromTo(img, { y: 40 }, { y: -40, ease: "none",
        scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } });
    });

    var q = document.querySelector(".quote");
    if (q) {
      q.innerHTML = q.textContent.split(" ").map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ");
      gsap.fromTo(".quote .w", { opacity: .15 }, { opacity: 1, stagger: .2, ease: "none",
        scrollTrigger: { trigger: q, start: "top 80%", end: "top 35%", scrub: true } });
    }

    gsap.from(".facts div, .steps li", up(".about__in", { y: 24, stagger: .07, duration: .7 }));

    document.querySelectorAll(".count").forEach(function (el) {
      var to = parseInt(el.getAttribute("data-to"), 10), o = { v: 0 };
      ScrollTrigger.create({ trigger: el, start: "top 90%", once: true, onEnter: function () {
        gsap.to(o, { v: to, duration: 1.8, ease: "power2.out", onUpdate: function () {
          el.textContent = Math.round(o.v).toLocaleString("lt-LT");
        } });
      } });
    });

    gsap.utils.toArray(".path li").forEach(function (li, i) {
      gsap.from(li, up(".path", { y: 40, delay: i * .12 }));
    });
    gsap.from(".packs, .honest", up(".work__low", { y: 50, stagger: .15 }));
    gsap.from(".faq__list details", up(".faq__list", { y: 24, stagger: .07, duration: .6 }));
    gsap.from(".contact__lead, .ways li", up(".contact", { y: 30, stagger: .08 }));
  }

  /* Energijos testas */
  var QUESTIONS = [
    { t: "Išsimiegi, o ryte vis tiek keliesi pavargusi?", a: "rytas" },
    { t: "Užmiegi be bėdų, bet pabundi 4–5 ryto ir nebeužmiegi?", a: "miegas" },
    { t: "Po pietų traukia saldumynų arba dar vieno puodelio kavos?", a: "rytas" },
    { t: "Po valgio pučia pilvą ar jauti sunkumą?", a: "zarnynas" },
    { t: "Vakare sunku atsipalaiduoti, nes galvoje sukasi dienos reikalai?", a: "miegas" },
    { t: "Sunku susikaupti, o mintys dienos viduryje būna lyg rūke?", a: "rytas" },
    { t: "Tamsiuoju metu peršali dažniau, nei norėtųsi?", a: "imunitetas" },
    { t: "Savijauta ir nuotaika keičiasi kartu su ciklu ar menopauze?", a: "hormonai" }
  ];

  var P = {
    sunrise: { n: "Sunrise", img: "sunrise", url: "sunrise" },
    kava: { n: "Kava su 7 grybais", img: "7-coffee", url: "7-coffee" },
    colon: { n: "ColonGuard", img: "colon-guard", url: "colon-guard" },
    sunset: { n: "Sunset", img: "sunset", url: "sunset" },
    probio: { n: "ProBio C+", img: "probio-c", url: "probio-c" },
    alpha: { n: "AlphaMax V+", img: "alphamax-v", url: "alphamax-v" }
  };

  var AREAS = {
    rytas: { h: "Tau labiausiai trūksta ryto jėgų", p: "Kai net išsimiegojusi keliesi pavargusi, kūnas tau kažką sako. Pradėk nuo mažų įpročių: ryte, dar prieš kavą, išgerk stiklinę šilto vandens, praverk langą ir pajudėk bent kelias minutes. Pusryčiams rinkis tikrą maistą, ne bandelę bėgte. Kai įpročiai pradės keistis, papildomai pasidomėk Sunrise arba kava su 7 grybais.", prod: ["sunrise", "kava"], short: "trūksta ryto jėgų" },
    miegas: { h: "Tavo jėgas vagia neramios naktys", p: "Kai naktį pabundi ir galvoje sukasi mintys, ryte jėgų nebelieka. Pradėk nuo natūralių dalykų: vakare padėk telefoną į šoną, mažiau ekranų prieš miegą ir daugiau gryno oro dienos metu. Net trumpas pasivaikščiojimas vakare padeda nurimti. O kai norisi daugiau ramybės, pasidomėk Sunset: jis skirtas vakaro ramybei ir lengvesniam užmigimui.", prod: ["sunset"], short: "neramus miegas" },
    zarnynas: { h: "Tavo dėmesio prašo pilvas", p: "Pūtimas po valgio nėra norma, prie kurios reikia priprasti. Pradėk nuo paprastų pokyčių: daugiau vandens per dieną, lėčiau valgyk ir gerai sukramtyk, vakarienė lengvesnė ir ne prieš pat miegą, daugiau daržovių lėkštėje. O kai pilve uraganas ir savijauta nekokia, padės ColonGuard: jis geriamas vakare, po vakarienės.", prod: ["colon"], short: "pilvas ir žarnynas" },
    imunitetas: { h: "Tau reikia stipresnio pagrindo iš vidaus", p: "Kai peršalimai nesiliauja, susirūpink savo žarnynu ir kasdienybe. Eik miegoti anksčiau, gerk daugiau šilto vandens, kasdien pabūk lauke ir į lėkštę dėk daugiau daržovių. Pailsėjęs organizmas lengviau atsilaiko. O tuos pokyčius gali palaikyti ProBio C+: jis skirtas imunitetui ir žarnynui, tinka visai šeimai.", prod: ["probio"], short: "dažnai peršalu" },
    hormonai: { h: "Tavo savijauta šoka kartu su hormonais", p: "Kai nuotaika ir jėgos keičiasi kartu su ciklu, tai ne tavo kaltė ir ne silpnumas. Pradėk nuo savęs: daugiau poilsio sunkesnėmis dienomis, mažiau cukraus ir kavos, daugiau judesio ir laiko sau. Kūnas tai pajunta greičiau, nei manai. Papildomai pasidomėk AlphaMax V+: jis skirtas moters hormonų pusiausvyrai, energijai ir nuotaikai palaikyti.", prod: ["alpha"], short: "savijauta keičiasi su hormonais" }
  };

  var q = 0, answers = [];
  var stage = document.getElementById("stage");
  var qBox = document.getElementById("q");
  var qText = document.getElementById("q-text");
  var opts = document.querySelectorAll(".opt");
  var back = document.getElementById("back");
  var bar = document.getElementById("bar");
  var count = document.getElementById("count");
  var res = document.getElementById("res");
  var resultText = "";

  function setProgress(i) {
    var w = Math.min(100, ((i + 1) / QUESTIONS.length) * 100) + "%";
    if (hasGsap) gsap.to(bar, { width: w, duration: .4, ease: "power2.out" });
    else bar.style.width = w;
  }

  function swap(fn) {
    if (!hasGsap) { fn(); return; }
    gsap.to(qBox, { opacity: 0, x: -14, duration: .16, ease: "power2.in", onComplete: function () {
      fn();
      gsap.fromTo(qBox, { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: .26, ease: "power2.out" });
    } });
  }

  function render() {
    qText.textContent = QUESTIONS[q].t;
    opts.forEach(function (o) { o.classList.remove("is-picked"); });
    back.hidden = q === 0;
    count.textContent = (q + 1) + " klausimas iš " + QUESTIONS.length;
    setProgress(q);
  }

  opts.forEach(function (o) {
    o.addEventListener("click", function () {
      if (o.disabled) return;
      o.classList.add("is-picked");
      opts.forEach(function (b) { b.disabled = true; });
      answers[q] = parseInt(o.getAttribute("data-v"), 10);
      setTimeout(function () {
        opts.forEach(function (b) { b.disabled = false; });
        if (q < QUESTIONS.length - 1) { q++; swap(render); }
        else showResult();
      }, hasGsap ? 140 : 0);
    });
  });

  back.addEventListener("click", function () {
    if (q > 0) { q--; swap(render); }
  });

  function card(key) {
    var p = P[key];
    return '<a href="https://yesglobal.net/lt/products/' + p.url + '" target="_blank" rel="noopener">' +
      '<img src="img/' + p.img + '.webp" alt="" width="52" height="52">' + p.n + "</a>";
  }

  function showResult() {
    var score = {}, max = {};
    QUESTIONS.forEach(function (item, i) {
      score[item.a] = (score[item.a] || 0) + (answers[i] || 0);
      max[item.a] = (max[item.a] || 0) + 4;
    });
    var ranked = Object.keys(score)
      .map(function (k) { return { k: k, r: score[k] / max[k] }; })
      .filter(function (x) { return x.r >= .5; })
      .sort(function (a, b) { return b.r - a.r; });

    var h, p, prods = [];
    if (!ranked.length) {
      h = "Atrodo, energijos tau užtenka";
      p = "Puiku. Saugok tai, kas veikia: miegą, vandenį ir judesį. Jei nori palaikymo ir idėjų kasdienai, ateik į mano Facebook grupę „Išlik jaunas ir sveikas“.";
      resultText = "SUDOMINO. Atlikau energijos testą: energijos užtenka, bet noriu sužinoti daugiau.";
    } else {
      var top = AREAS[ranked[0].k];
      h = top.h;
      p = top.p;
      prods = top.prod.slice();
      var keys = ranked.map(function (x) { return x.k; });
      var tri = ["rytas", "miegas", "zarnynas"].filter(function (k) { return keys.indexOf(k) > -1; });
      if (tri.length >= 2) {
        p += " Kai jėgų trūksta ir ryte, ir vakare, verta pakoreguoti įpročius visą dieną ir rinktis sveikesnes alternatyvas: ryte stiklinė šilto vandens prieš kavą, pietums daugiau daržovių vietoj bandelės, popietę saujelė riešutų ar vaisius vietoj saldumynų, vakare knyga ar pasivaikščiojimas vietoj ekrano. O šiuos pokyčius gali palaikyti natūralus Sveikatos trikampis: Sunrise rytui, ColonGuard ir Sunset vakarui. Jie veikia kartu ir padeda atkurti viso organizmo balansą.";
        prods = ["sunrise", "colon", "sunset"];
      } else if (ranked[1]) {
        var second = AREAS[ranked[1].k];
        p += " Antroje vietoje tau: " + second.short + ".";
        second.prod.forEach(function (k) { if (prods.indexOf(k) < 0) prods.push(k); });
      }
      resultText = "SUDOMINO. Atlikau energijos testą. Mano rezultatas: " +
        ranked.slice(0, 3).map(function (x) { return AREAS[x.k].short; }).join(", ") + ".";
    }

    document.getElementById("res-h").textContent = h;
    document.getElementById("res-p").textContent = p;
    document.getElementById("res-prod").innerHTML = prods.slice(0, 3).map(card).join("");
    document.getElementById("hint").textContent = "";
    count.textContent = "Testas baigtas";
    setProgress(QUESTIONS.length);

    var showIt = function () {
      qBox.hidden = true;
      res.hidden = false;
      res.focus({ preventScroll: true });
      if (stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    if (hasGsap) {
      gsap.to(qBox, { opacity: 0, duration: .18, onComplete: function () {
        showIt();
        gsap.from(res.children, { y: 16, opacity: 0, duration: .5, stagger: .06, ease: "power3.out", clearProps: "all" });
      } });
    } else showIt();
  }

  document.getElementById("again").addEventListener("click", function () {
    q = 0; answers = [];
    res.hidden = true;
    qBox.hidden = false;
    if (hasGsap) gsap.set(qBox, { opacity: 1, x: 0 });
    render();
    opts[0].focus();
  });

  document.getElementById("send").addEventListener("click", function () {
    var hint = document.getElementById("hint");
    var open = function () { window.open("https://m.me/neringa.sabaliauskaite", "_blank", "noopener"); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(resultText).then(function () {
        hint.textContent = "Tavo rezultatas nukopijuotas. Messenger lange tiesiog įklijuok jį žinutėje.";
        open();
      }, function () {
        hint.textContent = "Messenger lange parašyk: " + resultText;
        open();
      });
    } else {
      hint.textContent = "Messenger lange parašyk: " + resultText;
      open();
    }
  });

  render();
})();
