class ModularComponentLoader {
  static async loadComponent(elementId, componentPath) {
    try {
      const response = await fetch(componentPath);
      const html = await response.text();
      const targetElement = document.getElementById(elementId);
      if (targetElement) {
        targetElement.innerHTML = html;
      } else {
        console.error(`Element with ID '${elementId}' not found`);
      }
    } catch (error) {
      console.error(`Error loading component from ${componentPath}:`, error);
    }
  }

  static async init() {
    // Load navbar and footer from separate HTML files
    await this.loadComponent("navbar-placeholder", "components/navbar.html");
    await this.loadComponent("footer-placeholder", "components/footer.html");

    // Initialize functionality after loading
    this.initializeNavbar();
    this.initializeContactForm();
    this.initializeFooter();
  }

  static initializeNavbar() {
    // Vehicles data for dropdown
    const vehicles = [
      {
        name: "Mazda CX-3",
        subtitle: "Compact Crossover",
        category: "suv",
        img: "assets/Images/VehiclesWebImages/cx-3%20Original.png",
        link: "cx3-detail.html",
        build: "build.html?model=cx-3",
      },
      {
        name: "Mazda CX-5",
        subtitle: "Dynamic Crossover",
        category: "suv",
        img: "assets/Images/VehiclesWebImages/cx-5%20Original.png",
        link: "cx5-detail.html",
        build: "build.html?model=cx-5",
      },
      {
        name: "Mazda CX-60",
        subtitle: "Performance SUV",
        category: "suv",
        img: "assets/Images/VehiclesWebImages/cx-60%20Original.png",
        link: "cx60-detail.html",
        build: "build.html?model=cx-60",
      },
      {
        name: "Mazda3 Sedan",
        subtitle: "Sophisticated Sedan",
        category: "car",
        img: "assets/Images/VehiclesWebImages/m3-sdn.png",
        link: "mazda3-detail.html",
        build: "build.html?model=mazda3-sedan",
      },
      {
        name: "Mazda BT-50",
        subtitle: "Rugged Pickup",
        category: "pickup",
        img: "assets/Images/VehiclesWebImages/BT-50%20Original.webp",
        link: "bt50-detail.html",
        build: "build.html?model=bt-50",
      },
      {
        name: "Mazda2 Sedan",
        subtitle: "Elegant Sedan",
        category: "car",
        img: "assets/Images/VehiclesWebImages/Mazda2%20Original.png",
        link: "mazda2-sedan-detail.html",
        build: "build.html?model=mazda2-sedan",
        boost: true,
      },
      {
        name: "Mazda2 Hatchback",
        subtitle: "Agile Hatchback",
        category: "car",
        img: "assets/Images/VehiclesWebImages/Mazda-2%20HatchBack%20Original.png",
        link: "mazda2-hatch-detail.html",
        build: "build.html?model=mazda2-hatchback",
      },
    ];

    // Get DOM elements
    const vehiclesTrigger = document.getElementById("vehicles-trigger");
    const vehiclesDropdown = document.getElementById("vehicles-dropdown");
    const aboutTrigger = document.getElementById("about-trigger");
    const aboutDropdown = document.getElementById("about-dropdown");
    const ownersTrigger = document.getElementById("owners-trigger");
    const ownersDropdown = document.getElementById("owners-dropdown");
    const closeBtn = document.getElementById("dropdown-close-btn");
    const filterLinks = document.querySelectorAll(".dropdown-sidebar a");
    const dropdownVehicleGrid = document.querySelector(
      ".dropdown-content .vehicle-grid"
    );

    // Utility functions
    function setAria(drop, trigger, open) {
      if (!drop || !trigger) return;
      drop.setAttribute("aria-hidden", String(!open));
      trigger.setAttribute("aria-expanded", String(open));
    }

    function closeAllDropdowns() {
      vehiclesDropdown?.classList.remove("active");
      aboutDropdown?.classList.remove("active");
      ownersDropdown?.classList.remove("active");
      setAria(vehiclesDropdown, vehiclesTrigger, false);
      setAria(aboutDropdown, aboutTrigger, false);
      setAria(ownersDropdown, ownersTrigger, false);
      document.body.classList.remove("nav-open");
    }

    function vehicleCardForDropdown(v) {
      return `
        <div class="vehicle-item" data-category="${v.category}">
          <a href="${v.link}">
            <img src="${v.img}" alt="${v.name}" class="${
        v.boost ? "boost-scale" : ""
      }">
          </a>
          <h3>${v.name}</h3>
          <p class="subtitle">${v.subtitle}</p>
          <div class="vehicle-cta">
            <a href="${v.link}">Explore</a>
            <a href="${
              v.build || "build.html?model=" + encodeURIComponent(v.name)
            }">Build</a>
          </div>
        </div>`;
    }

    function populateVehiclesDropdown(filter = "all") {
      if (!dropdownVehicleGrid) return;
      dropdownVehicleGrid.innerHTML = "";
      const list =
        filter === "all"
          ? vehicles
          : vehicles.filter((v) => v.category === filter);
      dropdownVehicleGrid.innerHTML = list.map(vehicleCardForDropdown).join("");
    }

    // Event listeners
    vehiclesTrigger?.addEventListener("click", (e) => {
      e.preventDefault();
      const willOpen = !vehiclesDropdown.classList.contains("active");
      closeAllDropdowns();
      if (willOpen) {
        vehiclesDropdown.classList.add("active");
        document.body.classList.add("nav-open");
        setAria(vehiclesDropdown, vehiclesTrigger, true);
        populateVehiclesDropdown();
      }
    });

    aboutTrigger?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !aboutDropdown.classList.contains("active");
      closeAllDropdowns();
      if (willOpen) {
        aboutDropdown.classList.add("active");
        setAria(aboutDropdown, aboutTrigger, true);
      }
    });

    ownersTrigger?.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = !ownersDropdown.classList.contains("active");
      closeAllDropdowns();
      if (willOpen) {
        ownersDropdown.classList.add("active");
        setAria(ownersDropdown, ownersTrigger, true);
      }
    });

    closeBtn?.addEventListener("click", () => closeAllDropdowns());

    document.addEventListener("click", (e) => {
      const inAny =
        (vehiclesDropdown &&
          (vehiclesDropdown.contains(e.target) ||
            vehiclesTrigger?.contains(e.target))) ||
        (aboutDropdown &&
          (aboutDropdown.contains(e.target) ||
            aboutTrigger?.contains(e.target))) ||
        (ownersDropdown &&
          (ownersDropdown.contains(e.target) ||
            ownersTrigger?.contains(e.target)));
      if (!inAny) closeAllDropdowns();
    });

    filterLinks.forEach((link) => {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        filterLinks.forEach((l) => l.parentElement.classList.remove("active"));
        this.parentElement.classList.add("active");
        populateVehiclesDropdown(this.dataset.filter);
      });
    });
  }

  static initializeContactForm() {
    const chatIcon = document.getElementById("chat-icon");
    const contactFormContainer = document.getElementById(
      "contact-form-container"
    );
    const formCloseBtn = document.getElementById("form-close-btn");
    const contactForm = document.getElementById("contactForm");
    const formToast = document.getElementById("formToast");

    function showForm() {
      contactFormContainer?.classList.add("active");
      contactFormContainer?.setAttribute("aria-hidden", "false");
      chatIcon?.setAttribute("aria-expanded", "true");
      chatIcon?.classList.add("is-hidden");
      const firstInput = document.querySelector(
        "#contactForm input, #contactForm select, #contactForm textarea"
      );
      firstInput?.focus({ preventScroll: true });
    }

    function hideForm() {
      contactFormContainer?.classList.remove("active");
      contactFormContainer?.setAttribute("aria-hidden", "true");
      chatIcon?.setAttribute("aria-expanded", "false");
      chatIcon?.classList.remove("is-hidden");
    }

    function toggleForm() {
      contactFormContainer?.classList.contains("active")
        ? hideForm()
        : showForm();
    }

    function showFormToast(text, type = "success") {
      if (!formToast) return;
      formToast.textContent = text;
      formToast.classList.remove("success", "error", "show");
      formToast.classList.add(type, "show");
      setTimeout(() => formToast.classList.remove("show"), 3000);
    }

    chatIcon?.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleForm();
    });

    chatIcon?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleForm();
      }
    });

    formCloseBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      hideForm();
    });

    contactFormContainer?.addEventListener("click", (e) => {
      e.stopPropagation();
    });

    document.addEventListener("click", (e) => {
      const clickedOutside =
        !contactFormContainer?.contains(e.target) &&
        !chatIcon?.contains(e.target);
      if (clickedOutside) hideForm();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hideForm();
    });

    contactForm?.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = (document.getElementById("name")?.value || "").trim();
      const email = (document.getElementById("email")?.value || "").trim();
      const message = (document.getElementById("message")?.value || "").trim();

      if (!name || !email || !message) {
        showFormToast("Please fill out all required fields.", "error");
        return;
      }

      console.log(
        "Form Submitted:",
        Object.fromEntries(new FormData(contactForm).entries())
      );
      showFormToast(
        `Thank you, ${name}! We will get back to you shortly.`,
        "success"
      );
      this.reset();
      hideForm();
    });
  }

  static initializeFooter() {
    const footerTab = document.querySelector(".footer-tab");
    const footerPanel = document.getElementById("contact-details-panel");

    footerTab?.addEventListener("click", () => {
      const expanded = footerTab.getAttribute("aria-expanded") === "true";
      footerTab.setAttribute("aria-expanded", String(!expanded));
      if (expanded) {
        footerPanel?.setAttribute("hidden", "");
      } else {
        footerPanel?.removeAttribute("hidden");
      }
    });
  }
}

// Auto-initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  ModularComponentLoader.init();
});
