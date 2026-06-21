const BOT_TOKEN = "8826898802:AAFyZv1tIdevzsKmZzBGHuVrzEIbJQb8Vp4";
const CHAT_ID = "5518955223";

// ==========================================================================
// 1. LOADER
// ==========================================================================

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    setTimeout(() => {
        loader.classList.add("hidden");
    }, 1000);
});

// ==========================================================================
// 2. SCROLL PROGRESS BAR
// ==========================================================================

window.addEventListener("scroll", () => {
    const progressBar = document.getElementById("progressBar");
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + "%";
});

// ==========================================================================
// 3. BACK TO TOP
// ==========================================================================

window.addEventListener("scroll", () => {
    const backToTop = document.getElementById("backToTop");
    if (window.scrollY > 500) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// ==========================================================================
// 4. DARK/LIGHT THEME
// ==========================================================================

function toggleTheme() {
    const html = document.documentElement;
    const icon = document.getElementById("themeIcon");
    const currentTheme = html.getAttribute("data-theme");

    if (currentTheme === "light") {
        html.removeAttribute("data-theme");
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
        localStorage.setItem("theme", "dark");
    } else {
        html.setAttribute("data-theme", "light");
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
        localStorage.setItem("theme", "light");
    }
}

// Sahifa yuklanganda theme ni tiklash
window.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("theme");
    const icon = document.getElementById("themeIcon");
    if (savedTheme === "light") {
        document.documentElement.setAttribute("data-theme", "light");
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    }
});

// ==========================================================================
// 5. SAHIFA NAVIGATSIYA
// ==========================================================================

function showPage(pageId) {
    let pages = document.querySelectorAll(".page");
    pages.forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    let navLinks = document.querySelectorAll(".nav-links a");
    navLinks.forEach(link => {
        link.classList.remove("active");
    });

    const activeNav = document.getElementById("nav-" + pageId);
    if (activeNav) activeNav.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    document.getElementById("navLinks").classList.remove("active");

    // AOS animatsiyalarini qayta ishga tushirish
    if (typeof AOS !== "undefined") {
        AOS.refresh();
    }
}

function goHome() {
    showPage("home");
}

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

// ==========================================================================
// 6. HEADER SCROLL EFFEKT
// ==========================================================================

window.addEventListener("scroll", () => {
    let header = document.querySelector("header");
    if (window.scrollY > 50) {
        header.style.background = "rgba(0,0,0,.35)";
    } else {
        header.style.background = "rgba(0,0,0,.15)";
    }
});

// ==========================================================================
// 7. TYPEWRITER EFFEKT
// ==========================================================================

const typewriterText = "Sun'iy Intellekt Bilan UX Optimallashtirish";
const typewriterElement = document.getElementById("typewriter");
let typewriterIndex = 0;

function typeWriter() {
    if (typewriterElement && typewriterIndex < typewriterText.length) {
        typewriterElement.textContent += typewriterText.charAt(typewriterIndex);
        typewriterIndex++;
        setTimeout(typeWriter, 80);
    }
}

// Sahifa yuklanganda typewriter ishga tushsin
window.addEventListener("load", () => {
    setTimeout(typeWriter, 1500);
});

// ==========================================================================
// 8. COUNTER ANIMATSIYA
// ==========================================================================

function animateCounters() {
    const counters = document.querySelectorAll(".counter");
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute("data-target"));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    });
}

// Home sahifasi ko'rinanda counter ishga tushsin
const homeObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.target.classList.contains("active")) {
            animateCounters();
        }
    });
});

const homeSection = document.getElementById("home");
if (homeSection) {
    homeObserver.observe(homeSection, { attributes: true, attributeFilter: ["class"] });
}

// Sahifa yuklanganda ham counter ishga tushsin
window.addEventListener("load", () => {
    setTimeout(animateCounters, 2000);
});

// ==========================================================================
// 9. TESTIMONIALS SLIDER
// ==========================================================================

let currentTestimonial = 0;
const testimonials = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");

function showTestimonial(index) {
    testimonials.forEach((t, i) => {
        t.classList.remove("active");
        dots[i].classList.remove("active");
    });
    testimonials[index].classList.add("active");
    dots[index].classList.add("active");
    currentTestimonial = index;
}

// Avtomatik slayd (har 5 soniyada)
setInterval(() => {
    if (testimonials.length > 0) {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }
}, 5000);

// ==========================================================================
// 10. FAQ ACCORDION
// ==========================================================================

function toggleFaq(element) {
    const faqItem = element.parentElement;
    const allFaqItems = document.querySelectorAll(".faq-item");

    allFaqItems.forEach(item => {
        if (item !== faqItem) {
            item.classList.remove("active");
        }
    });

    faqItem.classList.toggle("active");
}

// ==========================================================================
// 11. ALOQA FORMASI - TELEGRAM BOT
// ==========================================================================

const contactForm = document.getElementById("contactForm");
const formResult = document.getElementById("formResult");

if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        if (BOT_TOKEN === "SIZNING_BOT_TOKENINGIZ" || CHAT_ID === "SIZNING_CHAT_ID_INGIZ") {
            showFormResult("error", "⚠️ Iltimos, script.js faylida BOT_TOKEN va CHAT_ID ni sozlang!");
            return;
        }

        const submitBtn = contactForm.querySelector(".submit-btn");
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Yuborilmoqda...';
        submitBtn.disabled = true;

        const name = document.getElementById("formName").value.trim();
        const email = document.getElementById("formEmail").value.trim();
        const message = document.getElementById("formMessage").value.trim();

        const telegramMessage = `
📨 <b>Yangi xabar!</b>

👤 <b>Ism:</b> ${escapeHtml(name)}
📧 <b>Email:</b> ${escapeHtml(email)}
💬 <b>Xabar:</b>
${escapeHtml(message)}

🕐 <b>Sana:</b> ${new Date().toLocaleString("uz-UZ")}
        `.trim();

        try {
            const response = await fetch(
                `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        chat_id: CHAT_ID,
                        text: telegramMessage,
                        parse_mode: "HTML",
                    }),
                }
            );

            const data = await response.json();

            if (data.ok) {
                showFormResult("success", "✅ Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.");
                contactForm.reset();
            } else {
                console.error("Telegram API error:", data);
                showFormResult("error", "❌ Xabar yuborishda xatolik. Bot token va Chat ID ni tekshiring.");
            }
        } catch (error) {
            console.error("Network error:", error);
            showFormResult("error", "❌ Internet ulanishi xatoligi. Qaytadan urinib ko'ring.");
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function showFormResult(type, message) {
    if (!formResult) return;

    formResult.className = "form-result " + type;
    formResult.innerHTML = message;
    formResult.style.display = "block";

    setTimeout(() => {
        formResult.style.display = "none";
    }, 5000);
}

// ==========================================================================
// 12. NEWSLETTER FORMA
// ==========================================================================

const newsletterForm = document.getElementById("newsletterForm");
const newsletterResult = document.getElementById("newsletterResult");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const email = document.getElementById("newsletterEmail").value.trim();

        if (BOT_TOKEN === "SIZNING_BOT_TOKENINGIZ" || CHAT_ID === "SIZNING_CHAT_ID_INGIZ") {
            showNewsletterResult("error", "⚠️ Newsletter sozlanmagan.");
            return;
        }

        const message = `
📰 <b>Yangi obuna!</b>

📧 <b>Email:</b> ${escapeHtml(email)}
🕐 <b>Sana:</b> ${new Date().toLocaleString("uz-UZ")}
        `.trim();

        try {
            const response = await fetch(
                `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        chat_id: CHAT_ID,
                        text: message,
                        parse_mode: "HTML",
                    }),
                }
            );

            const data = await response.json();

            if (data.ok) {
                showNewsletterResult("success", "✅ Obuna muvaffaqiyatli!");
                newsletterForm.reset();
            } else {
                showNewsletterResult("error", "❌ Xatolik yuz berdi.");
            }
        } catch (error) {
            showNewsletterResult("error", "❌ Internet xatoligi.");
        }
    });
}

function showNewsletterResult(type, message) {
    if (!newsletterResult) return;
    newsletterResult.className = "form-result " + type;
    newsletterResult.innerHTML = message;
    newsletterResult.style.display = "block";
    setTimeout(() => {
        newsletterResult.style.display = "none";
    }, 5000);
}

// ==========================================================================
// 13. COOKIE BANNER
// ==========================================================================

function acceptCookies() {
    const banner = document.getElementById("cookieBanner");
    banner.classList.add("hidden");
    localStorage.setItem("cookiesAccepted", "true");
}

// Sahifa yuklanganda cookie banner tekshirish
window.addEventListener("DOMContentLoaded", () => {
    const cookiesAccepted = localStorage.getItem("cookiesAccepted");
    if (cookiesAccepted) {
        document.getElementById("cookieBanner").classList.add("hidden");
    }
});

// ==========================================================================
// 14. AOS INIT (Animatsiyalar)
// ==========================================================================

if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 800,
        easing: "ease-in-out",
        once: true,
        offset: 100,
    });
}

// ==========================================================================
// 15. PARTICLES.JS INIT
// ==========================================================================

if (typeof particlesJS !== "undefined") {
    particlesJS("particles-js", {
        particles: {
            number: { value: 60, density: { enable: true, value_area: 800 } },
            color: { value: "#ffffff" },
            shape: { type: "circle" },
            opacity: { value: 0.3, random: true },
            size: { value: 3, random: true },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#ffffff",
                opacity: 0.1,
                width: 1,
            },
            move: {
                enable: true,
                speed: 1,
                direction: "none",
                random: true,
                straight: false,
                out_mode: "out",
            },
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "grab" },
                onclick: { enable: true, mode: "push" },
                resize: true,
            },
            modes: {
                grab: { distance: 140, line_linked: { opacity: 0.3 } },
                push: { particles_nb: 4 },
            },
        },
        retina_detect: true,
    });
}