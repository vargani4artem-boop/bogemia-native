(function () {
  const D = window.BOGEMIA_DATA;
  if (!D) return;

  const fmt = (n) => Number(n).toLocaleString("uk-UA") + " ₴";
  window.dataLayer = window.dataLayer || [];

  function trackEvent(eventName, payload) {
    window.dataLayer.push({ event: eventName, ...payload });
  }

  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem("bogemia_native_cart") || "[]");
  } catch (e) {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem("bogemia_native_cart", JSON.stringify(cart));
    } catch (e) {}
  }

  // ==================== 1. HEADER: CATALOG DROPDOWN & SEARCH ====================
  function renderHeaderDropdown() {
    const catEl = document.getElementById("headerDropCategories");
    const brEl = document.getElementById("headerDropBrands");

    if (catEl && D.nativeCategories) {
      catEl.innerHTML = D.nativeCategories
        .map(
          (c) => `
        <a href="${c.href}" class="drop-cat-item" data-close-drop="1" ${c.isPreview ? `data-cat-preview="${c.id}"` : ""}>
          <span style="font-size:14px;font-weight:500;">${c.name} ${c.isPreview ? '<span style="opacity:0.55;font-size:11px;">(прев\'ю)</span>' : ""}</span>
          <span class="drop-brand-pill">${c.brand}</span>
        </a>`
        )
        .join("");
    }

    if (brEl && D.manufacturers) {
      brEl.innerHTML = D.manufacturers
        .map(
          (m) => `
        <li>
          <a href="${m.featuredHref || "./index.html#manufacturers"}" style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-radius:10px;background:rgba(255,255,255,0.05);font-size:14px;" data-close-drop="1">
            <strong>${m.name}</strong>
            <span style="color:var(--yellow);font-size:12px;">${m.country} →</span>
          </a>
        </li>`
        )
        .join("");
    }

    const drop = document.getElementById("catalogDropdown");
    const triggers = document.querySelectorAll("[data-toggle-catalog]");
    if (drop && triggers.length) {
      triggers.forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const isOpen = drop.classList.toggle("open");
          triggers.forEach((t) => t.classList.toggle("active", isOpen));
        });
      });

      document.addEventListener("click", (e) => {
        if (
          (!e.target.closest("#catalogDropdown") && !e.target.closest("[data-toggle-catalog]")) ||
          e.target.closest("[data-close-drop]")
        ) {
          drop.classList.remove("open");
          triggers.forEach((t) => t.classList.remove("active"));
        }
      });
    }
  }

  function setupSearch() {
    const toggleBtn = document.getElementById("searchToggleBtn");
    const searchBar = document.getElementById("headerSearchBar");
    const input = document.getElementById("siteSearchInput");
    const res = document.getElementById("siteSearchResults");

    if (toggleBtn && searchBar && input) {
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = searchBar.classList.toggle("open");
        if (open) {
          setTimeout(() => input.focus(), 40);
        }
      });
    }

    if (!input || !res) return;

    function updateSearch(val) {
      const q = val.trim().toLowerCase();
      const items = q
        ? D.searchItems.filter((x) => x.name.toLowerCase().includes(q) || x.sku.toLowerCase().includes(q))
        : D.searchItems.slice(0, 5);

      if (!items.length) {
        res.innerHTML = `<div style="padding:14px 18px;font-size:13.5px;color:var(--muted);">Нічого не знайдено. Спробуйте «Titano», «FT-TWIN-80» або «OKCE».</div>`;
      } else {
        res.innerHTML = items
          .slice(0, 6)
          .map(
            (it) => `
          <a href="${it.url}" class="search-row">
            <img src="${it.img}" alt="${it.name}" width="44" height="44">
            <div style="flex:1;min-width:0;">
              <div style="font-size:13.5px;font-weight:600;color:var(--ink);">${it.name}</div>
              <div style="font-size:11.5px;color:var(--muted);font-family:var(--font-mono);">Артикул: ${it.sku}</div>
            </div>
            <strong style="font-size:14px;color:var(--ink);white-space:nowrap;">${fmt(it.price)}</strong>
          </a>`
          )
          .join("");
      }
      res.classList.add("open");
    }

    input.addEventListener("focus", () => updateSearch(input.value));
    input.addEventListener("input", () => updateSearch(input.value));
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#headerSearchBar") && !e.target.closest("#searchToggleBtn")) {
        res.classList.remove("open");
      }
    });
  }

  // ==================== 2. NATIVE HERO SLIDER ====================
  function initHeroSlider() {
    const viewport = document.getElementById("heroSlideViewport");
    if (!viewport || !D.heroSlides || !D.heroSlides.length) return;

    const imgEl = document.getElementById("heroSlideImg");
    const titleEl = document.getElementById("heroSlideTitle");
    const subEl = document.getElementById("heroSlideSub");
    const ctaEl = document.getElementById("heroSlideCta");
    const dotsWrap = document.getElementById("heroDotsWrap");
    const prevBtn = document.getElementById("heroPrevBtn");
    const nextBtn = document.getElementById("heroNextBtn");

    let idx = 0;
    let timer = null;

    function renderDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = D.heroSlides
        .map(
          (_, i) =>
            `<button type="button" class="hero-dot ${i === idx ? "active" : ""}" data-slide-dot="${i}" aria-label="Слайд ${i + 1}"></button>`
        )
        .join("");
      dotsWrap.querySelectorAll("[data-slide-dot]").forEach((d) => {
        d.addEventListener("click", () => {
          goTo(parseInt(d.getAttribute("data-slide-dot"), 10));
          resetTimer();
        });
      });
    }

    function goTo(nextIdx) {
      idx = (nextIdx + D.heroSlides.length) % D.heroSlides.length;
      const s = D.heroSlides[idx];
      if (imgEl) {
        imgEl.src = s.image;
        imgEl.srcset = `${s.imageSm} 640w, ${s.image} 1280w`;
        imgEl.alt = s.title;
      }
      if (titleEl) titleEl.textContent = s.title;
      if (subEl) subEl.textContent = s.subtitle;
      if (ctaEl) {
        ctaEl.textContent = s.cta;
        ctaEl.setAttribute("href", s.href);
      }
      renderDots();
    }

    function resetTimer() {
      if (timer) clearInterval(timer);
      timer = setInterval(() => goTo(idx + 1), 6500);
    }

    prevBtn?.addEventListener("click", () => {
      goTo(idx - 1);
      resetTimer();
    });
    nextBtn?.addEventListener("click", () => {
      goTo(idx + 1);
      resetTimer();
    });

    viewport.addEventListener("mouseenter", () => timer && clearInterval(timer));
    viewport.addEventListener("mouseleave", resetTimer);

    renderDots();
    resetTimer();
  }

  // ==================== 3. HOMEPAGE SECTIONS ====================
  function renderHomepage() {
    // Flagship 3 Series
    const seriesWrap = document.getElementById("homeSeriesGrid");
    if (seriesWrap && D.flagshipSeries) {
      seriesWrap.innerHTML = D.flagshipSeries
        .map(
          (s) => `
        <a href="${s.url}" class="series-card" ${s.isPreviewSeries ? `data-series-notice="${s.name}"` : ""}>
          <div class="series-photo">
            <img
              src="${s.image}"
              srcset="${s.imageSm} 480w, ${s.image} 800w"
              sizes="(max-width: 768px) 94vw, 31vw"
              alt="${s.name}"
              width="800"
              height="600"
              loading="lazy"
              decoding="async"
            >
            <span class="series-vol-badge">${s.volumesText}</span>
          </div>
          <div class="series-content">
            <span class="series-brand">${s.brand}</span>
            <h3 class="series-name">${s.name}</h3>
            <p class="series-distinction">${s.distinction}</p>
            <div class="series-foot">
              <span class="series-price">від ${fmt(s.priceFrom)}</span>
              <span class="series-pill-cta">${s.ctaLabel} →</span>
            </div>
          </div>
        </a>`
        )
        .join("");

      seriesWrap.querySelectorAll("[data-series-notice]").forEach((card) => {
        card.addEventListener("click", (e) => {
          e.preventDefault();
          openSeriesPreviewModal(card.getAttribute("data-series-notice"));
        });
      });
    }

    // Native 10 Category Cards with Translucent Subcategory Pills
    const catsWrap = document.getElementById("homeNativeCategoriesGrid");
    if (catsWrap && D.nativeCategories) {
      catsWrap.innerHTML = D.nativeCategories
        .map((c) => {
          const pillsHtml = (c.pills || [])
            .map(
              (p) =>
                `<a href="${c.href}" class="subcat-pill" ${c.isPreview ? `data-cat-preview="${c.id}"` : ""}>${p}</a>`
            )
            .join("");

          return `
        <article class="native-cat-card ${c.span2 ? "span-2" : ""} ${c.compact ? "compact" : ""}">
          <img src="${c.image}" alt="${c.name}" class="native-cat-bg" width="640" height="420" loading="lazy" decoding="async">
          <div class="native-cat-shade"></div>
          <div class="native-cat-top">
            <h3 class="native-cat-title">
              <a href="${c.href}" ${c.isPreview ? `data-cat-preview="${c.id}"` : ""}>${c.name}</a>
            </h3>
            <span class="native-cat-brand">${c.brand}</span>
          </div>
          <div class="native-cat-pills">${pillsHtml}</div>
        </article>`;
        })
        .join("");
    }

    // Manufacturers + Filter Tabs
    const mfgWrap = document.getElementById("homeManufacturersGrid");
    const tabsWrap = document.getElementById("mfgFilterTabs");
    if (mfgWrap && D.manufacturers) {
      function drawMfg(filterId) {
        const list = filterId === "all" ? D.manufacturers : D.manufacturers.filter((m) => m.id === filterId);
        mfgWrap.innerHTML = list
          .map(
            (m) => `
          <article class="mfg-card">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;">
                <span class="mfg-logo">${m.name}</span>
                <span style="font-size:12px;color:var(--green);font-weight:700;">${m.country}</span>
              </div>
              <div style="font-size:12px;font-weight:600;color:var(--ink);margin-bottom:8px;">${m.status}</div>
              <p style="font-size:13.5px;color:var(--muted);line-height:1.48;">${m.desc}</p>
            </div>
            <div style="padding-top:12px;border-top:1px solid #ECEFE8;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;">
              <span style="color:var(--muted);">${m.lines}</span>
              <a href="${m.featuredHref || "#flagship-series"}" style="font-weight:700;color:var(--ink);text-decoration:underline;">Детальніше</a>
            </div>
          </article>`
          )
          .join("");
      }

      drawMfg("all");

      if (tabsWrap) {
        tabsWrap.querySelectorAll("[data-mfg-tab]").forEach((btn) => {
          btn.addEventListener("click", () => {
            tabsWrap.querySelectorAll("[data-mfg-tab]").forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            drawMfg(btn.getAttribute("data-mfg-tab"));
          });
        });
      }
    }

    // Native 8-cell White-Border Benefits Grid
    const benWrap = document.getElementById("homeBenefitsGrid");
    if (benWrap && D.benefits) {
      benWrap.innerHTML = D.benefits
        .map(
          (b, i) => `
        <article class="native-benefit-cell">
          <span class="benefit-num">0${i + 1}</span>
          <h3>${b.title}</h3>
          <p>${b.desc}</p>
        </article>`
        )
        .join("");
    }

    // Blog Grid
    const blogWrap = document.getElementById("homeBlogGrid");
    if (blogWrap && D.blogPosts) {
      blogWrap.innerHTML = D.blogPosts
        .map((p) => {
          const linksHtml = p.links
            ? `<div style="display:flex;flex-wrap:wrap;gap:10px;">` +
              p.links
                .map(
                  (l) =>
                    `<a href="${l.href}" data-preview-series="${l.previewSeries}" class="series-pill-cta" style="font-size:11.5px;">${l.label}</a>`
                )
                .join("") +
              `</div>`
            : `<a href="${p.modelHref}" class="series-pill-cta" style="align-self:flex-start;font-size:11.5px;">${p.modelLabel}</a>`;

          return `
        <article class="blog-card">
          <div>
            <div class="blog-meta">
              <span class="blog-tag-pill">${p.tag}</span>
              <span class="blog-date">${p.date}</span>
            </div>
            <h3 style="font-size:18px;font-weight:600;line-height:1.3;margin-bottom:10px;">${p.title}</h3>
            <p style="font-size:14px;color:var(--muted);">${p.excerpt}</p>
          </div>
          ${linksHtml}
        </article>`;
        })
        .join("");

      blogWrap.querySelectorAll("[data-preview-series]").forEach((lnk) => {
        lnk.addEventListener("click", (e) => {
          e.preventDefault();
          openSeriesPreviewModal(lnk.getAttribute("data-preview-series"));
        });
      });
    }

    // Native Consultation Form on Homepage
    const homeConsultForm = document.getElementById("homeNativeConsultForm");
    const homeConsultOk = document.getElementById("homeNativeConsultSuccess");
    if (homeConsultForm && homeConsultOk) {
      homeConsultForm.addEventListener("submit", (e) => {
        e.preventDefault();
        homeConsultForm.style.display = "none";
        homeConsultOk.style.display = "block";
      });
    }

    // Collapsible SEO Block
    const seoBtn = document.getElementById("seoToggleBtn");
    const seoBox = document.getElementById("seoCollapsibleBox");
    if (seoBtn && seoBox) {
      seoBtn.addEventListener("click", () => {
        const exp = seoBox.classList.toggle("expanded");
        seoBtn.textContent = exp ? "Показати менше ↑" : "Показати більше ↓";
      });
    }
  }

  // ==================== 4. PRODUCT PAGE (FERROLI TITANO TWIN) ====================
  function initProductPage() {
    const titleEl = document.getElementById("pdpTitle");
    if (!titleEl) return;

    const prod = D.ferroliProduct;
    const params = new URLSearchParams(window.location.search);
    const urlSku = params.get("sku");
    const campaignSource = params.get("utm_source") || document.referrer || "direct";

    let currentIdx = prod.variants.findIndex((v) => v.sku.toLowerCase() === (urlSku || "").toLowerCase());
    if (currentIdx < 0) {
      currentIdx = prod.variants.findIndex((v) => v.default);
      if (currentIdx < 0) currentIdx = 1;
    }

    function applyVariant(idx, pushUrl) {
      currentIdx = idx;
      const v = prod.variants[idx];

      if (pushUrl && window.history && window.history.replaceState) {
        const nextUrl = new URL(window.location.href);
        nextUrl.searchParams.set("sku", v.sku);
        window.history.replaceState({}, "", nextUrl.toString());
      }

      document.title = `${v.fullName} — ТМ «Богемія»`;
      const bc = document.getElementById("pdpBreadcrumbName");
      if (bc) bc.textContent = v.fullName;

      titleEl.textContent = v.fullName;
      document.getElementById("pdpSkuText").textContent = v.sku;
      document.getElementById("pdpVolInline").textContent = v.volLabel;
      document.getElementById("pdpPrice").textContent = fmt(v.price);
      document.getElementById("pdpInstallment").textContent = `Оплата частинами: 3 × ${fmt(Math.round(v.price / 3))}`;
      document.getElementById("pdpStockDispatch").textContent = `${v.stockStatus} · ${v.dispatchText}`;
      document.getElementById("pdpB2bInlineSku").textContent = v.sku;
      document.getElementById("pdpWeightNote").textContent = v.weightFull;
      document.getElementById("specSectionSku").textContent = v.sku;

      const mbPrice = document.getElementById("mobBarPrice");
      const mbSku = document.getElementById("mobBarSku");
      if (mbPrice) mbPrice.textContent = fmt(v.price);
      if (mbSku) mbSku.textContent = `${v.volLabel} · ${v.sku}`;

      const parts = v.dims.split("×").map((s) => s.trim());
      const svgCap = document.getElementById("svgModelCaption");
      const svgH = document.getElementById("svgHeightLabel");
      const svgW = document.getElementById("svgWidthLabel");
      const svgD = document.getElementById("svgDepthLabel");
      if (svgCap) svgCap.textContent = `${v.sku} (${v.dims})`;
      if (svgH && parts[0]) svgH.textContent = `В: ${parts[0]}`;
      if (svgW && parts[1]) svgW.textContent = `Ш: ${parts[1]} мм`;
      if (svgD) svgD.textContent = `Г: ${v.depthMm}`;

      const b2bAuto = document.getElementById("b2bAutoModelText");
      const b2bRo = document.getElementById("b2bReadonlyModel");
      const b2bHidSku = document.getElementById("b2bHiddenSku");
      const b2bHidSrc = document.getElementById("b2bHiddenSource");
      if (b2bAuto) b2bAuto.textContent = `${v.fullName} (Артикул: ${v.sku})`;
      if (b2bRo) b2bRo.value = `${v.fullName} · Артикул: ${v.sku}`;
      if (b2bHidSku) b2bHidSku.value = v.sku;
      if (b2bHidSrc) b2bHidSrc.value = campaignSource;

      const volWrap = document.getElementById("pdpVolButtons");
      if (volWrap) {
        volWrap.innerHTML = prod.variants
          .map(
            (item, i) => `
          <button type="button" class="vol-pill ${i === idx ? "active" : ""}" data-vselect="${i}">
            ${item.volLabel}
          </button>`
          )
          .join("");
        volWrap.querySelectorAll("[data-vselect]").forEach((b) => {
          b.addEventListener("click", () => {
            const nextI = parseInt(b.getAttribute("data-vselect"), 10);
            applyVariant(nextI, true);
            trackEvent("select_variant", { sku: prod.variants[nextI].sku, volume: prod.variants[nextI].volLabel });
          });
        });
      }

      const compBody = document.getElementById("pdpComparisonBody");
      if (compBody) {
        compBody.innerHTML = prod.variants
          .map(
            (item, i) => `
          <tr class="${i === idx ? "selected-row" : ""}" style="cursor:pointer;" data-comp-select="${i}">
            <td><strong>${item.volLabel}</strong> ${i === idx ? '<span style="font-size:11px;color:var(--ok);margin-left:6px;">(Обрано)</span>' : ""}</td>
            <td style="font-family:var(--font-mono);font-size:13px;">${item.sku}</td>
            <td>${item.v40}</td>
            <td style="font-family:var(--font-mono);font-size:13px;">${item.dims}</td>
            <td>${item.weightFull}</td>
            <td>${item.recommendedFor}</td>
            <td><strong>${fmt(item.price)}</strong></td>
          </tr>`
          )
          .join("");
        compBody.querySelectorAll("[data-comp-select]").forEach((row) => {
          row.addEventListener("click", () => {
            const nextI = parseInt(row.getAttribute("data-comp-select"), 10);
            applyVariant(nextI, true);
            window.scrollTo({ top: 0, behavior: "smooth" });
          });
        });
      }

      const specsBody = document.getElementById("pdpSpecsTableBody");
      if (specsBody) {
        const rows = [
          ["Виробник / Походження бренду", "Ferroli (Італія) · Офіційний імпортер ТМ «Богемія»"],
          ["Артикул (SKU)", v.sku],
          ["Номінальний об'єм", v.nominalVol],
          ["Вихід змішаної води 40 °C (V40)", v.v40],
          ["Габаритні розміри (В × Ш × Г)", v.dims],
          ["Глибина корпусу", v.depthMm],
          ["Внутрішня конструкція", "2 сталеві баки зі склокерамічним покриттям Blue Forever"],
          ["Електрична потужність і мережа", v.power],
          ["Час нагріву першого душу", v.heatTimeFirst],
          ["Керування та Smart-функції", "Сенсорна панель + вбудований Wi-Fi модуль (додаток EGEA Smart)"],
          ["Орієнтація монтажу", v.mounting],
          ["Маса порожнього / заповненого водою", `${v.weightEmpty} / ${v.weightFull}`],
          ["Макс. робочий тиск / Клас захисту", "8 бар / IPX4"],
          ["Офіційна гарантія та сервіс", prod.warrantySummary]
        ];
        specsBody.innerHTML = rows
          .map(
            ([k, val]) => `
          <tr>
            <th scope="row" style="width:38%;color:var(--muted);font-weight:600;">${k}</th>
            <td style="font-weight:600;color:var(--ink);">${val}</td>
          </tr>`
          )
          .join("");
      }

      const schemaEl = document.getElementById("pdpSchemaJson");
      if (schemaEl) {
        schemaEl.textContent = JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: v.fullName,
          sku: v.sku,
          brand: { "@type": "Brand", name: "Ferroli" },
          description: prod.mainDistinction,
          offers: {
            "@type": "Offer",
            priceCurrency: "UAH",
            price: String(v.price),
            availability: "https://schema.org/InStock",
            seller: { "@type": "Organization", name: "ТМ «Богемія»" }
          }
        });
      }
    }

    applyVariant(currentIdx, false);

    const mediaBox = document.getElementById("pdpMainMedia");
    document.querySelectorAll("[data-gallery-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-gallery-view]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const mode = btn.getAttribute("data-gallery-view");
        const v = prod.variants[currentIdx];
        if (mode === "photo1") {
          mediaBox.innerHTML = `<img src="./assets/img/ferroli-twin.webp" alt="${v.fullName}" width="800" height="600">`;
        } else if (mode === "photo2") {
          mediaBox.innerHTML = `<img src="./assets/img/hero-showroom.webp" alt="${v.fullName} у санвузлі" width="800" height="600">`;
        } else if (mode === "dims") {
          mediaBox.innerHTML = `
            <div style="aspect-ratio:4/3.1;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:32px;background:#FFFFFF;text-align:center;">
              <span class="kicker">Габарити обраного артикула ${v.sku}</span>
              <strong style="font-size:28px;color:var(--ink);font-family:var(--font-mono);margin:8px 0;">${v.dims}</strong>
              <p style="font-size:14.5px;color:var(--muted);max-width:420px;">Глибина корпусу лише <strong>${v.depthMm}</strong> — поміщається у стандартну сантехнічну шафу глибиною 30 см над інсталяцією.</p>
            </div>`;
        } else {
          mediaBox.innerHTML = `
            <div style="aspect-ratio:4/3.1;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:32px;background:#FFFFFF;text-align:center;">
              <span class="kicker">Двобакова архітектура Twin Tank</span>
              <strong style="font-size:22px;color:var(--ink);margin:8px 0;">Два баки з емаллю Blue Forever + 2 незалежні ТЕНи</strong>
              <p style="font-size:14.5px;color:var(--muted);max-width:440px;">Перший бак виходить на робочу температуру вже від ${v.heatTimeFirst}, забезпечуючи стабільний потік теплої води (${v.v40}).</p>
            </div>`;
        }
      });
    });

    function buySelected() {
      const v = prod.variants[currentIdx];
      addItemToCart({
        sku: v.sku,
        name: v.fullName,
        price: v.price,
        img: "./assets/img/ferroli-twin-sm.webp"
      });
    }
    document.getElementById("pdpBuyBtn")?.addEventListener("click", buySelected);
    document.getElementById("mobBarBuyBtn")?.addEventListener("click", buySelected);

    function openModelConsult(reasonPrefix) {
      const v = prod.variants[currentIdx];
      openModal(`
        <span class="kicker">${reasonPrefix}</span>
        <h3 style="font-size:21px;font-weight:700;color:var(--ink);margin-bottom:8px;">${v.fullName}</h3>
        <p style="font-size:13.5px;color:var(--muted);margin-bottom:16px;">Артикул <strong>${v.sku}</strong> підставлено автоматично — інженер відповість по розмірах ніші, підключенню та наявності.</p>
        <form data-lead-modal="consult" style="display:flex;flex-direction:column;gap:10px;">
          <input type="text" required placeholder="Ваше ім'я *" class="search-field rect" style="height:46px;">
          <input type="tel" required placeholder="Телефон (Telegram / Viber) *" class="search-field rect" style="height:46px;">
          <button type="submit" class="btn-yellow" style="width:100%;margin-top:4px;">Замовити консультацію</button>
        </form>
      `);
    }

    document.getElementById("pdpConsultBtn")?.addEventListener("click", () => openModelConsult("Консультація по обраній моделі"));
    document.getElementById("requestSizingHelpBtn")?.addEventListener("click", () => openModelConsult("Підбір об'єму під ваш об'єкт"));
    document.getElementById("askMountingEngineerBtn")?.addEventListener("click", () => openModelConsult("Питання інженеру з підключення"));

    const videoBox = document.getElementById("videoOnDemandBox");
    videoBox?.addEventListener("click", () => {
      const v = prod.variants[currentIdx];
      videoBox.innerHTML = `
        <div style="width:100%;height:100%;background:#191D1A;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px;text-align:center;">
          <span style="font-size:12px;color:var(--yellow);letter-spacing:0.08em;text-transform:uppercase;margin-bottom:8px;">Відеоплеєр завантажено за запитом</span>
          <strong style="font-size:18px;margin-bottom:10px;">Огляд серії Ferroli Titano Twin (${v.volLabel})</strong>
          <p style="font-size:13.5px;color:#E9EDE4;max-width:440px;">Демонстрація реальної глибини ${v.depthMm} у сантехнічній шафі, навішування на планку та доступу знизу для сервісу.</p>
        </div>
      `;
    });

    const b2bForm = document.getElementById("pdpB2bForm");
    const b2bSuccess = document.getElementById("pdpB2bSuccess");
    if (b2bForm && b2bSuccess) {
      b2bForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const v = prod.variants[currentIdx];
        trackEvent("generate_lead_b2b", { sku: v.sku, source: campaignSource });
        b2bForm.style.display = "none";
        b2bSuccess.style.display = "block";
        b2bSuccess.innerHTML = `
          <strong style="display:block;font-size:16px;color:var(--ink);margin-bottom:6px;">Заявку монтажника відправлено</strong>
          Партнерський запит по <strong>${v.fullName} (Артикул: ${v.sku})</strong> передано відповідальному менеджеру B2B.
        `;
      });
    }
  }

  // ==================== 5. SERVICE PAGE FORM ====================
  function initServicePage() {
    const sf = document.getElementById("servicePageForm");
    const ok = document.getElementById("serviceFormSuccess");
    if (sf && ok) {
      sf.addEventListener("submit", (e) => {
        e.preventDefault();
        sf.style.display = "none";
        ok.style.display = "block";
      });
    }
  }

  // ==================== 6. CART & DIALOG MODALS ====================
  function addItemToCart(item) {
    const found = cart.find((x) => x.sku === item.sku);
    if (found) found.qty += 1;
    else cart.push({ ...item, qty: 1 });
    saveCart();
    renderCart();
    openCart();
  }

  function renderCart() {
    const totalQty = cart.reduce((s, x) => s + x.qty, 0);
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = totalQty;
    });

    const box = document.getElementById("cartItemsContainer");
    const foot = document.getElementById("cartSummaryFooter");
    if (!box || !foot) return;

    if (!cart.length) {
      box.innerHTML = `<p style="padding:36px 0;text-align:center;color:var(--muted);font-size:14.5px;">Кошик порожній.</p>`;
      foot.innerHTML = "";
      return;
    }

    const sum = cart.reduce((s, x) => s + x.price * x.qty, 0);
    box.innerHTML = cart
      .map(
        (it) => `
      <div style="display:flex;gap:12px;align-items:center;padding-bottom:14px;margin-bottom:14px;border-bottom:1px solid #EAEDE6;">
        <img src="${it.img}" alt="${it.name}" width="56" height="56" style="width:56px;height:56px;object-fit:cover;border-radius:6px;">
        <div style="flex:1;min-width:0;">
          <div style="font-size:14px;font-weight:600;color:var(--ink);">${it.name}</div>
          <div style="font-size:11.5px;color:var(--muted);font-family:var(--font-mono);">Артикул: ${it.sku}</div>
          <div style="font-size:14px;font-weight:700;margin-top:4px;">${fmt(it.price)} × ${it.qty}</div>
        </div>
        <button type="button" data-del-sku="${it.sku}" style="font-size:22px;color:var(--muted);padding:4px 8px;">×</button>
      </div>`
      )
      .join("");

    foot.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px;">
        <span style="font-size:13.5px;color:var(--muted);">Разом з ПДВ:</span>
        <strong style="font-size:22px;color:var(--ink);">${fmt(sum)}</strong>
      </div>
      <button type="button" id="cartCheckoutBtn" class="btn-yellow" style="width:100%;">Оформити замовлення</button>
    `;

    box.querySelectorAll("[data-del-sku]").forEach((b) => {
      b.addEventListener("click", () => {
        const sku = b.getAttribute("data-del-sku");
        cart = cart.filter((x) => x.sku !== sku);
        saveCart();
        renderCart();
      });
    });

    document.getElementById("cartCheckoutBtn")?.addEventListener("click", () => {
      openModal(`
        <span class="kicker">Оформлення покупки</span>
        <h3 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:8px;">Замовлення на суму ${fmt(sum)}</h3>
        <p style="font-size:13.5px;color:var(--muted);margin-bottom:16px;">Оберіть зручний спосіб доставки й оплати (Карткою онлайн, Оплата частинами або рахунок із ПДВ).</p>
        <form data-lead-modal="purchase" style="display:flex;flex-direction:column;gap:10px;">
          <input type="text" required placeholder="Ім'я та прізвище отримувача *" class="search-field rect" style="height:46px;">
          <input type="tel" required placeholder="Телефон *" class="search-field rect" style="height:46px;">
          <select class="search-field rect" style="height:46px;">
            <option>Нова Пошта (відділення або кур'єр)</option>
            <option>Самовивіз зі складу: Львів / Київ / Дніпро</option>
          </select>
          <select class="search-field rect" style="height:46px;">
            <option>Карткою онлайн (Apple Pay / Google Pay)</option>
            <option>Оплата частинами (Monobank / ПриватБанк / Абанк)</option>
            <option>Безготівковий рахунок із ПДВ</option>
          </select>
          <button type="submit" class="btn-yellow" style="width:100%;margin-top:6px;">Підтвердити замовлення</button>
        </form>
      `);
    });
  }

  function openSeriesPreviewModal(seriesName) {
    const s = D.flagshipSeries.find((x) => x.name === seriesName) || D.flagshipSeries[1];
    openModal(`
      <span class="kicker">Прев'ю сторінки серії · ${s.brand}</span>
      <h3 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:8px;">${s.name}</h3>
      <p style="font-size:14.5px;color:var(--ink);margin-bottom:10px;">${s.distinction}</p>
      <p style="font-size:13.5px;color:var(--muted);margin-bottom:18px;">
        Доступні об'єми: <strong>${s.volumesText}</strong> · Роздрібна ціна з ПДВ: <strong>від ${fmt(s.priceFrom)}</strong>.<br>
        Окрема сторінка серії запускається за єдиним фірмовим шаблоном (як на живому прикладі Ferroli Titano Twin).
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <button type="button" class="btn-yellow" data-open-b2b-modal="Запит по серії ${s.name}">Запитати наявність / ОПТ</button>
        <a href="./ferroli-titano-twin.html" class="btn-dark">Приклад сторінки (Ferroli) →</a>
      </div>
    `);
  }

  function closeAll() {
    document.getElementById("backdrop")?.classList.remove("open");
    document.getElementById("cartDrawer")?.classList.remove("open");
    document.getElementById("mobNavDrawer")?.classList.remove("open");
    document.getElementById("dialogModal")?.classList.remove("open");
  }

  function openCart() {
    closeAll();
    document.getElementById("backdrop")?.classList.add("open");
    document.getElementById("cartDrawer")?.classList.add("open");
  }

  function openModal(html) {
    closeAll();
    const modal = document.getElementById("dialogModal");
    const body = document.getElementById("dialogModalBody");
    if (!modal || !body) return;
    body.innerHTML = html;
    document.getElementById("backdrop")?.classList.add("open");
    modal.classList.add("open");

    const form = body.querySelector("form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (form.getAttribute("data-lead-modal") === "purchase") {
          cart = [];
          saveCart();
          renderCart();
        }
        body.innerHTML = `
          <div style="padding:16px 0;text-align:center;">
            <span class="kicker" style="color:var(--ok);">Підтверджено</span>
            <h3 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:8px;">Дякуємо! Ваше звернення прийнято</h3>
            <p style="font-size:14px;color:var(--muted);margin-bottom:18px;">Спеціаліст ТМ «Богемія» зв'яжеться з вами найближчим часом.</p>
            <button type="button" class="btn-yellow" data-close-all="1">Закрити</button>
          </div>
        `;
      });
    }
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-cart]")) openCart();
    if (e.target.closest("[data-open-mob-nav]")) {
      closeAll();
      document.getElementById("backdrop")?.classList.add("open");
      document.getElementById("mobNavDrawer")?.classList.add("open");
    }
    if (e.target.closest("[data-close-all]") || e.target.id === "backdrop") closeAll();

    const catPrev = e.target.closest("[data-cat-preview]");
    if (catPrev) {
      e.preventDefault();
      const cid = catPrev.getAttribute("data-cat-preview");
      const cat = D.nativeCategories.find((x) => x.id === cid);
      if (cat) {
        openModal(`
          <span class="kicker">Прев'ю категорії · ${cat.brand}</span>
          <h3 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:8px;">${cat.name}</h3>
          <p style="font-size:14px;color:var(--muted);margin-bottom:16px;">Підкатегорії розділу: <strong>${(cat.pills || []).join(" · ")}</strong>.<br>Живий приклад нової товарної сторінки вже доступний для серії Ferroli Titano Twin:</p>
          <a href="./ferroli-titano-twin.html" class="btn-yellow" style="width:100%;">Відкрити Ferroli Titano Twin →</a>
        `);
      }
      return;
    }

    const b2bBtn = e.target.closest("[data-open-b2b-modal]");
    if (b2bBtn) {
      const ctx = b2bBtn.getAttribute("data-open-b2b-modal");
      openModal(`
        <span class="kicker">Партнерський відділ B2B</span>
        <h3 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:8px;">Умови для монтажників та оптовий прайс</h3>
        <p style="font-size:13.5px;color:var(--muted);margin-bottom:16px;">Залиште контакт для отримання партнерської знижки та монтажної документації ТМ «Богемія».</p>
        <form data-lead-modal="b2b" style="display:flex;flex-direction:column;gap:10px;">
          <input type="hidden" value="${ctx}">
          <input type="text" required placeholder="Ваше ім'я та місто *" class="search-field rect" style="height:46px;">
          <input type="tel" required placeholder="Телефон (Telegram / Viber) *" class="search-field rect" style="height:46px;">
          <button type="submit" class="btn-yellow" style="width:100%;margin-top:4px;">Отримати партнерський прайс</button>
        </form>
      `);
    }

    const svcBtn = e.target.closest("[data-service-modal]");
    if (svcBtn) {
      const mode = svcBtn.getAttribute("data-service-modal");
      if (mode === "delivery") {
        openModal(`
          <span class="kicker">Оплата та доставка</span>
          <h3 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:10px;">Умови відвантаження й оплати</h3>
          <p style="font-size:14px;color:var(--muted);margin-bottom:10px;"><strong>Склади відвантаження:</strong> Львів, Київ, Дніпро — швидка відправка Новою Поштою або безкоштовний самовивіз.</p>
          <p style="font-size:14px;color:var(--muted);"><strong>Оплата:</strong> карткою онлайн (Apple Pay / Google Pay), Оплата частинами (Monobank, ПриватБанк, Абанк), безготівковий рахунок із ПДВ.</p>
        `);
      } else {
        openModal(`
          <span class="kicker">Обмін та повернення</span>
          <h3 style="font-size:22px;font-weight:700;color:var(--ink);margin-bottom:10px;">Повернення протягом 14 днів</h3>
          <p style="font-size:14px;color:var(--muted);">Повернення або обмін товару належної якості здійснюється протягом <strong>14 календарних днів</strong> згідно із Законом України «Про захист прав споживачів».</p>
        `);
      }
    }

    const docBtn = e.target.closest("[data-doc-modal]");
    if (docBtn) {
      openModal(`
        <span class="kicker">Технічна документація</span>
        <h3 style="font-size:21px;font-weight:700;color:var(--ink);margin-bottom:10px;">Паспорт та монтажна схема Ferroli Titano Twin</h3>
        <p style="font-size:14px;color:var(--muted);margin-bottom:16px;">Офіційний PDF-паспорт серії українською мовою та шаблон розмітки кріплень.</p>
        <button type="button" class="btn-yellow" data-close-all="1">Зрозуміло</button>
      `);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAll();
  });

  renderHeaderDropdown();
  setupSearch();
  initHeroSlider();
  renderHomepage();
  initProductPage();
  initServicePage();
  renderCart();
})();
