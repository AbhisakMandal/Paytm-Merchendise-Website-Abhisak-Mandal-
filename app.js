/* ============================================================================
   PAYTM — INDIA IN MOTION (2026)
   Single Source of Truth Catalogue Data & Interactive Controls
   Strictly synchronized with FINAL_PRODUCTION/06_DOCUMENTATION/asset_mapping.md
   ============================================================================ */

const WEB_BASE = "assets/04_WEB_OPTIMIZED_ASSETS";
const MASTER_BASE = "assets/01_MASTER_DESIGNS";
const FULL_BASE = "assets/03_PRODUCT_ASSETS";

const PRODUCTS = [
  {
    id: "tshirt",
    page: "tshirt.html",
    series: "IIM / 26 — 01",
    name: "Regular T-Shirt",
    motif: "Horizon Wave",
    description:
      "Regular-fit crewneck T-shirt pairing a minimal left-chest official Paytm wordmark and 3-bar Pulse pip with a full-width, spine-aligned 9-bar Horizon Wave graphic on the back.",
    masterBoard: `${MASTER_BASE}/01_TSHIRT_COLLECTION.png`,
    specs: {
      Silhouette: "Regular-Fit Crewneck",
      Print: "Water-Based DTG / Screen Print",
      "Campaign Copy": "POWERING EVERYDAY POSSIBILITIES · INDIA IN MOTION.",
      "Ink Colours": "#002E6E · #00BAF2 · #FFFFFF",
    },
    colours: [
      {
        key: "White",
        name: "White",
        role: "Primary",
        hex: "#FFFFFF",
        logo: "IMG_3398.PNG",
        frontThumb: `${WEB_BASE}/TSHIRT/White/front_thumb.webp`,
        frontDetail: `${WEB_BASE}/TSHIRT/White/front_detail.webp`,
        frontFull: `${FULL_BASE}/TSHIRT/White/front.png`,
        backThumb: `${WEB_BASE}/TSHIRT/White/back_thumb.webp`,
        backDetail: `${WEB_BASE}/TSHIRT/White/back_detail.webp`,
        backFull: `${FULL_BASE}/TSHIRT/White/back.png`,
        available: true,
      },
      {
        key: "Black",
        name: "Black",
        role: "Approved Alt",
        hex: "#0F1419",
        logo: "IMG_3399.PNG",
        frontThumb: `${WEB_BASE}/TSHIRT/Black/front_thumb.webp`,
        frontDetail: `${WEB_BASE}/TSHIRT/Black/front_detail.webp`,
        frontFull: `${FULL_BASE}/TSHIRT/Black/front.png`,
        backThumb: `${WEB_BASE}/TSHIRT/Black/back_thumb.webp`,
        backDetail: `${WEB_BASE}/TSHIRT/Black/back_detail.webp`,
        backFull: `${FULL_BASE}/TSHIRT/Black/back.png`,
        available: true,
      },
      {
        key: "Light_Grey",
        name: "Light Grey",
        role: "Available",
        hex: "#A0A3A8",
        logo: "IMG_3398.PNG",
        frontThumb: `${WEB_BASE}/TSHIRT/Light_Grey/front_thumb.webp`,
        frontDetail: `${WEB_BASE}/TSHIRT/Light_Grey/front_detail.webp`,
        frontFull: `${FULL_BASE}/TSHIRT/Light_Grey/front.png`,
        backThumb: `${WEB_BASE}/TSHIRT/Light_Grey/back_thumb.webp`,
        backDetail: `${WEB_BASE}/TSHIRT/Light_Grey/back_detail.webp`,
        backFull: `${FULL_BASE}/TSHIRT/Light_Grey/back.png`,
        available: true,
      },
    ],
  },
  {
    id: "polo",
    page: "polo.html",
    series: "IIM / 26 — 02",
    name: "Polo T-Shirt",
    motif: "Tailored Meridian",
    description:
      "Corporate-casual short-sleeve polo featuring restrained left-chest official branding with a slim tailoring rule, a subtle sleeve cuff chevron, and a refined upper-yoke 5-bar back crest clear of placket and collar.",
    masterBoard: `${MASTER_BASE}/02_POLO_COLLECTION.png`,
    specs: {
      Silhouette: "Regular-Fit Short-Sleeve Polo",
      Print: "HD Heat-Transfer / Embroidery",
      Clearance: "100% clear of buttons, placket & collar",
      "Ink Colours": "#002E6E · #00BAF2 · #FFFFFF",
    },
    colours: [
      {
        key: "Charcoal_Grey",
        name: "Charcoal Grey",
        role: "Primary",
        hex: "#5C5C5E",
        logo: "IMG_3399.PNG",
        frontThumb: `${WEB_BASE}/POLO/Charcoal_Grey/front_thumb.webp`,
        frontDetail: `${WEB_BASE}/POLO/Charcoal_Grey/front_detail.webp`,
        frontFull: `${FULL_BASE}/POLO/Charcoal_Grey/front.png`,
        backThumb: `${WEB_BASE}/POLO/Charcoal_Grey/back_thumb.webp`,
        backDetail: `${WEB_BASE}/POLO/Charcoal_Grey/back_detail.webp`,
        backFull: `${FULL_BASE}/POLO/Charcoal_Grey/back.png`,
        available: true,
      },
      {
        key: "Black",
        name: "Black",
        role: "Approved Alt",
        hex: "#0F1419",
        logo: "IMG_3399.PNG",
        frontThumb: `${WEB_BASE}/POLO/Black/front_thumb.webp`,
        frontDetail: `${WEB_BASE}/POLO/Black/front_detail.webp`,
        frontFull: `${FULL_BASE}/POLO/Black/front.png`,
        backThumb: `${WEB_BASE}/POLO/Black/back_thumb.webp`,
        backDetail: `${WEB_BASE}/POLO/Black/back_detail.webp`,
        backFull: `${FULL_BASE}/POLO/Black/back.png`,
        available: true,
      },
      {
        key: "Off_White",
        name: "Off-White",
        role: "Available",
        hex: "#ABADAF",
        logo: "IMG_3398.PNG",
        note: "3/4-angled source template with overlapping sleeves. Uncut branded pair view is also available below.",
        frontThumb: `${WEB_BASE}/POLO/Off_White/front_thumb.webp`,
        frontDetail: `${WEB_BASE}/POLO/Off_White/front_detail.webp`,
        frontFull: `${FULL_BASE}/POLO/Off_White/front.png`,
        backThumb: `${WEB_BASE}/POLO/Off_White/back_thumb.webp`,
        backDetail: `${WEB_BASE}/POLO/Off_White/back_detail.webp`,
        backFull: `${FULL_BASE}/POLO/Off_White/back.png`,
        pairDetail: `${WEB_BASE}/POLO/Off_White/pair_detail.webp`,
        available: true,
      },
    ],
  },
  {
    id: "hoodie",
    page: "hoodie.html",
    series: "IIM / 26 — 03",
    name: "Pullover Hoodie",
    motif: "Kinetic Grid",
    description:
      "Regular-fit pullover hoodie (no full-zip) with compact left-chest branding clear of drawstrings and pocket, a vertical kinetic sleeve strip, and a framed mid-back poster positioned cleanly below the hood drop.",
    masterBoard: `${MASTER_BASE}/03_HOODIE_COLLECTION.png`,
    specs: {
      Silhouette: "Regular-Fit Pullover Hoodie",
      Print: "Opaque Screen / Soft-Hand DTG",
      Clearance: "Hood drop, drawstrings & kangaroo pocket clear",
      "Ink Colours": "#002E6E · #00BAF2 · #FFFFFF",
    },
    colours: [
      {
        key: "Black",
        name: "Black",
        role: "Primary",
        hex: "#0F1419",
        logo: "IMG_3399.PNG",
        frontThumb: `${WEB_BASE}/HOODIE/Black/front_thumb.webp`,
        frontDetail: `${WEB_BASE}/HOODIE/Black/front_detail.webp`,
        frontFull: `${FULL_BASE}/HOODIE/Black/front.png`,
        backThumb: `${WEB_BASE}/HOODIE/Black/back_thumb.webp`,
        backDetail: `${WEB_BASE}/HOODIE/Black/back_detail.webp`,
        backFull: `${FULL_BASE}/HOODIE/Black/back.png`,
        available: true,
      },
      {
        key: "Light_Grey",
        name: "Light Grey",
        role: "Approved Alt",
        hex: "#B2B2B2",
        logo: "IMG_3398.PNG",
        frontThumb: `${WEB_BASE}/HOODIE/Light_Grey/front_thumb.webp`,
        frontDetail: `${WEB_BASE}/HOODIE/Light_Grey/front_detail.webp`,
        frontFull: `${FULL_BASE}/HOODIE/Light_Grey/front.png`,
        backThumb: `${WEB_BASE}/HOODIE/Light_Grey/back_thumb.webp`,
        backDetail: `${WEB_BASE}/HOODIE/Light_Grey/back_detail.webp`,
        backFull: `${FULL_BASE}/HOODIE/Light_Grey/back.png`,
        available: true,
      },
      {
        key: "Off_White",
        name: "Off-White",
        role: "Available",
        hex: "#CECECE",
        logo: "IMG_3398.PNG",
        opaqueBg: true,
        note: "Rendered on the original spotless studio-gradient pullover hoodie photograph.",
        frontThumb: `${WEB_BASE}/HOODIE/Off_White/front_thumb.webp`,
        frontDetail: `${WEB_BASE}/HOODIE/Off_White/front_detail.webp`,
        frontFull: `${FULL_BASE}/HOODIE/Off_White/front.png`,
        backThumb: `${WEB_BASE}/HOODIE/Off_White/back_thumb.webp`,
        backDetail: `${WEB_BASE}/HOODIE/Off_White/back_detail.webp`,
        backFull: `${FULL_BASE}/HOODIE/Off_White/back.png`,
        available: true,
      },
    ],
  },
  {
    id: "sweatshirt",
    page: "sweatshirt.html",
    series: "IIM / 26 — 04",
    name: "Crew-Neck Sweatshirt",
    motif: "Modular Pulse",
    description:
      "Minimalist regular-fit fleece crewneck featuring a centered editorial chest band with a 7-node digital pulse (clearing the V-insert stitch on Black) and a circular Radial Meridian 24/7 emblem on the back.",
    masterBoard: `${MASTER_BASE}/04_SWEATSHIRT_COLLECTION.png`,
    specs: {
      Silhouette: "Regular-Fit Crew-Neck Sweatshirt",
      Print: "Soft-Hand Screen Print",
      Clearance: "V-insert & raglan seams respected",
      "Ink Colours": "#002E6E · #00BAF2 · #FFFFFF",
    },
    colours: [
      {
        key: "White",
        name: "White",
        role: "Primary",
        hex: "#E1E6E5",
        logo: "IMG_3398.PNG",
        frontThumb: `${WEB_BASE}/SWEATSHIRT/White/front_thumb.webp`,
        frontDetail: `${WEB_BASE}/SWEATSHIRT/White/front_detail.webp`,
        frontFull: `${FULL_BASE}/SWEATSHIRT/White/front.png`,
        backThumb: `${WEB_BASE}/SWEATSHIRT/White/back_thumb.webp`,
        backDetail: `${WEB_BASE}/SWEATSHIRT/White/back_detail.webp`,
        backFull: `${FULL_BASE}/SWEATSHIRT/White/back.png`,
        available: true,
      },
      {
        key: "Black",
        name: "Black",
        role: "Approved Alt",
        hex: "#0F1419",
        logo: "IMG_3399.PNG",
        frontThumb: `${WEB_BASE}/SWEATSHIRT/Black/front_thumb.webp`,
        frontDetail: `${WEB_BASE}/SWEATSHIRT/Black/front_detail.webp`,
        frontFull: `${FULL_BASE}/SWEATSHIRT/Black/front.png`,
        backThumb: `${WEB_BASE}/SWEATSHIRT/Black/back_thumb.webp`,
        backDetail: `${WEB_BASE}/SWEATSHIRT/Black/back_detail.webp`,
        backFull: `${FULL_BASE}/SWEATSHIRT/Black/back.png`,
        available: true,
      },
      {
        key: "Soft_Off_White",
        name: "Soft Off-White",
        role: "Available",
        hex: "#D3D3D4",
        logo: "IMG_3398.PNG",
        frontThumb: `${WEB_BASE}/SWEATSHIRT/Soft_Off_White/front_thumb.webp`,
        frontDetail: `${WEB_BASE}/SWEATSHIRT/Soft_Off_White/front_detail.webp`,
        frontFull: `${FULL_BASE}/SWEATSHIRT/Soft_Off_White/front.png`,
        backThumb: `${WEB_BASE}/SWEATSHIRT/Soft_Off_White/back_thumb.webp`,
        backDetail: `${WEB_BASE}/SWEATSHIRT/Soft_Off_White/back_detail.webp`,
        backFull: `${FULL_BASE}/SWEATSHIRT/Soft_Off_White/back.png`,
        available: true,
      },
    ],
  },
  {
    id: "water-bottle",
    page: "water-bottle.html",
    series: "IIM / 26 — 05",
    name: "Water Bottle",
    motif: "Vertical Flow",
    description:
      "Clear cylindrical reusable water bottle with brushed stainless screw lid and black carry strap. Features an upright official Paytm wordmark, five ascending 26° Pulse fins, and rotated vertical campaign typography wrapped across a 148° front arc.",
    masterBoard: `${MASTER_BASE}/05_WATER_BOTTLE_COLLECTION.png`,
    coolBg: true,
    specs: {
      Hardware: "Clear Body · Steel Lid · Black Strap",
      Print: "Rotary UV / Ceramic Screen Print",
      "Wrap Coverage": "148° Front Cylindrical Arc",
      "Ink Colours": "#002E6E · #00BAF2",
    },
    colours: [
      {
        key: "Clear_Steel",
        name: "Clear / Brushed Steel",
        role: "Primary",
        hex: "#DCEAF0",
        logo: "IMG_3398.PNG",
        note: "Only a single front cylindrical source photograph exists in the approved archive; no additional bottle colours or rear views were invented.",
        frontThumb: `${WEB_BASE}/WATER_BOTTLE/Clear_Steel/front_thumb.webp`,
        frontDetail: `${WEB_BASE}/WATER_BOTTLE/Clear_Steel/front_detail.webp`,
        frontFull: `${FULL_BASE}/WATER_BOTTLE/Clear_Steel/front.png`,
        backThumb: null,
        backDetail: null,
        backFull: null,
        available: true,
      },
    ],
  },
];

function initMobileNav() {
  const btn = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");
  if (btn && nav) {
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "siteNav");
    btn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
  }
}

function renderCollectionGrid() {
  const grid = document.getElementById("collectionGrid");
  if (!grid) return;

  PRODUCTS.forEach((product) => {
    let selectedIdx = 0;
    let activeView = "front";

    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="card-accent"></div>
      <div class="card-media ${product.coolBg ? "cool" : ""}" data-media>
        <span class="series-badge">${product.series}</span>
        ${
          product.colours[0].backThumb
            ? `<div class="view-pills" role="group" aria-label="View toggle">
                 <button type="button" class="view-pill active" data-view="front">F</button>
                 <button type="button" class="view-pill" data-view="back">B</button>
               </div>`
            : ""
        }
        <img src="${product.colours[0].frontThumb}" alt="${product.name} — ${product.colours[0].name} front view" loading="lazy" />
      </div>
      <div class="card-body">
        <div class="card-motif">${product.motif}</div>
        <h3 class="card-title"><a href="${product.page}">${product.name}</a></h3>
        <div class="card-colour-line">
          <span data-colour-name><strong>${product.colours[0].name}</strong></span>
          <span class="role-chip ${product.colours[0].role === "Primary" ? "primary" : ""}" data-role>${product.colours[0].role}</span>
        </div>
        <div class="swatch-row" role="group" aria-label="Select ${product.name} colourway">
          ${product.colours
            .map(
              (c, i) => `
              <button type="button" class="swatch-btn ${i === 0 ? "active" : ""}" data-idx="${i}" title="${c.name}" aria-label="${c.name}" aria-pressed="${i === 0}">
                <span class="swatch-dot" style="background:${c.hex}"></span>
              </button>`
            )
            .join("")}
        </div>
        <div class="card-footer">
          <span class="section-note">${product.colours.length} ${product.colours.length === 1 ? "colourway" : "colourways"}</span>
          <a class="card-link" href="${product.page}" data-detail-link>View Details →</a>
        </div>
      </div>
    `;

    const mediaEl = card.querySelector("[data-media]");
    const imgEl = card.querySelector("img");
    const nameEl = card.querySelector("[data-colour-name]");
    const roleEl = card.querySelector("[data-role]");
    const linkEl = card.querySelector("[data-detail-link]");
    const titleLinkEl = card.querySelector(".card-title a");
    const swatchBtns = card.querySelectorAll(".swatch-btn");
    const viewBtns = card.querySelectorAll(".view-pill");

    function refreshCard() {
      const c = product.colours[selectedIdx];
      const useBack = activeView === "back" && c.backThumb;
      imgEl.src = useBack ? c.backThumb : c.frontThumb;
      imgEl.alt = `${product.name} — ${c.name} ${useBack ? "back" : "front"} view`;
      mediaEl.classList.toggle("opaque-bg", Boolean(c.opaqueBg));
      nameEl.innerHTML = `<strong>${c.name}</strong>`;
      roleEl.textContent = c.role;
      roleEl.classList.toggle("primary", c.role === "Primary");
      const detailUrl = `${product.page}?colour=${encodeURIComponent(c.key)}`;
      linkEl.href = detailUrl;
      if (titleLinkEl) titleLinkEl.href = detailUrl;
      swatchBtns.forEach((b, i) => {
        const active = i === selectedIdx;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      viewBtns.forEach((b) => {
        b.classList.toggle("active", b.dataset.view === (useBack ? "back" : "front"));
      });
    }

    swatchBtns.forEach((b) =>
      b.addEventListener("click", () => {
        selectedIdx = Number(b.dataset.idx);
        refreshCard();
      })
    );
    viewBtns.forEach((b) =>
      b.addEventListener("click", () => {
        activeView = b.dataset.view;
        refreshCard();
      })
    );

    grid.appendChild(card);
  });

  // Synchronized master availability matrix on main page
  const tbody = document.getElementById("matrixBody");
  if (tbody) {
    PRODUCTS.forEach((p) => {
      p.colours.forEach((c) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><a href="${p.page}?colour=${encodeURIComponent(c.key)}" style="color:var(--navy);font-weight:600">${p.name}</a></td>
          <td><span style="display:inline-flex;align-items:center;gap:8px"><span style="width:13px;height:13px;border-radius:50%;background:${c.hex};border:1px solid rgba(15,20,25,.25);display:inline-block"></span>${c.name}</span></td>
          <td>${c.role}</td>
          <td>Front${c.backDetail ? " + Back" : " Only"}${c.pairDetail ? " + 3/4 Pair" : ""}</td>
          <td><span class="role-chip primary">Available</span></td>
        `;
        tbody.appendChild(tr);
      });
    });
  }
}

function renderProductDetailPage() {
  const root = document.getElementById("productDetail");
  if (!root) return;
  const pid = root.dataset.productId;
  const idx = PRODUCTS.findIndex((p) => p.id === pid);
  if (idx === -1) return;
  const product = PRODUCTS[idx];
  const prevProduct = PRODUCTS[(idx - 1 + PRODUCTS.length) % PRODUCTS.length];
  const nextProduct = PRODUCTS[(idx + 1) % PRODUCTS.length];

  const params = new URLSearchParams(window.location.search);
  const reqKey = params.get("colour");
  let selectedIdx = Math.max(
    0,
    product.colours.findIndex((c) => c.key === reqKey)
  );
  let activeView = "front";

  root.innerHTML = `
    <div class="breadcrumb">
      <a href="index.html">Collection</a> &nbsp;/&nbsp; <span>${product.name}</span>
    </div>
    <div class="pdp-grid">
      <div>
        <div class="gallery-stage ${product.coolBg ? "cool" : ""}" id="pdpStage">
          <img id="pdpMainImg" src="" alt="" />
        </div>
        <div class="gallery-thumbs" id="pdpThumbs"></div>
      </div>

      <aside class="pdp-panel">
        <p class="eyebrow">${product.series}</p>
        <h1>${product.name}</h1>
        <p class="pdp-motif">${product.motif}</p>
        <p class="pdp-desc">${product.description}</p>

        <div class="control-group">
          <div class="control-label">
            <span>Selected Colourway</span>
            <span id="pdpColourName" style="color:var(--cyan)"></span>
          </div>
          <div class="pdp-swatches" id="pdpSwatches">
            ${product.colours
              .map(
                (c, i) => `
              <button type="button" class="pdp-swatch-pill" data-idx="${i}">
                <span class="dot" style="background:${c.hex}"></span>
                <span>${c.name}</span>
              </button>`
              )
              .join("")}
          </div>
          <div class="availability-note" id="pdpNote" hidden></div>
        </div>

        <div class="control-group">
          <div class="control-label">
            <span>Product View</span>
            <span id="pdpRoleTag"></span>
          </div>
          <div class="view-tabs" id="pdpViewTabs"></div>
        </div>

        <div class="control-group">
          <div class="control-label"><span>Approved Production Specification</span></div>
          <ul class="spec-list">
            ${Object.entries(product.specs)
              .map(([k, v]) => `<li><span class="spec-key">${k}</span><span class="spec-val">${v}</span></li>`)
              .join("")}
            <li><span class="spec-key">Official Logo</span><span class="spec-val" id="pdpLogoAsset"></span></li>
          </ul>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;padding-top:12px">
          <a class="btn btn-primary" id="pdpFullLink" href="#" target="_blank" rel="noopener">Open High-Res PNG</a>
          <a class="btn btn-outline" href="${product.masterBoard}" target="_blank" rel="noopener">View Master Board</a>
        </div>
      </aside>
    </div>

    <div class="pdp-nav">
      <a class="btn btn-outline" href="${prevProduct.page}">← ${prevProduct.name}</a>
      <a class="btn btn-outline" href="index.html">All 5 Categories</a>
      <a class="btn btn-primary" href="${nextProduct.page}">${nextProduct.name} →</a>
    </div>
  `;

  const stage = document.getElementById("pdpStage");
  const mainImg = document.getElementById("pdpMainImg");
  const thumbs = document.getElementById("pdpThumbs");
  const colourName = document.getElementById("pdpColourName");
  const roleTag = document.getElementById("pdpRoleTag");
  const logoAsset = document.getElementById("pdpLogoAsset");
  const noteEl = document.getElementById("pdpNote");
  const viewTabs = document.getElementById("pdpViewTabs");
  const fullLink = document.getElementById("pdpFullLink");
  const swatchPills = root.querySelectorAll(".pdp-swatch-pill");

  function renderView() {
    const c = product.colours[selectedIdx];
    const views = [{ id: "front", label: "Front View", thumb: c.frontThumb, detail: c.frontDetail, full: c.frontFull }];
    if (c.backDetail) {
      views.push({ id: "back", label: "Back View", thumb: c.backThumb, detail: c.backDetail, full: c.backFull });
    }
    if (c.pairDetail) {
      views.push({ id: "pair", label: "3/4 Source Pair", thumb: c.pairDetail, detail: c.pairDetail, full: `${FULL_BASE}/POLO/Off_White/pair.png` });
    }
    if (!views.some((v) => v.id === activeView)) {
      activeView = "front";
    }
    const activeObj = views.find((v) => v.id === activeView);

    mainImg.src = activeObj.detail;
    mainImg.alt = `${product.name} — ${c.name} (${activeObj.label})`;
    stage.classList.toggle("opaque-bg", Boolean(c.opaqueBg));
    colourName.textContent = c.name;
    roleTag.textContent = `${c.role} · Available`;
    logoAsset.textContent = `${c.logo} (Unaltered)`;
    fullLink.href = activeObj.full;

    if (c.note) {
      noteEl.hidden = false;
      noteEl.textContent = c.note;
    } else if (!c.backDetail) {
      noteEl.hidden = false;
      noteEl.textContent = "Front cylindrical view available. Back view is not included in the source mockup archive.";
    } else {
      noteEl.hidden = true;
    }

    swatchPills.forEach((p, i) => {
      p.classList.toggle("active", i === selectedIdx);
      p.setAttribute("aria-pressed", String(i === selectedIdx));
    });

    viewTabs.innerHTML = views
      .map((v) => `<button type="button" class="view-tab ${v.id === activeView ? "active" : ""}" data-view="${v.id}">${v.label}</button>`)
      .join("");
    viewTabs.querySelectorAll(".view-tab").forEach((b) =>
      b.addEventListener("click", () => {
        activeView = b.dataset.view;
        renderView();
      })
    );

    thumbs.innerHTML = views
      .map(
        (v) => `
      <button type="button" class="thumb-btn ${v.id === activeView ? "active" : ""}" data-view="${v.id}">
        <img src="${v.thumb}" alt="${v.label}" />
        <span>${v.label}</span>
      </button>`
      )
      .join("");
    thumbs.querySelectorAll(".thumb-btn").forEach((b) =>
      b.addEventListener("click", () => {
        activeView = b.dataset.view;
        renderView();
      })
    );
  }

  swatchPills.forEach((p) =>
    p.addEventListener("click", () => {
      selectedIdx = Number(p.dataset.idx);
      const c = product.colours[selectedIdx];
      history.replaceState(null, "", `?colour=${encodeURIComponent(c.key)}`);
      renderView();
    })
  );

  renderView();
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  renderCollectionGrid();
  renderProductDetailPage();
});
