/* 
   ESTRATEGIA VIVA - INTERACTIVE REDESIGN LOGIC (REDESIGN V4)
   Engineered for conversational B2B sales pipelines, structural Habeas Data compliance,
   and dynamic visual elements (3D Spline Canvas + Parallax scroll translations).
*/

// --- 1. CONFIGURACIÓN COMERCIAL DIRECTA (ARQUETIPO MENTOR PROTECTOR) ---
const CONFIG_ESTRATEGIA_VIVA = {
  // Número de WhatsApp principal (+573102631462)
  whatsappPhone: "+573102631462", 

  // Mensaje por defecto para los botones rápidos (Hero, Footer y Widget)
  defaultMessage: "Hola 👋 Vi su página y me gustaría recibir una asesoría para entender cómo puedo escalar mis ventas digitales con Estrategia Viva.",

  // Generador de mensaje de WhatsApp que consolida los datos de contacto
  buildFormMessage: (nombre, negocio, countryCode, whatsapp, instagram, mejora) => {
    const igUser = instagram ? instagram.trim() : "No especificado";
    return `Hola Estrategia Viva, mi nombre es *${nombre}* de la marca *${negocio}* (WhatsApp: +${countryCode} ${whatsapp}, Instagram: ${igUser}). Acabo de solicitar mi diagnóstico digital. Me gustaría recibir una asesoría para entender cómo puedo escalar mis ventas digitales enfocándome en: *${mejora}*.`;
  }
};

// --- Helper para enviar los datos de prospectos a los correos indicados ---
async function sendLeadEmail(nombre, negocio, countryCode, whatsapp, instagram, mejora) {
  const payload = {
    Nombre: nombre,
    Negocio: negocio,
    WhatsApp: `+${countryCode} ${whatsapp}`,
    Instagram: instagram || "No especificado",
    Area_A_Mejorar: mejora,
    _subject: `Nuevo Prospecto Landing: ${negocio}`,
    _honey: "" // Anti-spam hidden field for FormSubmit
  };

  try {
    // 1. Enviar a adnrespalencida.ds@gmail.com
    fetch("https://formsubmit.co/ajax/adnrespalencida.ds@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });

    // 2. Enviar a andrespalenciaweb@gmail.com
    fetch("https://formsubmit.co/ajax/andrespalenciaweb@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });
  } catch (error) {
    console.error("Error al enviar correos de prospecto:", error);
  }
}

// --- 2. CARGA DE DOCUMENTO E INICIALIZACIÓN ---
document.addEventListener("DOMContentLoaded", () => {
  initNavbarScroll();
  initMobileMenu();
  initSmoothScroll();
  initScrollReveal();
  initWhatsAppDirectLinks();
  initLegalModals();
  initStickyMobileCTA();
  initParallaxEffect(); // Lightweight CSS GPU-Accelerated Parallax Scroll effect
  initDynamicCounters(); // Dynamic ticking stats count-up animation
  
  // Captura de Leads
  initStaticFormHandler();
  initMultiStepFormEngine();
});

// --- 3. DIALER DE ENLACES DE WHATSAPP ---
function initWhatsAppDirectLinks() {
  const encodedMsg = encodeURIComponent(CONFIG_ESTRATEGIA_VIVA.defaultMessage);
  const waBaseUrl = `https://api.whatsapp.com/send?phone=${CONFIG_ESTRATEGIA_VIVA.whatsappPhone.replace("+", "")}&text=${encodedMsg}`;
  
  const waLinks = document.querySelectorAll(
    '#floating-whatsapp-widget, ' +
    '#hero-whatsapp-btn-redirect, ' +
    '#contact-wa-redirect, ' +
    '#cta-banner-wa-redirect, ' +
    '.wa-cta-btn, ' +
    '.footer-social-link[aria-label="WhatsApp"]'
  );
  
  waLinks.forEach(link => {
    link.setAttribute("href", waBaseUrl);
  });
}

// --- 4. HEADER PEGADO (STICKY NAVBAR ON SCROLL) ---
function initNavbarScroll() {
  const headerNav = document.getElementById("main-nav");
  if (!headerNav) return;
  
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      headerNav.classList.add("scrolled");
    } else {
      headerNav.classList.remove("scrolled");
    }
  });
}

// --- 5. MENÚ ADAPTATIVO MÓVIL (MOBILE BURGER DRAWER) ---
function initMobileMenu() {
  const mobileToggle = document.getElementById("mobile-toggle");
  const navMenu = document.getElementById("nav-menu");
  
  if (!mobileToggle || !navMenu) return;
  
  mobileToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    
    const spans = mobileToggle.querySelectorAll("span");
    if (navMenu.classList.contains("active")) {
      spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translate(6px, -6px)";
    } else {
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    }
  });

  const navLinks = navMenu.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      const spans = mobileToggle.querySelectorAll("span");
      spans[0].style.transform = "none";
      spans[1].style.opacity = "1";
      spans[2].style.transform = "none";
    });
  });
}

// --- 6. DESPLAZAMIENTO SUAVE (SMOOTH SCROLL) ---
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      const targetId = this.getAttribute("href");
      if (!targetId || !targetId.startsWith("#") || targetId === "#") return;
      
      try {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          
          const headerOffset = 80;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      } catch (err) {
        console.error("Error in smooth scroll:", err);
      }
    });
  });
}

// --- 7. ANIMACIÓN EN SCROLL (SCROLL REVEAL) ---
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length === 0) return;
  
  const revealOnScroll = () => {
    const triggerBottom = (window.innerHeight / 10) * 8.5;
    
    revealElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top;
      if (elTop < triggerBottom) {
        el.classList.add("active");
      }
    });
  };
  
  revealOnScroll();
  window.addEventListener("scroll", revealOnScroll);
}

// --- 8. EFECTO PARALLAX PREMIUM EN SCROLL (GPU ACCELERATED & VIEWPORT RELATIVE) ---
function initParallaxEffect() {
  const parallaxItems = document.querySelectorAll(".parallax-item");
  if (parallaxItems.length === 0) return;
  
  const handleParallax = () => {
    const viewportHeight = window.innerHeight;
    const viewportCenter = viewportHeight / 2;
    
    parallaxItems.forEach(item => {
      const speed = parseFloat(item.getAttribute("data-parallax-speed")) || 0.05;
      const rect = item.getBoundingClientRect();
      
      // Solo calculamos si el elemento está en o cerca del viewport
      if (rect.bottom >= -100 && rect.top <= viewportHeight + 100) {
        const elementCenter = rect.top + rect.height / 2;
        const distanceFromCenter = elementCenter - viewportCenter;
        const translateY = distanceFromCenter * speed;
        
        // Aceleración por GPU
        item.style.transform = `translate3d(0, ${translateY}px, 0)`;
      }
    });
  };
  
  // Inicialización y eventos
  handleParallax();
  window.addEventListener("scroll", handleParallax, { passive: true });
  window.addEventListener("resize", handleParallax, { passive: true });
}

// --- 9. CAPTURA DEL FORMULARIO ESTÁTICO DE INICIO ---
function initStaticFormHandler() {
  const form = document.getElementById("lead-static-form");
  const multistepModalOverlay = document.getElementById("multistep-modal-overlay");
  const popupSuccessDesc = document.getElementById("popup-success-desc");
  const popupWhatsappSuccessCta = document.getElementById("popup-whatsapp-success-cta");
  
  if (!form) return;
  
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const nombreInput = document.getElementById("static-nombre");
    const negocioInput = document.getElementById("static-negocio");
    const countryCodeSelect = document.getElementById("static-country-code");
    const whatsappInput = document.getElementById("static-whatsapp");
    const instagramInput = document.getElementById("static-instagram");
    const mejoraSelect = document.getElementById("static-mejora");
    const consentCheck = document.getElementById("static-consent");
    
    let isValid = true;
    
    [nombreInput, negocioInput, whatsappInput, mejoraSelect].forEach(input => {
      input.style.borderColor = "";
      input.style.boxShadow = "";
    });
    
    if (!nombreInput.value.trim()) {
      highlightError(nombreInput);
      isValid = false;
    }
    if (!negocioInput.value.trim()) {
      highlightError(negocioInput);
      isValid = false;
    }
    const phoneVal = whatsappInput.value.replace(/\s+/g, "");
    if (!phoneVal || phoneVal.length < 7 || isNaN(phoneVal)) {
      highlightError(whatsappInput);
      isValid = false;
    }
    if (!mejoraSelect.value) {
      highlightError(mejoraSelect);
      isValid = false;
    }
    if (!consentCheck.checked) {
      consentCheck.focus();
      isValid = false;
    }
    
    if (isValid) {
      const nombre = nombreInput.value.trim();
      const negocio = negocioInput.value.trim();
      const countryCode = countryCodeSelect.value;
      const whatsapp = phoneVal;
      const instagram = instagramInput.value.trim();
      const mejora = mejoraSelect.value;
      
      // 1. Construir WhatsApp link integrado con el indicativo de país
      const customMessage = CONFIG_ESTRATEGIA_VIVA.buildFormMessage(nombre, negocio, countryCode, whatsapp, instagram, mejora);
      const encodedMsg = encodeURIComponent(customMessage);
      const whatsAppLink = `https://api.whatsapp.com/send?phone=${CONFIG_ESTRATEGIA_VIVA.whatsappPhone.replace("+", "")}&text=${encodedMsg}`;
      
      // 2. Vincular enlace dinámico
      popupWhatsappSuccessCta.setAttribute("href", whatsAppLink);
      
      // 3. Modificar texto de éxito del popup conversacional
      popupSuccessDesc.innerHTML = `¡Excelente elección, <strong>${nombre}</strong>! Hemos registrado los datos de <strong>${negocio}</strong>.<br><br>Te responderemos en menos de 24 horas. Sin embargo, para <strong>agilizar la entrega de tu plan hoy mismo</strong>, haz clic en el botón naranja inferior para chatear en directo por WhatsApp.`;
      
      // Enviar datos de prospecto a correos electrónicos en segundo plano
      sendLeadEmail(nombre, negocio, countryCode, whatsapp, instagram, mejora);
      
      // 4. Abrir modal directo a pantalla final de éxito
      openConversationalModalDirectToSuccess();
      
      form.reset();
    }
  });
}

function highlightError(element) {
  element.style.borderColor = "var(--brand-orange)";
  element.style.boxShadow = "0 0 0 3px rgba(255, 92, 0, 0.15)";
  element.focus();
}

// --- 10. POPUP CONVERSACIONAL MULTIPASOS (ESTILO BIGSEO) ---
function initMultiStepFormEngine() {
  const overlay = document.getElementById("multistep-modal-overlay");
  const closeTrigger = document.getElementById("modal-close-trigger");
  const popupCloseSuccessBtn = document.getElementById("popup-close-success-btn");
  const openButtons = document.querySelectorAll(".open-diagnosis-popup");
  
  if (!overlay) return;
  
  openButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      resetMultiStepForm();
      overlay.classList.add("active");
      document.body.style.overflow = "hidden";
    });
  });
  
  const closeForm = () => {
    overlay.classList.remove("active");
    document.body.style.overflow = "";
    clearConfettiParticles();
  };
  
  if (closeTrigger) closeTrigger.addEventListener("click", closeForm);
  if (popupCloseSuccessBtn) popupCloseSuccessBtn.addEventListener("click", closeForm);
  
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeForm();
  });
  
  const totalSteps = 7;
  let currentStep = 1;
  let selectedMejoraOption = "";
  
  const optionTiles = document.querySelectorAll(".option-tile");
  optionTiles.forEach(tile => {
    tile.addEventListener("click", function() {
      optionTiles.forEach(t => t.classList.remove("selected"));
      this.classList.add("selected");
      selectedMejoraOption = this.getAttribute("data-val");
    });
  });
  
  const nextTriggers = document.querySelectorAll(".next-step-trigger");
  nextTriggers.forEach(btn => {
    btn.addEventListener("click", () => {
      if (validateStep(currentStep)) {
        goToStep(currentStep + 1);
      }
    });
  });
  
  const prevTriggers = document.querySelectorAll(".prev-step-trigger");
  prevTriggers.forEach(btn => {
    btn.addEventListener("click", () => {
      goToStep(currentStep - 1);
    });
  });
  
  const popupFinalSubmitBtn = document.getElementById("popup-final-submit-btn");
  const popupCountryCodeSelect = document.getElementById("popup-country-code");
  const popupWhatsapp = document.getElementById("popup-whatsapp");
  const popupConsent = document.getElementById("popup-consent");
  const popupSuccessDesc = document.getElementById("popup-success-desc");
  const popupWhatsappSuccessCta = document.getElementById("popup-whatsapp-success-cta");
  
  if (popupFinalSubmitBtn) {
    popupFinalSubmitBtn.addEventListener("click", (e) => {
      e.preventDefault();
      
      let isValid = true;
      popupWhatsapp.style.borderBottomColor = "";
      
      const phoneVal = popupWhatsapp.value.replace(/\s+/g, "");
      if (!phoneVal || phoneVal.length < 7 || isNaN(phoneVal)) {
        popupWhatsapp.style.borderBottomColor = "var(--brand-orange)";
        popupWhatsapp.focus();
        isValid = false;
      }
      if (!popupConsent.checked) {
        popupConsent.focus();
        isValid = false;
      }
      
      if (isValid) {
        const nombre = document.getElementById("popup-nombre").value.trim();
        const negocio = document.getElementById("popup-negocio").value.trim();
        const instagram = document.getElementById("popup-instagram").value.trim();
        const countryCode = popupCountryCodeSelect.value;
        const whatsapp = phoneVal;
        const mejora = selectedMejoraOption || "Imagen profesional";
        
        // 1. Construir enlace personalizado integrado
        const customMessage = CONFIG_ESTRATEGIA_VIVA.buildFormMessage(nombre, negocio, countryCode, whatsapp, instagram, mejora);
        const encodedMsg = encodeURIComponent(customMessage);
        const whatsAppLink = `https://api.whatsapp.com/send?phone=${CONFIG_ESTRATEGIA_VIVA.whatsappPhone.replace("+", "")}&text=${encodedMsg}`;
        
        // 2. Vincular enlace dinámico
        popupWhatsappSuccessCta.setAttribute("href", whatsAppLink);
        
        // 3. Configurar texto de éxito del popup
        popupSuccessDesc.innerHTML = `¡Excelente, <strong>${nombre}</strong>! Hemos registrado los datos de tu marca <strong>${negocio}</strong>.<br><br>Te contactaremos en menos de 24 horas. Sin embargo, para <strong>agilizar la sesión de asesoría hoy mismo</strong>, haz clic en el botón naranja inferior para chatear en directo por WhatsApp.`;
        
        // Enviar datos de prospecto a correos electrónicos en segundo plano
        sendLeadEmail(nombre, negocio, countryCode, whatsapp, instagram, mejora);
        
        goToStep(7);
        triggerConfettiExplosion(overlay);
      }
    });
  }
  
  function goToStep(step) {
    if (step < 1 || step > totalSteps) return;
    
    document.querySelectorAll(".step-panel").forEach(p => p.classList.remove("active"));
    
    const activePanel = document.querySelector(`.step-panel[data-step="${step}"]`);
    if (activePanel) activePanel.classList.add("active");
    
    currentStep = step;
    
    const percentage = ((currentStep - 1) / (totalSteps - 1)) * 100;
    const progressBar = document.getElementById("popup-progress-bar");
    if (progressBar) progressBar.style.width = `${percentage}%`;
  }
  
  function validateStep(step) {
    if (step === 1) return true;
    
    if (step === 2) {
      const nombreInput = document.getElementById("popup-nombre");
      if (!nombreInput.value.trim()) {
        nombreInput.style.borderBottomColor = "var(--brand-orange)";
        nombreInput.focus();
        return false;
      } else {
        nombreInput.style.borderBottomColor = "";
        return true;
      }
    }
    
    if (step === 3) {
      const negocioInput = document.getElementById("popup-negocio");
      if (!negocioInput.value.trim()) {
        negocioInput.style.borderBottomColor = "var(--brand-orange)";
        negocioInput.focus();
        return false;
      } else {
        negocioInput.style.borderBottomColor = "";
        return true;
      }
    }
    
    if (step === 4) return true;
    
    if (step === 5) {
      if (!selectedMejoraOption) {
        const tilesGrid = document.getElementById("mejora-tiles-container");
        tilesGrid.style.transform = "translateX(5px)";
        setTimeout(() => tilesGrid.style.transform = "translateX(-5px)", 80);
        setTimeout(() => tilesGrid.style.transform = "none", 160);
        return false;
      }
      return true;
    }
    
    return true;
  }
  
  function resetMultiStepForm() {
    currentStep = 1;
    selectedMejoraOption = "";
    
    optionTiles.forEach(t => t.classList.remove("selected"));
    
    document.getElementById("popup-nombre").value = "";
    document.getElementById("popup-negocio").value = "";
    document.getElementById("popup-instagram").value = "";
    document.getElementById("popup-whatsapp").value = "";
    document.getElementById("popup-consent").checked = false;
    
    goToStep(1);
  }
}

function openConversationalModalDirectToSuccess() {
  const overlay = document.getElementById("multistep-modal-overlay");
  if (!overlay) return;
  
  document.querySelectorAll(".step-panel").forEach(p => p.classList.remove("active"));
  
  const successPanel = document.querySelector(`.step-panel[data-step="7"]`);
  if (successPanel) successPanel.classList.add("active");
  
  const progressBar = document.getElementById("popup-progress-bar");
  if (progressBar) progressBar.style.width = "100%";
  
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
  
  triggerConfettiExplosion(overlay);
}

// Redundant MultiStep listener removed - successfully integrated in primary load callback

// --- 11. MODALES LEGALES Y CUMPLIMIENTO DE HABEAS DATA ---
function initLegalModals() {
  const privacyOverlay = document.getElementById("privacy-modal-overlay");
  const dataOverlay = document.getElementById("data-modal-overlay");
  
  const openPrivacyTriggers = document.querySelectorAll(".open-privacy-modal-trigger");
  const openDataTriggers = document.querySelectorAll(".open-data-modal-trigger");
  const closeTriggers = document.querySelectorAll(".close-legal-trigger");
  
  openPrivacyTriggers.forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      if (privacyOverlay) privacyOverlay.classList.add("active");
    });
  });
  
  openDataTriggers.forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      if (dataOverlay) dataOverlay.classList.add("active");
    });
  });
  
  closeTriggers.forEach(btn => {
    btn.addEventListener("click", () => {
      if (privacyOverlay) privacyOverlay.classList.remove("active");
      if (dataOverlay) dataOverlay.classList.remove("active");
    });
  });
  
  [privacyOverlay, dataOverlay].forEach(modal => {
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("active");
      });
    }
  });
}

// --- 12. BARRA STICKY CTA PARA DISPOSITIVOS MÓVILES ---
function initStickyMobileCTA() {
  const stickyBar = document.getElementById("mobile-sticky-cta-bar");
  if (!stickyBar) return;
  
  window.addEventListener("scroll", () => {
    if (window.scrollY > 250) {
      stickyBar.classList.add("visible");
    } else {
      stickyBar.classList.remove("visible");
    }
  });
}

// --- 13. MOTOR DE CONFETI DIGITAL EN JAVASCRIPT ---
function triggerConfettiExplosion(container) {
  const colors = ["#ff5c00", "#0b57d0", "#000000", "#eae5df", "#ff5c00", "#0b57d0"];
  const particleCount = 45;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "confetti-particle";
    
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const randomLeft = Math.random() * 100;
    const randomDelay = Math.random() * 0.7;
    const randomSize = Math.random() * 7 + 5;
    const randomShape = Math.random() > 0.5 ? "50%" : "2px";
    
    particle.style.backgroundColor = randomColor;
    particle.style.left = `${randomLeft}%`;
    particle.style.animationDelay = `${randomDelay}s`;
    particle.style.width = `${randomSize}px`;
    particle.style.height = `${randomSize}px`;
    particle.style.borderRadius = randomShape;
    
    container.appendChild(particle);
  }
}

function clearConfettiParticles() {
  const particles = document.querySelectorAll(".confetti-particle");
  particles.forEach(p => p.remove());
}

// --- 14. CONTADORES ESTADÍSTICOS DINÁMICOS CON INTERSECTIONOBSERVER ---
function initDynamicCounters() {
  const statNumbers = document.querySelectorAll(".stat-number");
  if (statNumbers.length === 0) return;

  const countUp = (element) => {
    const target = parseFloat(element.getAttribute("data-target"));
    const decimals = parseInt(element.getAttribute("data-decimals")) || 0;
    const prefix = element.getAttribute("data-prefix") || "";
    const suffix = element.getAttribute("data-suffix") || "";
    const duration = 2000; // 2 seconds animation duration
    const startTime = performance.now();

    const updateCount = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // easeOutQuad easing function (starts fast, slows down at the end for high premium feeling)
      const easeProgress = progress * (2 - progress);
      const currentValue = easeProgress * target;

      element.textContent = `${prefix}${currentValue.toFixed(decimals)}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        element.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      }
    };

    requestAnimationFrame(updateCount);
  };

  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        countUp(element);
        observer.unobserve(element); // animate only once
      }
    });
  }, observerOptions);

  statNumbers.forEach(num => observer.observe(num));
}
