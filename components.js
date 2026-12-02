/* ===== ENT CLINIC — SHARED COMPONENTS ===== */
'use strict';

/* ─── FontAwesome Monochrome Icons ──────────────────────────── */
const fa = (cls) => `<i class="${cls}" aria-hidden="true"></i>`;

const ICONS = {
    sun: fa('fa-regular fa-sun'),
    moon: fa('fa-regular fa-moon'),
    rtl: fa('fa-solid fa-right-left'),
    menu: fa('fa-solid fa-bars'),
    x: fa('fa-solid fa-xmark'),
    arrowRight: fa('fa-solid fa-arrow-right'),
    arrowUp: fa('fa-solid fa-chevron-up'),
    calendar: fa('fa-regular fa-calendar'),
    eye: fa('fa-regular fa-eye'),
    eyeOff: fa('fa-regular fa-eye-slash'),
    checkCircle: fa('fa-regular fa-circle-check'),
    facebook: fa('fa-brands fa-facebook-f'),
    instagram: fa('fa-brands fa-instagram'),
    linkedin: fa('fa-brands fa-linkedin-in'),
    youtube: fa('fa-brands fa-youtube'),
};

/* ─── Geometric Brand Logo SVG (No Text Inside Graphic) ───── */
const LOGO_SVG = `<svg width="42" height="42" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
        <linearGradient id="ent-logo-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0EA5E9"/>
            <stop offset="50%" stop-color="#0284C7"/>
            <stop offset="100%" stop-color="#0369A1"/>
        </linearGradient>
    </defs>
    <rect x="8" y="8" width="84" height="84" rx="24" fill="url(#ent-logo-bg)"/>
    <rect x="14" y="14" width="72" height="72" rx="19" stroke="#FFFFFF" stroke-opacity="0.28" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="24" stroke="#FFFFFF" stroke-width="3" stroke-opacity="0.35"/>
    <path d="M28 50 L36 50 L41 34 L47 66 L53 26 L59 62 L64 44 L68 50 L74 50" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="50" cy="18" r="3" fill="#FFFFFF" fill-opacity="0.9"/>
</svg>`;

/* ─── Social Login Provider Logos (Official Marks) ───────── */
const GOOGLE_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>`;

const APPLE_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>`;

const FACEBOOK_LOGIN_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`;

/* ─── Theme & Text Direction Initialization ───────────────── */
(function initThemeDir() {
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('ent_theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) html.classList.add('dark');
    if (localStorage.getItem('ent_dir') === 'rtl') html.setAttribute('dir', 'rtl');
})();

function toggleTheme(e) {
    if (e && e.stopPropagation) e.stopPropagation();
    const html = document.documentElement;
    html.classList.toggle('dark');
    localStorage.setItem('ent_theme', html.classList.contains('dark') ? 'dark' : 'light');
    document.querySelectorAll('.theme-icon-wrap').forEach(updateThemeIcon);
}

function updateThemeIcon(el) {
    if (!el) return;
    const isDark = document.documentElement.classList.contains('dark');
    el.innerHTML = isDark ? ICONS.sun : ICONS.moon;
}

function toggleDir(e) {
    if (e && e.stopPropagation) e.stopPropagation();
    const html = document.documentElement;
    const isRTL = html.getAttribute('dir') === 'rtl';
    const nextDir = isRTL ? 'ltr' : 'rtl';
    html.setAttribute('dir', nextDir);
    localStorage.setItem('ent_dir', nextDir);
    document.querySelectorAll('.dir-icon-wrap').forEach(el => {
        el.innerHTML = ICONS.rtl;
        const btn = el.closest('button');
        if (btn) btn.setAttribute('title', nextDir === 'rtl' ? 'Switch to LTR' : 'Switch to RTL');
    });
}

function togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    const iconWrap = (btn && btn.querySelector) ? (btn.querySelector('.pw-icon') || btn) : btn;
    if (iconWrap) {
        iconWrap.innerHTML = isPassword ? ICONS.eyeOff : ICONS.eye;
    }
}

function initAuthPage() {
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('ent_theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) html.classList.add('dark');
    if (localStorage.getItem('ent_dir') === 'rtl') html.setAttribute('dir', 'rtl');

    document.querySelectorAll('.theme-icon-wrap').forEach(updateThemeIcon);
    document.querySelectorAll('.dir-icon-wrap').forEach(el => {
        el.innerHTML = ICONS.rtl;
        const btn = el.closest('button');
        if (btn) btn.setAttribute('title', html.getAttribute('dir') === 'rtl' ? 'Switch to LTR' : 'Switch to RTL');
    });
}

/* ─── Shared Navbar ───────────────────────────────────────── */
function buildNavbar() {
    const el = document.getElementById('navbar-placeholder');
    if (!el) return;
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    const links = [
        { href: 'index.html', label: 'Home' },
        { href: 'home2.html', label: 'Home 2' },
        { href: 'about.html', label: 'About' },
        { href: 'services.html', label: 'Services' },
        { href: 'doctors.html', label: 'Doctors' },
        { href: 'contact.html', label: 'Contact' },
    ];

    const isDark = document.documentElement.classList.contains('dark');
    const isRTL = document.documentElement.getAttribute('dir') === 'rtl';

    const navLinksHTML = links.map(l => {
        const isActive = currentPage === l.href || (currentPage === '' && l.href === 'index.html');
        return `<a href="${l.href}" class="nav-link ${isActive ? 'active' : ''}">${l.label}</a>`;
    }).join('');

    const mobileLinksHTML = links.map(l => {
        const isActive = currentPage === l.href || (currentPage === '' && l.href === 'index.html');
        return `<a href="${l.href}" class="mob-link ${isActive ? 'active' : ''}">${l.label}</a>`;
    }).join('');

    const nav = document.createElement('div');
    nav.innerHTML = `
    <header class="navbar" id="navbar">
        <div class="nav-inner">
            <a href="index.html" class="nav-logo" aria-label="ENT Clinic Home">
                ${LOGO_SVG}
                <div class="nav-logo-text">
                    <span class="brand-top">ENT</span>
                    <span class="brand-bottom">Clinic</span>
                </div>
            </a>

            <nav class="nav-links" aria-label="Primary Navigation">
                ${navLinksHTML}
            </nav>

            <div class="nav-actions">
                <button type="button" onclick="toggleDir(event)" class="nav-icon-btn" title="${isRTL ? 'Switch to LTR' : 'Switch to RTL'}" aria-label="Toggle text direction">
                    <span class="dir-icon-wrap">${ICONS.rtl}</span>
                </button>
                <button type="button" onclick="toggleTheme(event)" class="nav-icon-btn" title="Toggle Theme" aria-label="Toggle dark mode">
                    <span class="theme-icon-wrap">${isDark ? ICONS.sun : ICONS.moon}</span>
                </button>
                <a href="login.html" class="btn btn-secondary btn-sm nav-signin-btn">Sign In</a>
                <a href="book-visit.html" class="btn btn-primary btn-sm nav-cta-btn">
                    ${ICONS.calendar}
                    <span>Book Visit</span>
                </a>
                <button type="button" class="mobile-menu-btn" onclick="toggleMobileMenu(event)" aria-label="Open navigation menu" aria-expanded="false">
                    <span class="mobile-menu-icon">${ICONS.menu}</span>
                </button>
            </div>
        </div>

        <div class="mobile-backdrop" id="mobile-backdrop" onclick="toggleMobileMenu(event)"></div>

        <div class="mobile-menu" id="mobile-menu" aria-label="Mobile Navigation">
            ${mobileLinksHTML}
            <div class="mob-actions">
                <a href="book-visit.html" class="btn btn-primary w-full">
                    ${ICONS.calendar} <span>Book Visit</span>
                </a>
                <a href="login.html" class="btn btn-secondary w-full">Sign In</a>
            </div>
            <div class="mob-toggles">
                <button type="button" onclick="toggleDir(event)" class="nav-icon-btn" title="${isRTL ? 'Switch to LTR' : 'Switch to RTL'}" aria-label="Toggle text direction">
                    <span class="dir-icon-wrap">${ICONS.rtl}</span>
                </button>
                <button type="button" onclick="toggleTheme(event)" class="nav-icon-btn" title="Toggle Theme" aria-label="Toggle dark mode">
                    <span class="theme-icon-wrap">${isDark ? ICONS.sun : ICONS.moon}</span>
                </button>
            </div>
        </div>
    </header>
    <div class="navbar-spacer"></div>`;

    nav.querySelectorAll('.mob-link, .mob-actions a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    el.replaceWith(nav);
}

function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const backdrop = document.getElementById('mobile-backdrop');
    const btn = document.querySelector('.mobile-menu-btn');
    if (menu) menu.classList.remove('open');
    if (backdrop) backdrop.classList.remove('open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    document.querySelectorAll('.mobile-menu-icon').forEach(icon => icon.innerHTML = ICONS.menu);
}

function toggleMobileMenu(e) {
    if (e && e.stopPropagation) e.stopPropagation();
    const menu = document.getElementById('mobile-menu');
    const backdrop = document.getElementById('mobile-backdrop');
    const btn = document.querySelector('.mobile-menu-btn');
    if (!menu) return;

    const isOpen = menu.classList.contains('open');
    if (isOpen) {
        closeMobileMenu();
    } else {
        menu.classList.add('open');
        if (backdrop) backdrop.classList.add('open');
        if (btn) btn.setAttribute('aria-expanded', 'true');
        document.querySelectorAll('.mobile-menu-icon').forEach(icon => icon.innerHTML = ICONS.x);
    }
}

document.addEventListener('click', function (e) {
    const menu = document.getElementById('mobile-menu');
    const btn = document.querySelector('.mobile-menu-btn');
    if (!menu || !menu.classList.contains('open')) return;
    if (btn && (btn === e.target || btn.contains(e.target))) return;
    if (menu.contains(e.target)) return;
    closeMobileMenu();
});

/* ─── Shared Footer ───────────────────────────────────────── */
function buildFooter() {
    const el = document.getElementById('footer-placeholder');
    if (!el) return;
    const footer = document.createElement('footer');
    footer.className = 'footer';
    footer.id = 'site-footer';
    footer.innerHTML = `
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <a href="index.html" class="nav-logo footer-logo" aria-label="ENT Clinic Home">
                        ${LOGO_SVG}
                        <div class="nav-logo-text">
                            <span class="brand-top">ENT</span>
                            <span class="brand-bottom">Clinic</span>
                        </div>
                    </a>
                    <p>Dedicated specialist care for ear, nose, and throat health. Soundproof audiology testing, endoscopic sinus therapy, and gentle pediatric treatment.</p>
                    <div class="footer-socials">
                        <a href="#" class="footer-social-link" aria-label="Facebook">${ICONS.facebook}</a>
                        <a href="#" class="footer-social-link" aria-label="Instagram">${ICONS.instagram}</a>
                        <a href="#" class="footer-social-link" aria-label="LinkedIn">${ICONS.linkedin}</a>
                        <a href="#" class="footer-social-link" aria-label="YouTube">${ICONS.youtube}</a>
                    </div>
                </div>

                <div class="footer-col">
                    <h4 class="footer-col-title">CLINIC PAGES</h4>
                    <ul class="footer-links">
                        <li><a href="index.html">Home</a></li>
                        <li><a href="home2.html">Home 2 — Flagship</a></li>
                        <li><a href="about.html">About Clinic</a></li>
                        <li><a href="services.html">ENT Services</a></li>
                        <li><a href="doctors.html">Our Doctors</a></li>
                        <li><a href="contact.html">Contact &amp; Map</a></li>
                    </ul>
                </div>

                <div class="footer-col">
                    <h4 class="footer-col-title">PATIENT RESOURCES</h4>
                    <ul class="footer-links">
                        <li><a href="book-visit.html">Book a Visit</a></li>
                        <li><a href="login.html">Patient Sign In</a></li>
                        <li><a href="signup.html">Create Account</a></li>
                        <li><a href="coming-soon.html">Tele-Audiology Portal</a></li>
                        <li><a href="404.html">404 Error Page</a></li>
                        <li><a href="coming-soon.html">Coming Soon</a></li>
                    </ul>
                </div>

                <div class="footer-col footer-col-newsletter">
                    <div class="footer-newsletter-card">
                        <h4 class="footer-newsletter-title">Seasonal ENT Care Bulletin</h4>
                        <p class="footer-newsletter-desc">Receive pollen allergy alerts, hearing preservation guides, and clinic opening updates.</p>
                        <form class="footer-newsletter-form" onsubmit="event.preventDefault(); const st = this.nextElementSibling; if (st) st.style.display = 'flex'; this.reset();">
                            <input type="email" placeholder="patient@email.com" class="footer-newsletter-input" aria-label="Email address" required>
                            <button type="submit" class="footer-newsletter-btn">Subscribe</button>
                        </form>
                        <p class="footer-newsletter-status" style="display:none;align-items:center;gap:6px;margin-top:10px;font-size:0.82rem;color:#E2E8F0;">
                            ${ICONS.checkCircle}<span>Subscribed! Seasonal ENT care notes are on the way.</span>
                        </p>
                    </div>
                </div>
            </div>

            <div class="footer-bottom">
                <p class="footer-copyright">&copy; ${new Date().getFullYear()} ENT Clinic. All rights reserved.</p>
                <div class="footer-bottom-links">
                    <a href="coming-soon.html">Patient Privacy</a>
                    <a href="coming-soon.html">Accessibility</a>
                    <a href="coming-soon.html">Terms of Care</a>
                </div>
            </div>
        </div>
    `;
    el.replaceWith(footer);
}

/* ─── Back To Top ─────────────────────────────────────────── */
function buildBackToTop() {
    if (document.body.classList.contains('auth-page') || document.body.classList.contains('fullscreen-page')) return;
    const btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.id = 'back-to-top';
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = ICONS.arrowUp;
    btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 400);
    });
}

/* ─── Scroll Animations ───────────────────────────────────── */
function initScrollAnimations() {
    const targets = document.querySelectorAll('.fade-up, .fade-down, .fade-in, .scale-in, .slide-left, .slide-right');
    if (!targets.length) return;

    function revealVisible() {
        const triggerBottom = window.innerHeight * 0.96;
        targets.forEach(el => {
            if (el.classList.contains('animate-in')) return;
            const rect = el.getBoundingClientRect();
            if (rect.top <= triggerBottom) {
                el.classList.add('animate-in');
            }
        });
    }

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.04, rootMargin: '0px 0px -24px 0px' });

        targets.forEach(el => observer.observe(el));
    } else {
        targets.forEach(el => el.classList.add('animate-in'));
    }

    requestAnimationFrame(revealVisible);
    window.addEventListener('scroll', revealVisible, { passive: true });
    window.addEventListener('hashchange', () => requestAnimationFrame(revealVisible));
}

/* ─── Header Scroll State ─────────────────────────────────── */
function initHeaderScroll() {
    const header = document.getElementById('navbar');
    if (!header) return;
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });
}

/* ─── Filter Tabs (Services & Doctors + Tablet Odd-Item Center) ─ */
function initFilterTabs() {
    const tabGroups = document.querySelectorAll('[data-filter-group]');
    tabGroups.forEach(group => {
        const groupKey = group.getAttribute('data-filter-group');
        const tabs = group.querySelectorAll('.filter-tab');
        const items = document.querySelectorAll(`[data-filter-item="${groupKey}"]`);
        if (!tabs.length || !items.length) return;

        function markOddLast() {
            const visible = [];
            items.forEach(item => {
                item.classList.remove('is-odd-last');
                if (item.style.display !== 'none') visible.push(item);
            });
            if (visible.length % 2 === 1 && visible.length > 0) {
                visible[visible.length - 1].classList.add('is-odd-last');
            }
        }

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                });
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');
                const cat = tab.getAttribute('data-category');
                let visibleIdx = 0;
                items.forEach(item => {
                    item.classList.remove('filter-entering');
                    item.style.animationDelay = '';
                    if (cat === 'all' || item.getAttribute('data-category') === cat) {
                        item.style.display = '';
                        item.classList.add('animate-in');
                        void item.offsetWidth;
                        item.style.animationDelay = `${Math.min(visibleIdx * 45, 270)}ms`;
                        item.classList.add('filter-entering');
                        item.addEventListener('animationend', () => {
                            item.classList.remove('filter-entering');
                            item.style.animationDelay = '';
                        }, { once: true });
                        visibleIdx += 1;
                    } else {
                        item.style.display = 'none';
                    }
                });
                markOddLast();
            });
        });

        markOddLast();
    });
}

/* ─── Coming Soon Countdown ───────────────────────────────── */
function initCountdown() {
    const dEl = document.getElementById('cd-days');
    if (!dEl) return;
    const target = new Date();
    target.setDate(target.getDate() + 24);

    function update() {
        const diff = target - new Date();
        if (diff <= 0) return;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        const hEl = document.getElementById('cd-hours');
        const mEl = document.getElementById('cd-mins');
        const sEl = document.getElementById('cd-secs');

        dEl.textContent = String(days).padStart(2, '0');
        if (hEl) hEl.textContent = String(hours).padStart(2, '0');
        if (mEl) mEl.textContent = String(mins).padStart(2, '0');
        if (sEl) sEl.textContent = String(secs).padStart(2, '0');
    }

    update();
    setInterval(update, 1000);
}

/* ─── FAQ Accordion ───────────────────────────────────────── */
function initFaqAccordion() {
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.faq-question');
        if (!btn) return;
        const item = btn.closest('.faq-item');
        if (!item) return;
        const parent = item.parentElement;
        const wasActive = item.classList.contains('active');
        if (parent) {
            parent.querySelectorAll('.faq-item').forEach(el => {
                el.classList.remove('active');
                const q = el.querySelector('.faq-question');
                if (q) q.setAttribute('aria-expanded', 'false');
            });
        }
        if (!wasActive) {
            item.classList.add('active');
            btn.setAttribute('aria-expanded', 'true');
        }
    });
}

/* ─── Testimonial Slider ──────────────────────────────────── */
function initTestimonialSlider() {
    const slider = document.querySelector('.testimonial-slider');
    if (!slider) return;
    const cards = slider.querySelectorAll('.testimonial-card');
    const wrap = slider.parentElement;
    const dots = wrap ? wrap.querySelectorAll('.slider-dot') : [];
    const prevBtn = wrap ? wrap.querySelector('.slider-prev') : null;
    const nextBtn = wrap ? wrap.querySelector('.slider-next') : null;
    if (!cards.length) return;

    let current = 0;
    const total = cards.length;

    function showSlide(idx) {
        current = ((idx % total) + total) % total;
        cards.forEach((c, i) => c.classList.toggle('active', i === current));
        dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    let timer = null;
    function startAuto() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        stopAuto();
        timer = setInterval(() => showSlide(current + 1), 6000);
    }
    function stopAuto() {
        if (timer) { clearInterval(timer); timer = null; }
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { showSlide(current - 1); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { showSlide(current + 1); startAuto(); });
    dots.forEach((d, i) => d.addEventListener('click', () => { showSlide(i); startAuto(); }));

    if (wrap) {
        wrap.addEventListener('mouseenter', stopAuto);
        wrap.addEventListener('mouseleave', startAuto);
    }

    showSlide(0);
    startAuto();
}

/* ─── Animated Metrics Counters ───────────────────────────── */
function initCounterAnimation() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animateEl(el) {
        if (el.dataset.counted === '1') return;
        el.dataset.counted = '1';
        const rawTarget = parseFloat(el.dataset.count);
        const decimals = (el.dataset.decimals ? parseInt(el.dataset.decimals, 10) : 0);
        const suffix = el.dataset.suffix || '';
        const prefix = el.dataset.prefix || '';
        if (reduceMotion) {
            el.textContent = prefix + (decimals ? rawTarget.toFixed(decimals) : rawTarget.toLocaleString()) + suffix;
            return;
        }
        const steps = 42;
        let step = 0;

        const timer = setInterval(() => {
            step += 1;
            const progress = step / steps;
            const eased = 1 - Math.pow(1 - progress, 3);
            const val = rawTarget * eased;
            el.textContent = prefix + (decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString()) + suffix;
            if (step >= steps) {
                el.textContent = prefix + (decimals ? rawTarget.toFixed(decimals) : rawTarget.toLocaleString()) + suffix;
                clearInterval(timer);
            }
        }, 22);
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            animateEl(entry.target);
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.2 });

    counters.forEach(el => observer.observe(el));
}

/* ─── Initialize All Shared Behavior ──────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    buildNavbar();
    buildFooter();
    buildBackToTop();
    initScrollAnimations();
    initHeaderScroll();
    initFilterTabs();
    initCountdown();
    initFaqAccordion();
    initTestimonialSlider();
    initCounterAnimation();
});
