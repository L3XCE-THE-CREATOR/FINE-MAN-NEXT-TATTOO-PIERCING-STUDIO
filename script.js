(function() {
    'use strict';

    // ============================================================
    // 1. PORTFOLIO TICKER — DYNAMIC ITEMS
    // ============================================================
    const tickerData = [
        { label: 'Fine Line Tattoo', icon: '✒️' },
        { label: 'Blackwork', icon: '🖤' },
        { label: 'Realism Portrait', icon: '🎭' },
        { label: 'Body Piercing', icon: '💎' },
        { label: 'Custom Ink', icon: '🎨' },
        { label: 'Cover-Up Art', icon: '🌀' },
        { label: 'Geometric', icon: '◈' },
        { label: 'Watercolor', icon: '🌈' },
        { label: 'Dotwork', icon: '•' },
        { label: 'Ear Piercing', icon: '👂' },
    ];

    function buildTickerItems(data) {
        return data.map(item => `
                <div class="ticker-item">
                    <div class="ticker-placeholder">
                        <div class="inner">
                            <span class="icon">${item.icon}</span>
                            <span class="label">${item.label}</span>
                        </div>
                    </div>
                </div>
            `).join('');
    }

    // Double the data for seamless infinite scroll
    const doubledData = [...tickerData, ...tickerData];
    const row1 = document.getElementById('ticker-row-1');
    const row2 = document.getElementById('ticker-row-2');

    if (row1) row1.innerHTML = buildTickerItems(doubledData);
    if (row2) row2.innerHTML = buildTickerItems([...tickerData].reverse().concat([...tickerData].reverse()));

    // ============================================================
    // 2. MOBILE MENU
    // ============================================================
    const hamburger = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeBtn = document.getElementById('mobile-close-btn');

    function openMenu() {
        mobileMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (hamburger) hamburger.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
        if (hamburger) hamburger.setAttribute('aria-expanded', 'false');
    }

    if (hamburger) {
        hamburger.addEventListener('click', openMenu);
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeMenu);
    }

    // Close menu on link click
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
            closeMenu();
        }
    });

    // ============================================================
    // 3. FAQ ACCORDION
    // ============================================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        if (!question) return;

        question.addEventListener('click', function() {
            const isOpen = item.classList.contains('open');

            // Close all others (comment out for multi-open)
            faqItems.forEach(other => {
                if (other !== item) {
                    other.classList.remove('open');
                    const otherBtn = other.querySelector('.faq-question');
                    if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
                }
            });

            if (isOpen) {
                item.classList.remove('open');
                question.setAttribute('aria-expanded', 'false');
            } else {
                item.classList.add('open');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // ============================================================
    // 4. SMOOTH SCROLL FOR NAV LINKS (with offset)
    // ============================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const navHeight = 80;
                const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                window.scrollTo({ top: targetPos, behavior: 'smooth' });
            }
        });
    });

    // ============================================================
    // 5. ACTIVE NAV LINK ON SCROLL
    // ============================================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        let current = '';
        const scrollY = window.pageYOffset + 120;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    // ============================================================
    // 6. PARALLAX GLOW ON HERO (subtle mouse follow)
    // ============================================================
    const hero = document.getElementById('hero');
    if (hero) {
        hero.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            const glows = this.querySelectorAll('.red-glow');
            glows.forEach((glow, i) => {
                const speed = i === 0 ? 12 : 20;
                const moveX = x * speed;
                const moveY = y * speed;
                glow.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });
    }

    // ============================================================
    // 7. TICKER PAUSE ON HOVER
    // ============================================================
    const tickerContainers = document.querySelectorAll('.ticker-container');
    tickerContainers.forEach(container => {
        const track = container.querySelector('.ticker-track');
        if (!track) return;
        container.addEventListener('mouseenter', () => {
            track.style.animationPlayState = 'paused';
        });
        container.addEventListener('mouseleave', () => {
            track.style.animationPlayState = 'running';
        });
    });

    // ============================================================
    // 8. CONSOLE EASTER EGG
    // ============================================================
    console.log('%c⚡ FINE MAN NEXT TATTOO & PIERCING ⚡', 'font-size:20px; font-weight:bold; color:#cc2222;');
    console.log('%cArt Etched for Life · Open 24 Hours', 'font-size:14px; color:#a1a1aa;');
    console.log('%c📍 Amazing Light Plaza, Rumuola Rd, Port Harcourt', 'font-size:12px; color:#a1a1aa;');
    console.log('%c📞 0903 963 1557', 'font-size:12px; color:#a1a1aa;');

})();