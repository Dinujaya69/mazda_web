
class ComponentLoader {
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
    await this.loadNavbarDirectly();
    await this.loadFooterDirectly();

    this.initializeNavbar();
    this.initializeContactForm();
    this.initializeFooter();
  }

  static async loadNavbarDirectly() {
    const navbarElement = document.getElementById("navbar-placeholder");
    if (navbarElement) {
      navbarElement.innerHTML = `
        <header id="header">
          <nav>
            <a href="index.html" class="nav-logo" aria-label="Mazda home">
              <img
                src="assets/Images/Logo/Mazda nav and footer logo.png"
                alt="Mazda"
              />
            </a>

            <ul class="nav-links">
              <li>
                <a
                  href="#"
                  id="vehicles-trigger"
                  aria-haspopup="true"
                  aria-expanded="false"
                  >Models</a
                >
              </li>
              <li><a href="services.html">Services</a></li>
              <li class="about-us-parent">
                <a
                  href="#"
                  id="about-trigger"
                  aria-haspopup="true"
                  aria-expanded="false"
                  >About Us</a
                >
              </li>
              <li class="owners-parent">
                <a
                  href="#"
                  id="owners-trigger"
                  aria-haspopup="true"
                  aria-expanded="false"
                  >Owners</a
                >
              </li>
            </ul>

            <a href="index.html" class="colonial-logo" aria-label="Colonial Motors">
              <img
                src="assets/Images/Colonial Logo/colonial-logo.png"
                alt="Colonial Motors"
              />
            </a>
          </nav>
        </header>

        <!-- MODELS Mega dropdown -->
        <div
          class="vehicles-dropdown"
          id="vehicles-dropdown"
          role="dialog"
          aria-modal="true"
          aria-hidden="true"
        >
          <button
            class="dropdown-close"
            id="dropdown-close-btn"
            aria-label="Close models menu"
          >
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
          <div
            class="dropdown-sidebar"
            role="navigation"
            aria-label="Filter models"
          >
            <ul>
              <li class="active"><a href="#" data-filter="all">All Models</a></li>
              <li><a href="#" data-filter="suv">SUV Range</a></li>
              <li><a href="#" data-filter="car">Sedan &amp; Hatch Range</a></li>
              <li><a href="#" data-filter="pickup">Utility Range</a></li>
            </ul>
          </div>
          <div class="dropdown-content"><div class="vehicle-grid"></div></div>
        </div>

        <!-- ABOUT dropdown -->
        <div
          class="full-width-dropdown about-dropdown"
          id="about-dropdown"
          role="menu"
          aria-label="About Mazda"
          aria-hidden="true"
        >
          <div class="dropdown-column">
            <h4>About Mazda</h4>
            <ul>
              <li><a href="aboutus.html">Our Philosophy</a></li>
              <li><a href="aboutus.html">The Mazda Story</a></li>
              <li><a href="aboutus.html">Innovation &amp; Technology</a></li>
              <li>
                <a href="colonial-motors-history.html">Colonial Motors History</a>
              </li>
            </ul>
          </div>
          <div class="dropdown-column">
            <h4>Career</h4>
            <ul>
              <li><a href="careers.html">Current Openings</a></li>
              <li><a href="careers.html">Life at Mazda</a></li>
            </ul>
          </div>
        </div>

        <!-- OWNERS dropdown -->
        <div
          class="owners-dropdown full-width-dropdown"
          id="owners-dropdown"
          role="menu"
          aria-label="Mazda Owners"
          aria-hidden="true"
        >
          <div class="mega-grid">
            <div class="left-wrap">
              <div class="owners-cards">
                <a href="warranty.html" class="owner-card">
                  <div class="icon">
                    <img
                      src="assets/Images/OWNERS%20TAB/icon_warranty.png"
                      alt="Warranty"
                    />
                  </div>
                  <h4>Warranty</h4>
                  <p>Coverage details and claims information.</p>
                </a>
                <a href="our-locations.html" class="owner-card">
                  <div class="icon">
                    <img
                      src="assets/Images/OWNERS%20TAB/icon_find_a_dealer.png"
                      alt="Our Locations"
                    />
                  </div>
                  <h4>Our Locations</h4>
                  <p>Showrooms &amp; service centers near you.</p>
                </a>
                <a href="parts.html" class="owner-card">
                  <div class="icon">
                    <img
                      src="assets/Images/OWNERS%20TAB/owners-parts.png"
                      alt="Parts"
                    />
                  </div>
                  <h4>Parts</h4>
                  <p>Genuine Mazda parts & accessories.</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
    }
  }

  static async loadFooterDirectly() {
    const footerElement = document.getElementById("footer-placeholder");
    if (footerElement) {
      footerElement.innerHTML = `
        <footer id="footer" data-theme="dark">
          <div class="footer-main">
            <div class="footer-column">
              <h4>Explore Mazda</h4>
              <ul>
                <li><a href="aboutus.html">About Mazda</a></li>
                <li><a href="careers.html">Careers</a></li>
                <li><a href="warranty.html">Warranty</a></li>
                <li><a href="parts.html">Parts</a></li>
                <li><a href="our-locations.html">Our Locations</a></li>
              </ul>
            </div>
            <div class="footer-column">
              <h4>Services</h4>
              <ul>
                <li><a href="services.html">Book a Service</a></li>
              </ul>
            </div>
            <div class="footer-column">
              <h4>Our Locations</h4>
              <p>
                <strong
                  >HEAD OFFICE SHOWROOM, SERVICE CENTER &amp; SPARE PARTS</strong
                ><br />No 449, Negambo Road, Peliyagoda, Sri Lanka.
              </p>
              <p>
                <strong
                  >Colonial Motors (Ceylon) Ltd SERVICE CENTER &amp; SPARE
                  PARTS</strong
                ><br />No 41/35, Nagahamulla road, Thalangama south, Pelawaththa,
                Baththaramulla, Sri Lanka.
              </p>
            </div>

            <div class="footer-column">
              <button
                class="footer-tab"
                aria-expanded="false"
                aria-controls="contact-details-panel"
              >
                Contact Details <span class="footer-tab-icon">+</span>
              </button>
              <div id="contact-details-panel" class="footer-tab-panel" hidden>
                <div class="footer-contact-block">
                  <h5>HEAD OFFICE</h5>
                  <p>SHOWROOM, SERVICE CENTER &amp; SPARE PARTS</p>
                  <p>
                    <strong>Phone:</strong>
                    <a href="tel:+94117699555">0117 699 555</a>
                  </p>
                  <p>
                    <strong>Email:</strong>
                    <a href="mailto:info@mazdalanka.lk">info@mazdalanka.lk</a>
                  </p>
                </div>

                <div class="footer-contact-block">
                  <h5>Colonial Motors (Ceylon) Ltd</h5>
                  <p>SERVICE CENTER &amp; SPARE PARTS</p>
                  <p>
                    <strong>Phone:</strong>
                    <a href="tel:+9412785800">0112 785 800</a>
                  </p>
                  <p>
                    <strong>Email:</strong>
                    <a href="mailto:info@mazdalanka.lk">info@mazdalanka.lk</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div class="footer-social-section">
            <h4>FOLLOW US</h4>
            <div class="footer-social-icons">
              <a
                href="https://www.facebook.com/MazdaAustralia"
                target="_blank"
                rel="noopener"
                aria-label="Facebook"
                ><i class="fa-brands fa-facebook-f"></i
              ></a>
              <a
                href="https://www.instagram.com/mazdaaus"
                target="_blank"
                rel="noopener"
                aria-label="Instagram"
                ><i class="fa-brands fa-instagram"></i
              ></a>
            </div>
          </div>

          <div class="footer-legal">
            <p>
              <a href="#">Sitemap</a> | <a href="#">Terms of Use</a> |
              <a href="#">Privacy Policy</a> | <a href="#">Cookie Policy</a>
            </p>
            <p class="copyright">
              © 2025 Mazda. All rights reserved. Specifications, features,
              equipment, options and prices subject to change without notice.
            </p>
          </div>
        </footer>

        <!-- Chat + Contact Form -->
        <div
          class="chat-icon"
          id="chat-icon"
          role="button"
          tabindex="0"
          aria-controls="contact-form-container"
          aria-expanded="false"
          aria-label="Open contact form"
        >
          <i class="fa-solid fa-message" aria-hidden="true"></i>
        </div>

        <div
          class="contact-form-container"
          id="contact-form-container"
          aria-hidden="true"
          role="dialog"
          aria-label="Contact form"
        >
          <div class="contact-form-header">
            <div class="greeting-content">
              <img
                src="assets/Images/Logo/mazda-logo.png"
                alt="Mazda Logo"
                class="brand-logo"
              />
              <div>
                <p>WE ARE HERE</p>
                <h4>LET'S CHAT</h4>
              </div>
            </div>
            <button
              class="close-btn"
              id="form-close-btn"
              aria-label="Close contact form"
            >
              ×
            </button>
          </div>
          <div class="contact-form-body">
            <div class="form-column">
              <form id="contactForm" novalidate>
                <div>
                  <label for="recipient" class="form-label">Contact Person</label>
                  <select
                    id="recipient"
                    class="form-select"
                    aria-label="Choose a contact"
                  >
                    <option value="general">GENERAL INQUIRY</option>
                    <option value="sales_manager">SALES MANAGER</option>
                    <option value="spare_parts_manager">SPARE PARTS MANAGER</option>
                    <option value="workshop_manager">WORKSHOP MANAGER</option>
                  </select>
                </div>
                <div>
                  <label for="name" class="form-label">Your Name</label
                  ><input
                    type="text"
                    id="name"
                    class="form-input"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div>
                  <label for="email" class="form-label">Email Address</label
                  ><input
                    type="email"
                    id="email"
                    class="form-input"
                    placeholder="Enter your email address"
                    required
                  />
                </div>
                <div>
                  <label for="phone" class="form-label">Contact Number</label
                  ><input
                    type="tel"
                    id="phone"
                    class="form-input"
                    placeholder="Enter your phone number"
                    inputmode="tel"
                  />
                </div>
                <div>
                  <label for="message" class="form-label">Your Message</label
                  ><textarea
                    id="message"
                    class="form-textarea"
                    rows="4"
                    placeholder="Type your message here..."
                    required
                  ></textarea>
                </div>
                <button type="submit" class="submit-button">Send Message</button>
              </form>
            </div>
            <div class="details-column">
              <div class="contact-details-item"><h4>OUR CONTACT DETAILS</h4></div>
              <div class="contact-details-item">
                <h4>HEAD OFFICE</h4>
                <p>SHOWROOM, SERVICE CENTER & SPARE PARTS</p>
                <p>No 449, Negambo Road, Peliyagoda, Sri Lanka.</p>
                <p>Phone: <a href="tel:+94117699555">0117 699 555</a></p>
                <p>
                  Email: <a href="mailto:info@mazdalanka.lk">info@mazdalanka.lk</a>
                </p>
              </div>
              <div class="contact-details-item">
                <h4>Colonial Motors (Ceylon) Ltd</h4>
                <p>SERVICE CENTER & SPARE PARTS</p>
                <p>
                  No 41/35, Nagahamulla road Thalangama south, Pelawaththa,
                  Baththaramulla Sri Lanka.
                </p>
                <p>Phone: <a href="tel:+9412785800">0112 785 800</a></p>
              </div>
              <div class="business-hours">
                <h4>BUSINESS HOURS</h4>
                <p>Monday - Friday: 8:30 AM - 5:30 PM</p>
                <p>Saturday: 9:00 AM - 1:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>

        <div
          id="formToast"
          class="form-toast"
          role="status"
          aria-live="polite"
        ></div>
      `;
    }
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

    // contactForm?.addEventListener("submit", function (e) {
    //   e.preventDefault();
    //   const name = (document.getElementById("name")?.value || "").trim();
    //   const email = (document.getElementById("email")?.value || "").trim();
    //   const message = (document.getElementById("message")?.value || "").trim();

    //   if (!name || !email || !message) {
    //     showFormToast("Please fill out all required fields.", "error");
    //     return;
    //   }

    
    //   console.log(
    //     "Form Submitted:",
    //     Object.fromEntries(new FormData(contactForm).entries())
    //   );
    //   showFormToast(
    //     `Thank you, ${name}! We will get back to you shortly.`,
    //     "success"
    //   );
    //   this.reset();
    //   hideForm();
    // });
    const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  
  const formData = {
    name: form.name.value,
    email: form.email.value,
    phone: form.phone.value,
    message: form.message.value,
    recipient: form.recipient.value
  };

  try {
    const res = await fetch("http://localhost:3000/sendMail", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const data = await res.json();
    alert(data.message);
    if (data.status === "success") form.reset();
  } catch (err) {
    alert("Failed to send email");
  }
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
  ComponentLoader.init();
});
