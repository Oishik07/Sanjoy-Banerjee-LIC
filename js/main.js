document.addEventListener("DOMContentLoaded", () => {
    // Mobile Menu
    const menuBtn = document.querySelector(".mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    
    menuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");
    });
    
    mobileMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
        });
    });

    // Navbar Scroll Effect
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Throttled Interactive Blobs (Fixes Scroll Jerks)
    const blobs = [
        document.querySelector('.blob-1'),
        document.querySelector('.blob-2'),
        document.querySelector('.blob-3'),
        document.querySelector('.blob-4')
    ];
    
    let isTicking = false;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        if (!isTicking) {
            window.requestAnimationFrame(() => {
                const xOffset = (mouseX - window.innerWidth / 2) * 0.02;
                const yOffset = (mouseY - window.innerHeight / 2) * 0.02;

                blobs[0].style.transform = `translate(${xOffset}px, ${yOffset}px)`;
                blobs[1].style.transform = `translate(${xOffset * 1.2}px, ${yOffset * 1.2}px)`;
                blobs[2].style.transform = `translate(${xOffset * -0.4}px, ${yOffset * -0.4}px)`;
                blobs[3].style.transform = `translate(${xOffset * -0.8}px, ${yOffset * -0.8}px)`;
                
                isTicking = false;
            });
            isTicking = true;
        }
    }, { passive: true });

    // 3D Tilt Effect (Throttled for Performance)
    const tiltElements = document.querySelectorAll('.tilt-element');
    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            if (!isTicking) {
                window.requestAnimationFrame(() => {
                    const rect = el.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    
                    const xPct = x / rect.width - 0.5;
                    const yPct = y / rect.height - 0.5;
                    
                    el.style.transform = `perspective(1000px) rotateY(${xPct * 10}deg) rotateX(${yPct * -10}deg) scale3d(1.02, 1.02, 1.02)`;
                    isTicking = false;
                });
                isTicking = true;
            }
        }, { passive: true });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg) scale3d(1, 1, 1)`;
        });
    });

    // Formatter
    const formatCurrency = (num) => {
        num = Math.round(num);
        let str = num.toString();
        let lastThree = str.substring(str.length - 3);
        let otherNumbers = str.substring(0, str.length - 3);
        if (otherNumbers !== '') lastThree = ',' + lastThree;
        return '₹' + otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
    };
    const formatCommas = (x) => x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    // Calculators Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const calcPanels = document.querySelectorAll('.calc-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            calcPanels.forEach(p => p.style.display = 'none');
            
            btn.classList.add('active');
            document.getElementById(`calc-${btn.dataset.tab}`).style.display = 'block';
            document.getElementById(`calc-${btn.dataset.tab}`).classList.add('active');
        });
    });

    // SIP
    const sipInvest = document.getElementById('sip-invest');
    const sipReturn = document.getElementById('sip-return');
    const sipPeriod = document.getElementById('sip-period');

    const updateSIP = () => {
        document.getElementById('sip-invest-val').innerText = '₹' + formatCommas(sipInvest.value);
        document.getElementById('sip-return-val').innerText = sipReturn.value + '%';
        document.getElementById('sip-period-val').innerText = sipPeriod.value + ' Yrs';

        const P = parseFloat(sipInvest.value);
        const i = parseFloat(sipReturn.value);
        const n = parseFloat(sipPeriod.value);
        const r = (i / 12) / 100;
        const N = n * 12;

        const totalInvested = P * N;
        let totalValue = r > 0 ? P * ((Math.pow(1 + r, N) - 1) / r) * (1 + r) : totalInvested;
        const wealthGained = totalValue - totalInvested;

        document.getElementById('sip-total-value').innerText = formatCurrency(totalValue);
        document.getElementById('sip-total-invested').innerText = formatCurrency(totalInvested);
        document.getElementById('sip-wealth-gained').innerText = '+' + formatCurrency(wealthGained);
    };

    [sipInvest, sipReturn, sipPeriod].forEach(el => el.addEventListener('input', updateSIP));
    updateSIP();

    // HLV
    const hlvIncome = document.getElementById('hlv-income');
    const hlvAge = document.getElementById('hlv-age');
    const hlvRetire = document.getElementById('hlv-retire');

    const updateHLV = () => {
        document.getElementById('hlv-income-val').innerText = '₹' + hlvIncome.value + ' Lakhs';
        document.getElementById('hlv-age-val').innerText = hlvAge.value + ' Yrs';
        document.getElementById('hlv-retire-val').innerText = hlvRetire.value + ' Yrs';

        const annualIncome = parseFloat(hlvIncome.value) * 100000;
        const age = parseInt(hlvAge.value);
        const retire = parseInt(hlvRetire.value);
        
        if (retire <= age) {
            hlvRetire.value = age + 5;
        }

        const workingYears = Math.max(0, parseInt(hlvRetire.value) - parseInt(hlvAge.value));
        const supportIncome = annualIncome * 0.70;
        const hlv = supportIncome * workingYears;

        document.getElementById('hlv-total-value').innerText = workingYears > 0 ? formatCurrency(hlv) : "Invalid Config";
    };

    [hlvIncome, hlvAge, hlvRetire].forEach(el => el.addEventListener('input', updateHLV));
    updateHLV();

    // Contact Form WhatsApp Redirection
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('form-name').value;
        const phone = document.getElementById('form-phone').value;
        const email = document.getElementById('form-email').value;
        const service = document.getElementById('form-service').value;
        const msg = document.getElementById('form-message').value;

        const waMessage = `Hello Sanjoy Bandyopadhyay,\nI visited your portfolio website and would like to book a consultation.\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Email:* ${email}\n*Service:* ${service}\n*Details:* ${msg}`;
        const encodedMessage = encodeURIComponent(waMessage);
        window.open(`https://wa.me/919433524734?text=${encodedMessage}`, "_blank");
    });

    // Apple Style Range Slider Gradients
    const updateRangeGradient = (input) => {
        const val = (input.value - input.min) / (input.max - input.min) * 100;
        input.style.background = `linear-gradient(to right, rgba(0, 113, 227, 0.8) ${val}%, rgba(0, 0, 0, 0.1) ${val}%)`;
    };
    document.querySelectorAll('input[type="range"]').forEach(input => {
        input.addEventListener('input', () => updateRangeGradient(input));
        updateRangeGradient(input); // init
    });
});
