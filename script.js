const CLINIC_CONFIG = {
  name: "Oracle Dental Clinic and Implant Center",
  doctor: "Dr Prashant Kumar Vats",
  phone: "7011961515",
  whatsapp: "7011961515",
  address:
    "Shop No. 47, KTS Complex, Jaat Chowk, Near Dolphin Public School, Chipiyana Buzurg, Ghaziabad, Uttar Pradesh 201009, India",
  openingTime: "09:00",
  closingTime: "21:00",
  website: "https://oracledentalclinicimplant-bestdentist.netlify.app/",
  mapsEmbedUrl: "REPLACE_WITH_GOOGLE_MAPS_EMBED_URL",
  mapsDirectionsUrl: "REPLACE_WITH_GOOGLE_MAPS_DIRECTIONS_URL",
  googleReviewUrl: "REPLACE_WITH_GOOGLE_REVIEW_URL"
};

const GOOGLE_MAPS_DIRECTIONS_URL = CLINIC_CONFIG.mapsDirectionsUrl;
const GOOGLE_REVIEW_URL = CLINIC_CONFIG.googleReviewUrl;

/**
 * Add only genuine, clinic-supplied patient reviews here.
 * Example entry:
 * {
 *   author: "Patient Name",
 *   date: "Month Year",
 *   treatment: "Dental Consultation",
 *   text: "Actual patient feedback provided to the clinic."
 * }
 * @type {Array<{author: string, date?: string, treatment?: string, text: string}>}
 */
const GENUINE_REVIEWS = [];

(function initClinicWebsite() {
  "use strict";

  const DEFAULT_APPOINTMENT_MESSAGE =
    "Hello Dr Prashant Vats, I would like to book an appointment at " +
    CLINIC_CONFIG.name +
    ".";

  /**
   * @param {string} val
   * @returns {boolean}
   */
  function isConfiguredUrl(val) {
    return (
      typeof val === "string" &&
      val.trim().length > 0 &&
      val.indexOf("REPLACE_WITH_") === -1 &&
      (val.indexOf("https://") === 0 || val.indexOf("http://") === 0)
    );
  }

  /**
   * @param {string} time24
   * @returns {string}
   */
  function formatTime12(time24) {
    const parts = time24.split(":");
    const hour = Number(parts[0]);
    const minute = parts[1] || "00";
    if (Number.isNaN(hour)) {
      return time24;
    }
    const suffix = hour >= 12 ? "PM" : "AM";
    const hour12 = hour % 12 === 0 ? 12 : hour % 12;
    return minute === "00"
      ? hour12 + ":00 " + suffix
      : hour12 + ":" + minute + " " + suffix;
  }

  /**
   * @param {string} message
   * @returns {string}
   */
  function buildWhatsAppUrl(message) {
    const digits = String(CLINIC_CONFIG.whatsapp).replace(/\D/g, "");
    const number = digits.length === 10 ? "91" + digits : digits;
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
  }

  /**
   * @returns {string}
   */
  function buildTelUrl() {
    const digits = String(CLINIC_CONFIG.phone).replace(/\D/g, "");
    const number = digits.length === 10 ? "+91" + digits : "+" + digits;
    return "tel:" + number;
  }

  /**
   * @returns {string}
   */
  function formatDisplayPhone() {
    const digits = String(CLINIC_CONFIG.phone).replace(/\D/g, "");
    return digits.length === 10 ? "+91 " + digits : "+" + digits;
  }

  function syncClinicDetails() {
    const hoursLabel =
      formatTime12(CLINIC_CONFIG.openingTime) +
      " – " +
      formatTime12(CLINIC_CONFIG.closingTime);

    const appointmentUrl = buildWhatsAppUrl(DEFAULT_APPOINTMENT_MESSAGE);
    const telUrl = buildTelUrl();
    const displayPhone = formatDisplayPhone();

    document.querySelectorAll("[data-book-appointment]").forEach(function (el) {
      if (el instanceof HTMLAnchorElement) {
        el.href = appointmentUrl;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        el.setAttribute("aria-label", "Book an appointment through WhatsApp");
      }
    });

    document.querySelectorAll("[data-whatsapp-enquiry]").forEach(function (el) {
      if (el instanceof HTMLAnchorElement) {
        el.href = appointmentUrl;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        if (el.textContent && el.textContent.trim().indexOf("+91") === 0) {
          el.textContent = displayPhone;
        }
      }
    });

    document.querySelectorAll("[data-call-now]").forEach(function (el) {
      if (el instanceof HTMLAnchorElement) {
        el.href = telUrl;
        if (el.textContent && el.textContent.trim().indexOf("+91") === 0) {
          el.textContent = displayPhone;
        }
      }
    });

    document.querySelectorAll("[data-clinic-name]").forEach(function (el) {
      el.textContent = CLINIC_CONFIG.name;
    });

    document.querySelectorAll("[data-clinic-doctor]").forEach(function (el) {
      el.textContent = CLINIC_CONFIG.doctor;
    });

    document.querySelectorAll("[data-clinic-hours]").forEach(function (el) {
      if (el.classList.contains("hours-highlight")) {
        el.textContent = "Open 9 AM – 9 PM";
      } else if (el.classList.contains("footer-hours")) {
        el.textContent = "Clinic Hours: " + hoursLabel;
      } else {
        el.textContent = hoursLabel;
      }
    });

    const canonicalEl = document.getElementById("canonical-link");
    if (canonicalEl instanceof HTMLLinkElement) {
      if (isConfiguredUrl(CLINIC_CONFIG.website)) {
        canonicalEl.href = CLINIC_CONFIG.website;
      } else if (window.location && window.location.origin) {
        canonicalEl.href = window.location.origin + window.location.pathname;
      }
    }

    const schemaEl = document.getElementById("clinic-schema");
    if (schemaEl && schemaEl.textContent) {
      try {
        const schemaData = JSON.parse(schemaEl.textContent);
        if (
          schemaData &&
          Array.isArray(schemaData["@graph"]) &&
          schemaData["@graph"][0]
        ) {
          const clinicNode = schemaData["@graph"][0];
          clinicNode.name = CLINIC_CONFIG.name;
          clinicNode.telephone =
            "+" +
            String(CLINIC_CONFIG.phone)
              .replace(/\D/g, "")
              .replace(/^(\d{10})$/, "91$1");
          if (isConfiguredUrl(CLINIC_CONFIG.website)) {
            clinicNode.url = CLINIC_CONFIG.website;
          }
          if (clinicNode.employee) {
            clinicNode.employee.name = CLINIC_CONFIG.doctor;
          }
          schemaEl.textContent = JSON.stringify(schemaData);
        }
      } catch (_err) {
        // Keep static JSON-LD intact if parsing fails
      }
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function setupMobileMenu() {
    const toggleBtn = document.getElementById("menu-toggle");
    const mobileNav = document.getElementById("mobile-nav");
    if (!toggleBtn || !mobileNav) {
      return;
    }

    toggleBtn.addEventListener("click", function () {
      const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
      const nextState = !isExpanded;
      toggleBtn.setAttribute("aria-expanded", String(nextState));
      toggleBtn.setAttribute(
        "aria-label",
        nextState ? "Close navigation menu" : "Open navigation menu"
      );
      mobileNav.hidden = !nextState;
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.setAttribute("aria-label", "Open navigation menu");
        mobileNav.hidden = true;
      });
    });
  }

  function setupMaps() {
    const directionLinks = document.querySelectorAll("[data-maps-directions]");
    const loadMapBtn = document.getElementById("load-map-btn");
    const mapContainer = document.getElementById("map-preview-container");

    const directionsUrl = isConfiguredUrl(GOOGLE_MAPS_DIRECTIONS_URL)
      ? GOOGLE_MAPS_DIRECTIONS_URL
      : "https://www.google.com/maps/dir/?api=1&destination=" +
        encodeURIComponent(CLINIC_CONFIG.address);

    directionLinks.forEach(function (link) {
      if (link instanceof HTMLAnchorElement) {
        link.href = directionsUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
    });

    if (loadMapBtn && mapContainer) {
      loadMapBtn.addEventListener("click", function () {
        const embedUrl = isConfiguredUrl(CLINIC_CONFIG.mapsEmbedUrl)
          ? CLINIC_CONFIG.mapsEmbedUrl
          : "https://maps.google.com/maps?q=" +
            encodeURIComponent(CLINIC_CONFIG.name + ", " + CLINIC_CONFIG.address) +
            "&output=embed";

        const iframe = document.createElement("iframe");
        iframe.className = "map-iframe";
        iframe.src = embedUrl;
        iframe.title = CLINIC_CONFIG.name + " Location Map";
        iframe.loading = "lazy";
        iframe.referrerPolicy = "no-referrer-when-downgrade";
        iframe.setAttribute("allowfullscreen", "");

        mapContainer.innerHTML = "";
        mapContainer.appendChild(iframe);
      });
    }
  }

  function setupReviews() {
    const reviewsBtn = document.getElementById("google-reviews-btn");
    const reviewsContainer = document.getElementById("reviews-container");

    if (reviewsContainer && GENUINE_REVIEWS.length > 0) {
      const grid = document.createElement("div");
      grid.className = "reviews-grid";

      GENUINE_REVIEWS.forEach(function (item) {
        if (!item || !item.author || !item.text) {
          return;
        }
        const card = document.createElement("article");
        card.className = "card card-dark";

        const author = document.createElement("p");
        author.className = "review-card-author";
        author.textContent = item.author;
        card.appendChild(author);

        if (item.treatment || item.date) {
          const meta = document.createElement("p");
          meta.className = "review-card-meta";
          meta.textContent = [item.treatment, item.date]
            .filter(Boolean)
            .join(" · ");
          card.appendChild(meta);
        }

        const quote = document.createElement("p");
        quote.className = "review-card-quote";
        quote.textContent = '"' + item.text + '"';
        card.appendChild(quote);

        grid.appendChild(card);
      });

      if (grid.children.length > 0) {
        reviewsContainer.prepend(grid);
      }
    }

    if (reviewsBtn instanceof HTMLAnchorElement) {
      const reviewUrl = isConfiguredUrl(GOOGLE_REVIEW_URL)
        ? GOOGLE_REVIEW_URL
        : "https://www.google.com/maps/search/?api=1&query=" +
          encodeURIComponent(CLINIC_CONFIG.name + " " + CLINIC_CONFIG.address);

      reviewsBtn.href = reviewUrl;
      reviewsBtn.target = "_blank";
      reviewsBtn.rel = "noopener noreferrer";
    }
  }

  function setupAppointmentForm() {
    const form = document.getElementById("appointment-form");
    if (!(form instanceof HTMLFormElement)) {
      return;
    }

    const nameInput = document.getElementById("patient-name");
    const ageInput = document.getElementById("patient-age");
    const phoneInput = document.getElementById("patient-phone");
    const dateInput = document.getElementById("preferred-date");
    const timeSelect = document.getElementById("preferred-time");
    const treatmentSelect = document.getElementById("preferred-treatment");
    const messageInput = document.getElementById("patient-message");

    const statusBox = document.getElementById("form-status");
    const statusText = document.getElementById("form-status-text");
    const statusWaLink = document.getElementById("form-whatsapp-link");

    if (dateInput instanceof HTMLInputElement) {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      dateInput.min = yyyy + "-" + mm + "-" + dd;
    }

    /**
     * @param {HTMLElement | null} inputEl
     * @param {string} errorId
     * @param {string} message
     */
    function setFieldError(inputEl, errorId, message) {
      const errorEl = document.getElementById(errorId);
      if (errorEl) {
        errorEl.textContent = message;
      }
      if (inputEl) {
        if (message) {
          inputEl.setAttribute("aria-invalid", "true");
        } else {
          inputEl.removeAttribute("aria-invalid");
        }
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const name =
        nameInput instanceof HTMLInputElement ? nameInput.value.trim() : "";
      const ageRaw =
        ageInput instanceof HTMLInputElement ? ageInput.value.trim() : "";
      const phoneRaw =
        phoneInput instanceof HTMLInputElement ? phoneInput.value.trim() : "";
      const dateVal =
        dateInput instanceof HTMLInputElement ? dateInput.value.trim() : "";
      const timeVal =
        timeSelect instanceof HTMLSelectElement ? timeSelect.value.trim() : "";
      const treatmentVal =
        treatmentSelect instanceof HTMLSelectElement
          ? treatmentSelect.value.trim()
          : "";
      const noteVal =
        messageInput instanceof HTMLTextAreaElement
          ? messageInput.value.trim()
          : "";

      let isValid = true;
      let firstInvalid = null;

      if (name.length < 2) {
        setFieldError(nameInput, "error-name", "Please enter your full name.");
        isValid = false;
        firstInvalid = firstInvalid || nameInput;
      } else {
        setFieldError(nameInput, "error-name", "");
      }

      const ageNum = Number(ageRaw);
      if (!ageRaw || Number.isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
        setFieldError(ageInput, "error-age", "Enter a valid age (1–120).");
        isValid = false;
        firstInvalid = firstInvalid || ageInput;
      } else {
        setFieldError(ageInput, "error-age", "");
      }

      const phoneDigits = phoneRaw.replace(/\D/g, "");
      if (phoneDigits.length < 10 || phoneDigits.length > 13) {
        setFieldError(
          phoneInput,
          "error-phone",
          "Enter a valid 10-digit phone number."
        );
        isValid = false;
        firstInvalid = firstInvalid || phoneInput;
      } else {
        setFieldError(phoneInput, "error-phone", "");
      }

      if (!dateVal) {
        setFieldError(dateInput, "error-date", "Please select a preferred date.");
        isValid = false;
        firstInvalid = firstInvalid || dateInput;
      } else {
        setFieldError(dateInput, "error-date", "");
      }

      if (!timeVal) {
        setFieldError(timeSelect, "error-time", "Please select a preferred time.");
        isValid = false;
        firstInvalid = firstInvalid || timeSelect;
      } else {
        setFieldError(timeSelect, "error-time", "");
      }

      if (!treatmentVal) {
        setFieldError(
          treatmentSelect,
          "error-treatment",
          "Please select a treatment."
        );
        isValid = false;
        firstInvalid = firstInvalid || treatmentSelect;
      } else {
        setFieldError(treatmentSelect, "error-treatment", "");
      }

      if (!isValid) {
        if (firstInvalid && typeof firstInvalid.focus === "function") {
          firstInvalid.focus();
        }
        return;
      }

      const formattedMessage = [
        "New Appointment Request",
        "",
        "Name: " + name,
        "Age: " + ageRaw,
        "Patient Phone: " + phoneRaw,
        "Preferred Date: " + dateVal,
        "Preferred Time: " + timeVal,
        "Treatment: " + treatmentVal,
        "Message: " + (noteVal || "None"),
        "",
        CLINIC_CONFIG.name
      ].join("\n");

      const waUrl = buildWhatsAppUrl(formattedMessage);

      if (statusText && statusBox && statusWaLink instanceof HTMLAnchorElement) {
        statusText.textContent =
          "Your appointment request has been prepared in WhatsApp. Please tap Send to submit it to the clinic.";
        statusWaLink.href = waUrl;
        statusBox.hidden = false;
      }

      const tempLink = document.createElement("a");
      tempLink.href = waUrl;
      tempLink.target = "_blank";
      tempLink.rel = "noopener noreferrer";
      document.body.appendChild(tempLink);
      tempLink.click();
      document.body.removeChild(tempLink);
    });
  }

  syncClinicDetails();
  setupMobileMenu();
  setupMaps();
  setupReviews();
  setupAppointmentForm();
})();
