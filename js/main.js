/* 
 ==================================================
  SANJOY BANDYOPADHYAY - PORTFOLIO WEBSITE
  INTERACTIVE JAVASCRIPT & APPLE GLASS FUNCTIONS
 ==================================================
*/

// Configuration Details
const CONTACT_CONFIG = {
  whatsappNumber: "919433524734", // Format: CountryCode + Number (No spaces/special characters)
  phoneNumber: "+91-9433524734",
  emailAddress: "sanjoylic92@gmail.com",
  officeAddress: "Kolkata, West Bengal, India"
};

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initScrollAnimations();
  initCalculators();
  initContactForms();
  updateContactInfo();
  initTiltEffect();
  initInteractiveBlobs();
});

/* ==================================================
   1. DYNAMIC CONTACT CONFIG INTEGRATION
   ================================================== */
function updateContactInfo() {
  const whatsappLinks = document.querySelectorAll(".whatsapp-link");
  whatsappLinks.forEach(link => {
    link.href = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=Hi%20Sanjoy,%20I%27d%20like%20to%20consult%20regarding%20financial%20planning.`;
  });

  const callLinks = document.querySelectorAll(".phone-link");
  callLinks.forEach(link => {
    link.href = `tel:${CONTACT_CONFIG.whatsappNumber}`;
  });

  const emailLinks = document.querySelectorAll(".email-link");
  emailLinks.forEach(link => {
    link.href = `mailto:${CONTACT_CONFIG.emailAddress}?subject=Financial%20Consultation%20Request`;
  });
}

/* ==================================================
   2. APPLE-LIKE 3D TILT & LIQUID GLARE EFFECT
   ================================================== */
function initTiltEffect() {
  const cards = document.querySelectorAll(".service-card, .image-frame-wrap, .contact-form-panel, .calc-results");
  
  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // Mouse position X within element
      const y = e.clientY - rect.top;  // Mouse position Y within element
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate rotation angles based on mouse distance from center
      const rotateX = ((centerY - y) / centerY) * 6; // Max 6 degrees rotation
      const rotateY = ((x - centerX) / centerX) * 6;
      
      // Apply 3D transform rotation
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
      
      // Calculate reflection gradient position
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.0) 70%), var(--bg-secondary)`;
    });
    
    card.addEventListener("mouseleave", () => {
      // Smoothly reset transformations
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
      card.style.background = ""; // Reset gradient back to CSS definition
      card.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), background 0.5s ease";
    });

    card.addEventListener("mouseenter", () => {
      card.style.transition = "none"; // Disable transitions during move for high response rate
    });
  });
}

/* ==================================================
   3. STICKY HEADER & MOBILE MENU NAV
   ================================================== */
function initNavigation() {
  const header = document.querySelector(".header");
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  const navItems = document.querySelectorAll(".nav-item");

  // Sticky header on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
    updateActiveNavLink();
  });

  // Mobile menu toggle
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  // Close mobile menu on clicking links
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });

  function updateActiveNavLink() {
    let scrollPos = window.scrollY + 200;
    const sections = document.querySelectorAll("section[id], header[id]");
    
    sections.forEach(sec => {
      let top = sec.offsetTop;
      let height = sec.offsetHeight;
      let id = sec.getAttribute("id");
      
      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach(item => {
          item.classList.remove("active");
          if (item.querySelector("a").getAttribute("href") === `#${id}`) {
            item.classList.add("active");
          }
        });
      }
    });
  }
}

/* ==================================================
   4. SCROLL REVEAL (INTERSECTION OBSERVER)
   ================================================== */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -40px 0px"
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
}

/* ==================================================
   5. FINANCIAL CALCULATORS LOGIC
   ================================================== */
function initCalculators() {
  const tabButtons = document.querySelectorAll(".calc-tab-btn");
  const calcCards = document.querySelectorAll(".calc-card");

  // Tab switching
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      tabButtons.forEach(b => b.classList.remove("active"));
      calcCards.forEach(c => c.classList.remove("active"));

      btn.classList.add("active");
      const targetCalc = btn.dataset.calc;
      document.getElementById(`${targetCalc}-calc`).classList.add("active");
    });
  });

  setupHlvCalculator();
  setupSipCalculator();
  setupRetirementCalculator();
}

// 5a. Human Life Value (HLV) Calculator
function setupHlvCalculator() {
  const incomeSlider = document.getElementById("hlv-income");
  const ageSlider = document.getElementById("hlv-age");
  const retireSlider = document.getElementById("hlv-retire");
  
  const incomeDisp = document.getElementById("hlv-income-val");
  const ageDisp = document.getElementById("hlv-age-val");
  const retireDisp = document.getElementById("hlv-retire-val");
  const resultDisp = document.getElementById("hlv-result");

  function calculateHlv() {
    const annualIncome = parseFloat(incomeSlider.value) * 100000;
    const age = parseInt(ageSlider.value);
    const retireAge = parseInt(retireSlider.value);
    
    incomeDisp.textContent = `₹${incomeSlider.value} Lakhs`;
    ageDisp.textContent = `${age} Yrs`;
    retireDisp.textContent = `${retireAge} Yrs`;

    if (retireAge <= age) {
      resultDisp.textContent = "Invalid Config";
      return;
    }

    const workingYears = retireAge - age;
    const supportIncome = annualIncome * 0.70;
    const hlv = supportIncome * workingYears;

    resultDisp.textContent = formatToIndianCurrency(hlv);
    
    // Apple micro-scale animation when value changes
    triggerScaleAnimation(resultDisp);
  }

  incomeSlider.addEventListener("input", calculateHlv);
  ageSlider.addEventListener("input", () => {
    if (parseInt(retireSlider.value) <= parseInt(ageSlider.value)) {
      retireSlider.value = parseInt(ageSlider.value) + 5;
    }
    retireSlider.min = parseInt(ageSlider.value) + 1;
    calculateHlv();
  });
  retireSlider.addEventListener("input", calculateHlv);

  calculateHlv();
}

// 5b. Mutual Fund SIP Calculator
function setupSipCalculator() {
  const investSlider = document.getElementById("sip-invest");
  const returnSlider = document.getElementById("sip-return");
  const periodSlider = document.getElementById("sip-period");

  const investDisp = document.getElementById("sip-invest-val");
  const returnDisp = document.getElementById("sip-return-val");
  const periodDisp = document.getElementById("sip-period-val");

  const amountResult = document.getElementById("sip-total-amount");
  const wealthResult = document.getElementById("sip-wealth-gained");
  const totalValueResult = document.getElementById("sip-total-value");

  function calculateSip() {
    const P = parseFloat(investSlider.value);
    const i = parseFloat(returnSlider.value);
    const n = parseInt(periodSlider.value);

    investDisp.textContent = `₹${formatNumberWithCommas(P)}`;
    returnDisp.textContent = `${i}%`;
    periodDisp.textContent = `${n} Yrs`;

    const r = (i / 12) / 100;
    const N = n * 12;

    const totalInvested = P * N;
    let totalValue = 0;
    
    if (r > 0) {
      totalValue = P * ((Math.pow(1 + r, N) - 1) / r) * (1 + r);
    } else {
      totalValue = totalInvested;
    }

    const wealthGained = totalValue - totalInvested;

    amountResult.textContent = formatToIndianCurrency(totalInvested);
    wealthResult.textContent = formatToIndianCurrency(wealthGained);
    totalValueResult.textContent = formatToIndianCurrency(totalValue);
    
    triggerScaleAnimation(totalValueResult);
  }

  investSlider.addEventListener("input", calculateSip);
  returnSlider.addEventListener("input", calculateSip);
  periodSlider.addEventListener("input", calculateSip);

  calculateSip();
}

// 5c. Retirement Corpus Calculator
function setupRetirementCalculator() {
  const expensesSlider = document.getElementById("ret-expenses");
  const ageSlider = document.getElementById("ret-age");
  const retireSlider = document.getElementById("ret-retire");

  const expensesDisp = document.getElementById("ret-expenses-val");
  const ageDisp = document.getElementById("ret-age-val");
  const retireDisp = document.getElementById("ret-retire-val");

  const corpusResult = document.getElementById("ret-corpus-val");
  const futExpResult = document.getElementById("ret-future-expense");
  const yrsResult = document.getElementById("ret-years-span");

  function calculateRetirement() {
    const currentExpense = parseFloat(expensesSlider.value) * 1000;
    const age = parseInt(ageSlider.value);
    const retireAge = parseInt(retireSlider.value);
    const lifeExpectancy = 80;

    expensesDisp.textContent = `₹${formatNumberWithCommas(currentExpense)}`;
    ageDisp.textContent = `${age} Yrs`;
    retireDisp.textContent = `${retireAge} Yrs`;

    if (retireAge <= age) {
      corpusResult.textContent = "Invalid Config";
      return;
    }

    const workingYears = retireAge - age;
    const retirementYears = lifeExpectancy - retireAge;
    yrsResult.textContent = `${retirementYears} Years`;

    const inflation = 0.06;
    const futureExpense = currentExpense * Math.pow(1 + inflation, workingYears);
    const annualFutureExpense = futureExpense * 12;

    futExpResult.textContent = `₹${formatNumberWithCommas(Math.round(futureExpense))}/mo`;

    const postRetReturn = 0.08;
    const netRealReturn = (1 + postRetReturn) / (1 + inflation) - 1;

    let corpus = 0;
    if (netRealReturn > 0) {
      corpus = annualFutureExpense * ((1 - Math.pow(1 + netRealReturn, -retirementYears)) / netRealReturn);
    } else {
      corpus = annualFutureExpense * retirementYears;
    }

    corpusResult.textContent = formatToIndianCurrency(corpus);
    triggerScaleAnimation(corpusResult);
  }

  expensesSlider.addEventListener("input", calculateRetirement);
  ageSlider.addEventListener("input", () => {
    if (parseInt(retireSlider.value) <= parseInt(ageSlider.value)) {
      retireSlider.value = parseInt(ageSlider.value) + 5;
    }
    retireSlider.min = parseInt(ageSlider.value) + 1;
    calculateRetirement();
  });
  retireSlider.addEventListener("input", calculateRetirement);

  calculateRetirement();
}

// Micro scale animation helper for numbers
function triggerScaleAnimation(element) {
  element.style.transform = "scale(1.04)";
  setTimeout(() => {
    element.style.transform = "scale(1)";
  }, 150);
}

/* ==================================================
   6. CONTACT FORM & WHATSAPP REDIRECTION
   ================================================== */
function initContactForms() {
  const contactForm = document.getElementById("portfolio-contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const name = document.getElementById("contact-name").value;
      const phone = document.getElementById("contact-phone").value;
      const email = document.getElementById("contact-email").value;
      const service = document.getElementById("contact-service").value;
      const message = document.getElementById("contact-message").value;

      // Compile message for WhatsApp
      const waMessage = `Hello Sanjoy Bandyopadhyay,\nI visited your portfolio website and would like to book a consultation.\n\n` + 
                        `*Name:* ${name}\n` + 
                        `*Phone:* ${phone}\n` + 
                        `*Email:* ${email}\n` + 
                        `*Service:* ${service}\n` + 
                        `*Details:* ${message}`;

      const encodedMessage = encodeURIComponent(waMessage);
      const whatsappURL = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodedMessage}`;
      
      window.open(whatsappURL, "_blank");
      
      contactForm.reset();
      alert("Redirecting to WhatsApp to submit your consultation request! Thank you.");
    });
  }
}

/* ==================================================
   7. CURRENCY FORMATTING HELPERS
   ================================================== */
function formatToIndianCurrency(num) {
  num = Math.round(num);
  let str = num.toString();
  let lastThree = str.substring(str.length - 3);
  let otherNumbers = str.substring(0, str.length - 3);
  if (otherNumbers !== '') {
    lastThree = ',' + lastThree;
  }
  let res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
  return `₹${res}`;
}

function formatNumberWithCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/* ==================================================
   8. INTERACTIVE ABSTRACT BLOBS (GOOGLE PIXEL EFFECT)
   ================================================== */
function initInteractiveBlobs() {
  const blobs = document.querySelectorAll(".blob");
  if (blobs.length === 0) return;

  // Track mouse movements to subtly shift the background blobs
  window.addEventListener("mousemove", (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    // Calculate relative movement from center
    const xOffset = (mouseX / window.innerWidth - 0.5) * 80; // max 40px shift left/right
    const yOffset = (mouseY / window.innerHeight - 0.5) * 80;
    
    blobs.forEach((blob, index) => {
      // Use index to create a slight parallax/varying effect per blob
      const factor = (index + 1) * 0.35;
      blob.style.transform = `translate(${xOffset * factor}px, ${yOffset * factor}px)`;
    });
  });
}
