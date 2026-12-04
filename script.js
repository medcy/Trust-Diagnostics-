const TESTS_DATA = [
  // Laboratory Departments (8)
  {
    name: "Clinical Pathology",
    category: "departments",
    categoryLabel: "Laboratory Department",
    description: "Complete Urine Examination (CUE), Stool Routine & Occult Blood, Semen Analysis, and body fluid microscopy.",
    sample: "Urine / Stool / Fluid",
    tat: "Same Day"
  },
  {
    name: "Biochemistry",
    category: "departments",
    categoryLabel: "Laboratory Department",
    description: "LFT, KFT, Lipid Profile, Blood Sugar, Electrolytes, Calcium, Uric Acid, and metabolic enzyme assays.",
    sample: "Serum / Plasma",
    tat: "Same Day"
  },
  {
    name: "Haematology",
    category: "departments",
    categoryLabel: "Laboratory Department",
    description: "Complete Blood Count (CBC), Hemoglobin, ESR, Blood Grouping & Rh Typing, and Peripheral Smear.",
    sample: "Blood (EDTA)",
    tat: "Same Day"
  },
  {
    name: "Microbiology",
    category: "departments",
    categoryLabel: "Laboratory Department",
    description: "Urine, Blood, Sputum, and Swab Culture & Antibiotic Sensitivity testing.",
    sample: "Culture / Swab",
    tat: "48–72 Hours"
  },
  {
    name: "Serology & Immunology",
    category: "departments",
    categoryLabel: "Laboratory Department",
    description: "CRP, ASO, RA Factor, Viral Markers (HIV, HBsAg, HCV), Widal, and autoimmune screening.",
    sample: "Serum",
    tat: "Same Day"
  },
  {
    name: "Histopathology",
    category: "departments",
    categoryLabel: "Laboratory Department",
    description: "Biopsy tissue processing, FNAC, Pap Smear, and cellular pathology reporting.",
    sample: "Tissue / Smear",
    tat: "3–5 Days"
  },
  {
    name: "Molecular Diagnostics",
    category: "departments",
    categoryLabel: "Laboratory Department",
    description: "PCR-based infectious disease and viral load testing with high analytical sensitivity.",
    sample: "Blood / Swab",
    tat: "24–48 Hours"
  },
  {
    name: "Hormone & Thyroid Tests",
    category: "departments",
    categoryLabel: "Laboratory Department",
    description: "T3, T4, TSH, Free T3/T4, Prolactin, Cortisol, and endocrine hormone assays.",
    sample: "Serum",
    tat: "Same Day"
  },

  // Specialised Test Panels (9)
  {
    name: "Fever Panel Tests",
    category: "panels",
    categoryLabel: "Specialised Test Panel",
    description: "Comprehensive screening for Dengue (NS1/IgG/IgM), Malaria, Typhoid, and CBC.",
    sample: "Blood",
    tat: "Same Day"
  },
  {
    name: "Diabetes Tests",
    category: "panels",
    categoryLabel: "Specialised Test Panel",
    description: "Fasting & Post-Prandial Blood Sugar, HbA1c (3-month average), and Urine Microalbumin.",
    sample: "Blood & Urine",
    tat: "Same Day"
  },
  {
    name: "Vitamin & Mineral Tests",
    category: "panels",
    categoryLabel: "Specialised Test Panel",
    description: "Vitamin D (25-OH), Vitamin B12, Serum Iron, Ferritin, Calcium, and Phosphorus.",
    sample: "Serum",
    tat: "Same Day / 24h"
  },
  {
    name: "Heart & Cardiac Tests",
    category: "panels",
    categoryLabel: "Specialised Test Panel",
    description: "Lipid Profile, hs-CRP, Troponin-I, CPK-MB, and Homocysteine cardiac risk markers.",
    sample: "Serum",
    tat: "Same Day"
  },
  {
    name: "Cancer Screening & Tumour Markers",
    category: "panels",
    categoryLabel: "Specialised Test Panel",
    description: "PSA, CA-125, CEA, AFP, and CA 19-9 tumour marker screening.",
    sample: "Serum",
    tat: "24–48 Hours"
  },
  {
    name: "Allergy Tests",
    category: "panels",
    categoryLabel: "Specialised Test Panel",
    description: "Total IgE and specific food, dust, pollen, and respiratory allergy panels.",
    sample: "Serum",
    tat: "24–48 Hours"
  },
  {
    name: "Coagulation & Clotting Tests",
    category: "panels",
    categoryLabel: "Specialised Test Panel",
    description: "PT / INR, APTT, Bleeding Time, Clotting Time, and D-Dimer.",
    sample: "Citrated Plasma",
    tat: "Same Day"
  },
  {
    name: "Pregnancy & Antenatal Tests",
    category: "panels",
    categoryLabel: "Specialised Test Panel",
    description: "Beta-hCG, Antenatal Profile (ANC), Blood Group, Double/Triple Marker, and OGTT.",
    sample: "Blood & Urine",
    tat: "Same Day / 24h"
  },
  {
    name: "Fertility Tests",
    category: "panels",
    categoryLabel: "Specialised Test Panel",
    description: "AMH, FSH, LH, Prolactin, Testosterone, Estradiol, and Semen Analysis.",
    sample: "Serum / Semen",
    tat: "Same Day / 24h"
  },

  // Home Services (1)
  {
    name: "Home Sample Collection",
    category: "home",
    categoryLabel: "Home Service",
    description: "Hygienic doorstep blood and urine sample pickup across Srirampuram & Bhimavaram.",
    sample: "Doorstep Visit",
    tat: "As Scheduled"
  }
];

const APP_CONFIG = window.APP_CONFIG || {};
const WHATSAPP_NUMBER = APP_CONFIG.WHATSAPP_NUMBER || "919866958413";
const SHEET_WEBHOOK_URL = APP_CONFIG.SHEET_WEBHOOK_URL || "";

document.addEventListener("DOMContentLoaded", () => {
  const testsGrid = document.getElementById("tests-grid");
  const noResults = document.getElementById("no-results");
  const searchInput = document.getElementById("test-search");
  const filterTabs = document.querySelectorAll(".filter-tab");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");
  const modal = document.getElementById("booking-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalTestInput = document.getElementById("modal-test");
  const modalBookingForm = document.getElementById("modal-booking-form");
  const inlineBookingForm = document.getElementById("inline-booking-form");
  const toastEl = document.getElementById("toast");
  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  let activeCategory = "all";
  let searchQuery = "";
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 4500);
  }

  function openBookingModal(testName) {
    if (!modal || !modalTestInput) return;
    const hasOption = Array.from(modalTestInput.options).some((opt) => opt.value === testName);
    modalTestInput.value = hasOption ? testName : "Other / Custom Test";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const nameField = document.getElementById("modal-name");
    if (nameField) nameField.focus();
  }

  function closeBookingModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function renderTests() {
    if (!testsGrid || !noResults) return;
    const query = searchQuery.trim().toLowerCase();

    const filtered = TESTS_DATA.filter((item) => {
      const matchesCat = activeCategory === "all" || item.category === activeCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query);
      return matchesCat && matchesSearch;
    });

    testsGrid.innerHTML = "";

    if (filtered.length === 0) {
      noResults.hidden = false;
      return;
    }

    noResults.hidden = true;

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "test-card";

      const badge = document.createElement("span");
      badge.className = "test-cat-badge";
      badge.textContent = item.categoryLabel;

      const title = document.createElement("h3");
      title.textContent = item.name;

      const desc = document.createElement("p");
      desc.className = "test-desc";
      desc.textContent = item.description;

      const topDiv = document.createElement("div");
      topDiv.append(badge, title, desc);

      const meta = document.createElement("div");
      meta.className = "test-meta";
      meta.innerHTML = `<span><strong>Sample:</strong> ${item.sample}</span><span><strong>Report:</strong> ${item.tat}</span>`;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-outline btn-sm btn-full";
      btn.textContent = "Book This Test";
      btn.addEventListener("click", () => openBookingModal(item.name));

      const bottomDiv = document.createElement("div");
      bottomDiv.append(meta, btn);

      card.append(topDiv, bottomDiv);
      testsGrid.appendChild(card);
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      activeCategory = tab.dataset.category || "all";
      renderTests();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderTests();
    });
  }

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isExpanded = mobileMenuBtn.getAttribute("aria-expanded") === "true";
      mobileMenuBtn.setAttribute("aria-expanded", String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll(".open-booking-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (mobileNav && !mobileNav.hidden) {
        mobileNav.hidden = true;
        mobileMenuBtn?.setAttribute("aria-expanded", "false");
      }
      openBookingModal(btn.dataset.test);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeBookingModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeBookingModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeBookingModal();
    }
  });

  function sendWhatsAppBooking({ name, phone, test, slot, visitType, address }) {
    const lines = [
      "Hello Trust Diagnostics,",
      `Patient Name: ${name}`,
      `Phone: ${phone}`,
      `Test / Package: ${test || "General Inquiry"}`,
      visitType ? `Visit Type: ${visitType}` : null,
      slot ? `Preferred Slot: ${slot}` : null,
      address ? `Address / Notes: ${address}` : null
    ].filter(Boolean);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function saveToSheet(payload) {
    if (!SHEET_WEBHOOK_URL) {
      return false;
    }

    await fetch(SHEET_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(payload)
    });

    return true;
  }

  async function handleBookingSubmit(form, payload, isModal = false) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : "";

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Saving Appointment...";
    }

    try {
      const savedToSheet = await saveToSheet(payload);
      if (savedToSheet) {
        showToast("Appointment booked! Saved to Trust Diagnostics schedule.");
      } else {
        sendWhatsAppBooking(payload);
        showToast("Sheet URL not set in config.js — opened WhatsApp instead.");
      }
      form.reset();
      if (isModal) closeBookingModal();
    } catch (err) {
      sendWhatsAppBooking(payload);
      showToast("Could not reach Sheet — opened WhatsApp as backup.");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  }

  if (modalBookingForm) {
    modalBookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(modalBookingForm);
      handleBookingSubmit(
        modalBookingForm,
        {
          source: "Appointment Modal",
          name: formData.get("name"),
          phone: formData.get("phone"),
          test: formData.get("test"),
          visitType: formData.get("visitType"),
          address: formData.get("address")
        },
        true
      );
    });
  }

  if (inlineBookingForm) {
    inlineBookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(inlineBookingForm);
      handleBookingSubmit(inlineBookingForm, {
        source: "Home Collection Form",
        name: formData.get("name"),
        phone: formData.get("phone"),
        test: formData.get("test"),
        slot: formData.get("slot"),
        address: formData.get("address")
      });
    });
  }

  renderTests();
});
