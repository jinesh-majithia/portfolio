/* ─── DOM READY ─── */
document.addEventListener('DOMContentLoaded', () => {

    /* ─── NAV SCROLL ─── */
    const nav = document.getElementById('nav');
    function onScroll() {
        const y = window.scrollY;
        nav.classList.toggle('stuck', y > 40);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ─── MOBILE DRAWER ─── */
    const burger = document.getElementById('burger');
    const drawer = document.getElementById('drawer');
    burger.addEventListener('click', () => {
        burger.classList.toggle('x');
        drawer.classList.toggle('open');
        document.body.classList.toggle('no-scroll');
    });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        burger.classList.remove('x');
        drawer.classList.remove('open');
        document.body.classList.remove('no-scroll');
    }));

    /* ─── SMOOTH SCROLL ─── */
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const t = document.querySelector(a.getAttribute('href'));
            if (!t) return;
            e.preventDefault();
            t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    /* ─── ACTIVE NAV LINK ─── */
    const links = document.querySelectorAll('.nav-links a:not(.nav-cta)');
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                links.forEach(l => l.classList.remove('on'));
                const match = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
                if (match) match.classList.add('on');
            }
        });
    }, { rootMargin: '-42% 0px -53% 0px' });
    document.querySelectorAll('section[id]').forEach(s => observer.observe(s));

    /* ─── SCROLL REVEAL ─── */
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    /* ─── COUNTER ANIMATION ─── */
    function animateCounters() {
        document.querySelectorAll('.hero-stat h3').forEach(el => {
            const text = el.textContent;
            const num = parseInt(text, 10);
            if (isNaN(num)) return;
            const suffix = text.replace(num, '');
            const duration = 1500;
            const start = performance.now();
            function step(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.round(eased * num) + suffix;
                if (progress < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
        });
    }

    /* ─── TRIGGER COUNTERS ON HERO VISIBLE ─── */
    const heroObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                heroObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) heroObserver.observe(heroStats);

    /* ─── TILT EFFECT ON CARDS ─── */
    document.querySelectorAll('.skill-category, .cert-card, .edu-card, .about-highlight').forEach(el => {
        el.addEventListener('mousemove', e => {
            const rect = el.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            el.style.transform = `perspective(1000px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg) translateY(-3px)`;
        });
        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
        });
    });

    /* ─── TYPING EFFECT FOR TAGLINE ─── */
    const taglines = [
        'Securing systems, one line of code at a time.',
        'Bridging security and engineering.',
        'Incident response. Automated. Resilient.'
    ];
    let taglineIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const taglineEl = document.querySelector('.hero-desc strong');
    if (taglineEl) {
        // We'll skip this for now since the hero-desc already has content
    }

    /* ─── PARALLAX ON SCROLL ─── */
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const glow1 = document.querySelector('.bg-glow');
        const glow2 = document.querySelector('.bg-glow-2');
        if (glow1) glow1.style.transform = `translateY(${scrollY * 0.02}px)`;
        if (glow2) glow2.style.transform = `translateY(${-scrollY * 0.015}px)`;
    }, { passive: true });

    console.log('%c🛡️ Jinesh Majithia Portfolio', 'font-size:20px; font-weight:bold; color:#6366f1;');
    console.log('%cBuilt with ❤️ for cybersecurity', 'font-size:12px; color:#a1a1aa;');
});
