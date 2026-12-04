const TESTS_DATA = [
  {
    name: "Complete Blood Count (CBC)",
    category: "hematology",
    categoryLabel: "Hematology",
    description: "Evaluates red blood cells, white blood cells, hemoglobin, and platelets.",
    sample: "Blood (EDTA)",
    tat: "Same Day"
  },
  {
    name: "Thyroid Profile (T3, T4, TSH)",
    category: "biochemistry",
    categoryLabel: "Biochemistry",
    description: "Measures thyroid gland function to screen for hypothyroidism or hyperthyroidism.",
    sample: "Serum",
    tat: "Same Day"
  },
  {
    name: "HbA1c & Blood Glucose (Fasting / PP)",
    category: "biochemistry",
    categoryLabel: "Biochemistry",
    description: "3-month average blood sugar control along with fasting and post-meal glucose.",
    sample: "Blood",
    tat: "Same Day"
  },
  {
    name: "Lipid Profile",
    category: "biochemistry",
    categoryLabel: "Biochemistry",
    description: "Total Cholesterol, Triglycerides, HDL, LDL, and VLDL for cardiac risk assessment.",
    sample: "Serum (Fasting)",
    tat: "Same Day"
  },
  {
    name: "Liver Function Test (LFT)",
    category: "biochemistry",
    categoryLabel: "Biochemistry",
    description: "Bilirubin, SGOT, SGPT, Alkaline Phosphatase, and Serum Proteins.",
    sample: "Serum",
    tat: "Same Day"
  },
  {
    name: "Kidney Function Test (KFT / RFT)",
    category: "biochemistry",
    categoryLabel: "Biochemistry",
    description: "Urea, Creatinine, Uric Acid, and Electrolytes to assess renal health.",
    sample: "Serum",
    tat: "Same Day"
  },
  {
    name: "Urine / Blood Culture & Sensitivity",
    category: "microbiology",
    categoryLabel: "Microbiology",
    description: "Identifies bacterial infections and determines the most effective antibiotic.",
    sample: "Urine / Blood",
    tat: "48–72 Hours"
  },
  {
    name: "Complete Fever Panel",
    category: "microbiology",
    categoryLabel: "Microbiology",
    description: "Screening for Dengue (NS1/IgG/IgM), Malaria, Typhoid (Widal), and CBC.",
    sample: "Blood",
    tat: "Same Day"
  },
  {
    name: "Semen Analysis & Sperm Preparation",
    category: "art",
    categoryLabel: "ART & Fertility",
    description: "Detailed motility, morphology, count analysis, and ART sperm washing protocols.",
    sample: "Semen",
    tat: "Same Day"
  },
  {
    name: "Fertility Hormone Panel (AMH, FSH, LH, Prolactin)",
    category: "art",
    categoryLabel: "ART & Fertility",
    description: "Comprehensive reproductive hormone evaluation supporting ART & fertility care.",
    sample: "Serum",
    tat: "Same Day / 24h"
  },
  {
    name: "Cryopreservation & Freezing Protocol Support",
    category: "art",
    categoryLabel: "ART & Fertility",
    description: "Specialized freezing protocol support overseen by trained ART personnel.",
    sample: "Consultation",
    tat: "By Appointment"
  },
  {
    name: "Trust Master Full Body Health Checkup",
    category: "packages",
    categoryLabel: "Health Package",
    description: "Includes CBC, Blood Sugar, HbA1c, Lipid Profile, LFT, KFT, Thyroid (TSH), and Urine Routine.",
    sample: "Blood & Urine",
    tat: "Same Day"
  },
  {
    name: "Diabetic & Cardiac Care Package",
    category: "packages",
    categoryLabel: "Health Package",
    description: "Fasting Sugar, HbA1c, Lipid Profile, KFT, Microalbumin, and Electrolytes.",
    sample: "Blood & Urine",
    tat: "Same Day"
  },
  {
    name: "Vitamin D (25-OH) & Vitamin B12",
    category: "biochemistry",
    categoryLabel: "Biochemistry",
    description: "Screens for bone health, fatigue, and nerve-related vitamin deficiencies.",
    sample: "Serum",
    tat: "24 Hours"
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
    modalTestInput.value = testName || "Diagnostic Test / Consultation";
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
