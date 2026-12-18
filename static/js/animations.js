// animations.js - v1 (FIXED: classes added BEFORE observer)

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. PROJECT MODALS ---
    const overlay = document.getElementById('modal-overlay');
    const closeBtn = document.getElementById('modal-close');
    const openBtns = document.querySelectorAll('.work-open');
    const projectsData = JSON.parse(document.getElementById('projects-data').textContent);

    const mTag = document.getElementById('modal-tag');
    const mTitle = document.getElementById('modal-title');
    const mBody = document.getElementById('modal-body');
    const mTech = document.getElementById('modal-tech');
    const mPreview = document.getElementById('modal-preview');

    openBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            const project = projectsData.find(p => p.id === id);
            if (!project) return;
            mTag.textContent = project.category;
            mTitle.textContent = project.title;
            mBody.textContent = project.description;
            mTech.textContent = project.tech;
            mPreview.innerHTML = project.image
                ? `<img src="/static/img/${project.image}" alt="${project.title}">`
                : `<span class="preview-mock"><i>IN ORBIT</i></span>`;
            overlay.removeAttribute('hidden');
        });
    });

    const closeModal = () => overlay.setAttribute('hidden', '');
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !overlay.hasAttribute('hidden')) closeModal();
    });

    // --- 2. MOBILE MENU ---
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
        hamburger.textContent = mobileMenu.classList.contains('open') ? '✕' : '☰';
        hamburger.setAttribute('aria-expanded', mobileMenu.classList.contains('open'));
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            hamburger.textContent = '☰';
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });

    // --- 3. RESUME BUTTON ---
    document.getElementById('resume-btn').addEventListener('click', () => {
        mTag.textContent = 'DOCUMENT';
        mTitle.textContent = 'Résumé';
        mBody.textContent = 'The downloadable résumé will be available once the PDF is added.';
        mTech.textContent = '';
        mPreview.innerHTML = '';
        overlay.removeAttribute('hidden');
    });

    // --- 4. CONTACT FORM ---
    const contactForm = document.getElementById('contact-form');
    const sendBtn = document.getElementById('send-btn');
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const originalText = sendBtn.textContent;
        sendBtn.textContent = 'Sending...';
        sendBtn.disabled = true;
        const formData = {
            name: contactForm.name.value,
            email: contactForm.email.value,
            message: contactForm.message.value
        };
        try {
            const response = await fetch('/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const result = await response.json();
            if (result.success) {
                mTag.textContent = 'MESSAGE';
                mTitle.textContent = 'Message sent!';
                mBody.textContent = `Thanks ${formData.name}. I'll get back to you at ${formData.email} shortly.`;
                mTech.textContent = '';
                mPreview.innerHTML = '';
                overlay.removeAttribute('hidden');
                contactForm.reset();
            }
        } catch (err) {
            console.error('Error:', err);
            alert('Something went wrong. Please try again.');
        } finally {
            sendBtn.textContent = originalText;
            sendBtn.disabled = false;
        }
    });

    // --- 5. SMOOTH SCROLL ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // ============================================================
    // 6. SCROLL REVEAL  (FIXED ORDER: add classes FIRST, then observe)
    // ============================================================

    // Step A — tag every element that should animate in
    document.querySelectorAll('.work-card').forEach((c, i) =>
        c.classList.add('reveal', `reveal-delay-${(i % 3) + 1}`));
    document.querySelectorAll('.skill-card').forEach((c, i) =>
        c.classList.add('reveal', `reveal-delay-${(i % 5) + 1}`));
    document.querySelectorAll('.service-card').forEach((c, i) =>
        c.classList.add('reveal', `reveal-delay-${(i % 3) + 1}`));
    document.querySelectorAll('.section-title, .about-title, .section-sub, .badge, .about-body').forEach(el =>
        el.classList.add('reveal'));

    // Step B — NOW query and observe
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // --- 7. CARD MOUSE GLOW ---
    document.querySelectorAll('.work-card, .skill-card, .service-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mouse-x', `${e.clientX - r.left}px`);
            card.style.setProperty('--mouse-y', `${e.clientY - r.top}px`);
        });
    });

    // --- 8. FLOATING PARTICLES ---
    const pc = document.createElement('div');
    pc.className = 'particles';
    document.body.appendChild(pc);
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = `${Math.random() * 100}%`;
        p.style.animationDuration = `${Math.random() * 20 + 10}s`;
        p.style.animationDelay = `${Math.random() * 10}s`;
        const sz = `${Math.random() * 3 + 1}px`;
        p.style.width = sz; p.style.height = sz;
        pc.appendChild(p);
    }

    // --- 9. CURSOR GLOW (desktop only) ---
    if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
        const g = document.createElement('div');
        g.className = 'cursor-glow';
        document.body.appendChild(g);
        document.addEventListener('mousemove', e => {
            g.style.left = `${e.clientX}px`;
            g.style.top = `${e.clientY}px`;
        });
    }

    // --- 10. FORM INPUT NUDGE ---
    document.querySelectorAll('.contact-form input, .contact-form textarea').forEach(inp => {
        inp.addEventListener('focus', () => { inp.parentElement.style.transform = 'translateX(4px)'; inp.parentElement.style.transition = 'transform .3s ease'; });
        inp.addEventListener('blur', () => { inp.parentElement.style.transform = 'translateX(0)'; });
    });

});