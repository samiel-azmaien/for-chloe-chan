(() => {
  const NOTE = "chloe chan you walked into my life out of nowhere and somehow became my favorite part of every single day. i used to think i had everything figured out on my own, and then you showed up and made me realize how much better life actually is when i get to share it with you. most people would probably think we are crazy for trying to make things work this quickly, but we both saw the spark early and it just felt right from the start. you genuinely changed the way i look at everything. i know we have been doing this unofficially, but i want today to be our official anniversary. chloe chan will you be my girlfriend?";

  const photos = {
    magazine: { src: "./photos/love-story.jpg", alt: "Love Story magazine cover of Samiel and Chloe", cap: "the romance issue ♡" },
    beach: { src: "./photos/beach.jpg", alt: "Chloe sitting on the beach at dusk", cap: "beach night" },
    coldplay: { src: "./photos/coldplay.jpg", alt: "Chloe at the Coldplay concert", cap: "my universe" },
    castle1: { src: "./photos/castle-1.jpg", alt: "Samiel and Chloe in front of the red castle", cap: "universal nights" },
    castle2: { src: "./photos/castle-2.jpg", alt: "Samiel and Chloe smiling together at the castle", cap: "heads together" },
    castle3: { src: "./photos/castle-3.jpg", alt: "Samiel and Chloe leaning close at the castle", cap: "leaning close" },
    castle4: { src: "./photos/castle-4.jpg", alt: "Samiel and Chloe with a peace sign at the castle", cap: "peace, us" },
    burgundy: { src: "./photos/mirror-burgundy.jpg", alt: "Mirror selfie in a burgundy top", cap: "that mirror selfie" },
    f1: { src: "./photos/mirror-f1.jpg", alt: "Mirror selfie in a black jersey, peace sign", cap: "f1 fit" },
  };

  function polaroid(key, extraClass) {
    const p = photos[key];
    return `<button type="button" class="polaroid ${extraClass || ""}" data-photo="${key}" aria-label="open photo: ${p.cap}">
      <span class="washi ${key === "coldplay" || key === "f1" ? "butter" : ""}" aria-hidden="true"></span>
      <img src="${p.src}" alt="${p.alt}" loading="lazy" decoding="async" />
      <span class="cap">${p.cap}</span>
    </button>`;
  }

  function boothShot(key) {
    const p = photos[key];
    return `<button type="button" class="booth-shot" data-photo="${key}" aria-label="open photo: ${p.cap}">
      <img src="${p.src}" alt="${p.alt}" loading="lazy" decoding="async" />
    </button>`;
  }

  const scrap = document.createElement("section");
  scrap.id = "scrapbook";
  scrap.setAttribute("aria-label", "photo scrapbook and love note");
  scrap.innerHTML = `
    <div class="scrap-page">
      <header class="scrap-head">
        <p class="kicker">a little scrapbook</p>
        <h1>us, lately</h1>
        <p>tap a photo to open it</p>
      </header>
      <div class="scrap-board">
        <span class="spark s1" aria-hidden="true">♡</span>
        <span class="spark s2" aria-hidden="true">✦</span>
        <span class="spark s3" aria-hidden="true">♡</span>
        ${polaroid("magazine", "hero-cover")}
        <div class="pair">
          ${polaroid("beach")}
          ${polaroid("coldplay")}
        </div>
        <div class="booth-wrap">
          <div class="booth">
            <span class="washi" aria-hidden="true"></span>
            ${boothShot("castle1")}
            ${boothShot("castle2")}
            ${boothShot("castle3")}
            ${boothShot("castle4")}
            <p class="booth-cap">universal nights ♡</p>
          </div>
        </div>
        <div class="pair">
          ${polaroid("burgundy")}
          ${polaroid("f1")}
        </div>
      </div>
      <article class="note-card">
        <span class="tape" aria-hidden="true"></span>
        <p class="kicker">a note from samiel</p>
        <p class="love"></p>
        <p class="note-sign">yours, samiel</p>
      </article>
      <button type="button" class="scrap-next" id="scrap-next">keep going ♡</button>
      <p class="scrap-hint">one more thing…</p>
    </div>
  `;
  scrap.querySelector(".love").textContent = NOTE;
  document.body.appendChild(scrap);

  const lb = document.createElement("div");
  lb.id = "photo-lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "photo");
  lb.innerHTML = `<div class="lb-card">
    <button type="button" class="lb-close" aria-label="close photo">×</button>
    <img alt="" />
    <span class="cap"></span>
  </div>`;
  document.body.appendChild(lb);

  let passed = false;
  let showing = false;

  function openLb(key) {
    const p = photos[key];
    if (!p) return;
    const img = lb.querySelector("img");
    img.src = p.src;
    img.alt = p.alt;
    lb.querySelector(".cap").textContent = p.cap;
    lb.classList.add("is-open");
    lb.querySelector(".lb-close").focus();
  }
  function closeLb() {
    lb.classList.remove("is-open");
  }

  scrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-photo]");
    if (btn) openLb(btn.getAttribute("data-photo"));
  });
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target.closest(".lb-close")) closeLb();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLb();
  });

  function showScrap() {
    showing = true;
    document.body.classList.add("scrap-open");
    window.scrollTo(0, 0);
  }
  function hideScrap() {
    showing = false;
    document.body.classList.remove("scrap-open");
  }

  document.getElementById("scrap-next").addEventListener("click", () => {
    passed = true;
    hideScrap();
    window.scrollTo(0, 0);
    const yes = document.querySelector(".yes-btn");
    if (yes) yes.focus({ preventScroll: true });
  });

  function sync() {
    const ask = document.querySelector(".ask");
    const sealed = document.querySelector(".envelope-btn");
    const celebrate = document.querySelector(".celebrate");
    if (sealed) {
      passed = false;
      if (showing) hideScrap();
      return;
    }
    if (celebrate) {
      if (showing) hideScrap();
      return;
    }
    if (ask && !passed) {
      if (!showing) showScrap();
    } else if (!ask && showing) {
      hideScrap();
    }
  }

  const obs = new MutationObserver(sync);
  obs.observe(document.getElementById("root"), { childList: true, subtree: true });
  sync();

  let noPresses = 0;
  let lastNoAt = 0;
  function applyYesGrowth() {
    const yes = document.querySelector(".yes-btn");
    if (!yes || noPresses === 0) return;
    yes.style.transition = "all 240ms cubic-bezier(0.22, 1, 0.36, 1)";
    if (noPresses === 1) {
      yes.style.fontSize = "1.5rem";
      yes.style.padding = "18px 44px";
      yes.style.minWidth = "200px";
    } else if (noPresses === 2) {
      yes.style.fontSize = "2rem";
      yes.style.padding = "26px 60px";
      yes.style.minWidth = "260px";
    } else if (noPresses === 3) {
      yes.style.fontSize = "2.6rem";
      yes.style.padding = "36px 72px";
      yes.style.minWidth = "80vw";
      yes.style.minHeight = "24vh";
    } else if (noPresses === 4) {
      yes.style.fontSize = "3.2rem";
      yes.style.padding = "44px 80px";
      yes.style.minWidth = "90vw";
      yes.style.minHeight = "48vh";
      yes.style.position = "relative";
      yes.style.zIndex = "9998";
    } else {
      yes.style.position = "fixed";
      yes.style.inset = "10px";
      yes.style.width = "calc(100vw - 20px)";
      yes.style.height = "calc(100dvh - 20px)";
      yes.style.minWidth = "unset";
      yes.style.minHeight = "unset";
      yes.style.margin = "0";
      yes.style.borderRadius = "26px";
      yes.style.fontSize = "clamp(3.2rem, 14vw, 6rem)";
      yes.style.display = "flex";
      yes.style.alignItems = "center";
      yes.style.justifyContent = "center";
      yes.style.zIndex = "99999";
      yes.style.transform = "none";
      const no = document.querySelector(".no-btn");
      if (no) no.style.zIndex = "1";
    }
  }
  function onNoAttempt(e) {
    if (!e.target.closest(".no-btn")) return;
    const now = Date.now();
    if (now - lastNoAt < 180) return;
    lastNoAt = now;
    noPresses += 1;
    requestAnimationFrame(applyYesGrowth);
    setTimeout(applyYesGrowth, 40);
  }
  document.addEventListener("pointerdown", onNoAttempt, true);
  document.addEventListener("click", (e) => {
    if (e.target.closest(".yes-btn") || e.target.closest(".envelope-btn")) {
      noPresses = 0;
    } else {
      onNoAttempt(e);
    }
  }, true);
})();
