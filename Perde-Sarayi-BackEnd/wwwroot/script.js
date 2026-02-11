/* ============================================
   LUXURY CURTAIN STORE — JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ============================================
    // 1. CURTAIN OPENING ANIMATION
    // ============================================
    const curtainOverlay = document.getElementById('curtainOverlay');
    const particlesContainer = document.getElementById('curtainParticles');

    // Generate shimmer particles
    function createParticles() {
        const count = 40;
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 3 + 's';
            particle.style.animationDuration = (2 + Math.random() * 2) + 's';
            particle.style.width = (2 + Math.random() * 3) + 'px';
            particle.style.height = particle.style.width;
            particlesContainer.appendChild(particle);
        }
    }

    createParticles();

    // Start opening after short delay
    setTimeout(() => {
        curtainOverlay.classList.add('opening');
    }, 800);

    // Mark done and re-enable scroll
    setTimeout(() => {
        curtainOverlay.classList.add('done');
        document.body.classList.remove('no-scroll');
    }, 3500);


    // ============================================
    // 2. GLASSMORPHISM HEADER ON SCROLL
    // ============================================
    const header = document.getElementById('header');
    let lastScroll = 0;

    function handleHeaderScroll() {
        const scrollY = window.scrollY;
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = scrollY;
    }

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });


    // ============================================
    // 3. SCROLL REVEAL ANIMATION
    // ============================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // ============================================
    // 4. SMOOTH SCROLLING FOR NAV LINKS
    // ============================================
    const navLinks = document.querySelectorAll('.nav-links a, .footer-col a[href^="#"], .hero-btns a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
                // Close mobile menu if open
                closeMobileMenu();
            }
        });
    });


    // ============================================
    // 5. MOBILE MENU
    // ============================================
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');

    function openMobileMenu() {
        hamburger.classList.add('active');
        navLinksContainer.classList.add('open');
        navOverlay.classList.add('active');
        document.body.classList.add('no-scroll');
    }

    function closeMobileMenu() {
        hamburger.classList.remove('active');
        navLinksContainer.classList.remove('open');
        navOverlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }

    hamburger.addEventListener('click', () => {
        if (navLinksContainer.classList.contains('open')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    navOverlay.addEventListener('click', closeMobileMenu);


    // ============================================
    // 6. ACTIVE NAV LINK HIGHLIGHT
    // ============================================
    const sections = document.querySelectorAll('section[id]');

    function highlightNavOnScroll() {
        const scrollY = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (navLink) {
                if (scrollY >= top && scrollY < top + height) {
                    navLink.style.color = 'var(--gold)';
                    navLink.style.fontWeight = '600';
                } else {
                    navLink.style.color = '';
                    navLink.style.fontWeight = '';
                }
            }
        });
    }

    window.addEventListener('scroll', highlightNavOnScroll, { passive: true });


    // ============================================
    // 7. ORDER FORM HANDLING
    // ============================================
    const orderForm = document.getElementById('orderForm');

    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Collect form data
        const formData = new FormData(orderForm);
        const data = {};
        formData.forEach((value, key) => data[key] = value);

        // Basic validation
        if (!data.fullName || !data.phone || !data.curtainType) {
            showNotification('Zəhmət olmasa bütün vacib sahələri doldurun.', 'error');
            return;
        }

        // Simulate submission
        const submitBtn = orderForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
      </svg>
      Göndərilir...
    `;
        submitBtn.disabled = true;

        setTimeout(() => {
            showNotification('Sifarişiniz uğurla göndərildi! Tezliklə sizinlə əlaqə saxlanılacaq.', 'success');
            orderForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });


    // ============================================
    // 8. NOTIFICATION SYSTEM
    // ============================================
    function showNotification(message, type = 'success') {
        // Remove existing notifications
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
      <div class="notification-content">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          ${type === 'success'
                ? '<path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>'
                : '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>'
            }
        </svg>
        <span>${message}</span>
      </div>
    `;

        // Styling
        Object.assign(notification.style, {
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            zIndex: '9999',
            maxWidth: '420px',
            padding: '16px 24px',
            borderRadius: '12px',
            background: type === 'success' ? '#2D5F4A' : '#6B2D3E',
            color: '#FAF9F6',
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
            fontFamily: "'Raleway', sans-serif",
            fontSize: '0.9rem',
            transform: 'translateY(20px)',
            opacity: '0',
            transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        });

        notification.querySelector('.notification-content').style.cssText = `
      display: flex;
      align-items: center;
      gap: 12px;
    `;

        document.body.appendChild(notification);

        // Animate in
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                notification.style.transform = 'translateY(0)';
                notification.style.opacity = '1';
            });
        });

        // Auto remove
        setTimeout(() => {
            notification.style.transform = 'translateY(20px)';
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 400);
        }, 4000);
    }


    // ============================================
    // 9. PARALLAX EFFECTS
    // ============================================
    const heroDecors = document.querySelectorAll('.hero-decor');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        heroDecors.forEach((decor, index) => {
            const speed = index === 0 ? 0.15 : 0.1;
            decor.style.transform = `translateY(${scrollY * speed}px)`;
        });
    }, { passive: true });


    // ============================================
    // 10. IMAGE LOADING GRACEFUL HANDLING
    // ============================================
    const images = document.querySelectorAll('.product-card-img img, .about-img img');

    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.6s ease';

        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });

            img.addEventListener('error', () => {
                // Fallback gradient if image fails
                img.style.display = 'none';
                const parent = img.parentElement;
                parent.style.background = `linear-gradient(135deg, #EAE7E1 0%, #D4C5A9 50%, #C5A059 100%)`;
                parent.style.display = 'flex';
                parent.style.alignItems = 'center';
                parent.style.justifyContent = 'center';

                const placeholder = document.createElement('div');
                placeholder.innerHTML = `
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#C5A059" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.5">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21 15 16 10 5 21"/>
          </svg>
        `;
                parent.appendChild(placeholder);
            });
        }
    });

});
