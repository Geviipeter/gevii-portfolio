// main.js - The interactivity brain

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. PROJECT MODALS ---
    const overlay = document.getElementById('modal-overlay');
    const closeBtn = document.getElementById('modal-close');
    const openBtns = document.querySelectorAll('.work-open');
    
    // Grab the project data we injected into the HTML
    const projectsData = JSON.parse(document.getElementById('projects-data').textContent);

    // Elements inside the modal to update
    const mTag = document.getElementById('modal-tag');
    const mTitle = document.getElementById('modal-title');
    const mBody = document.getElementById('modal-body');
    const mTech = document.getElementById('modal-tech');
    const mPreview = document.getElementById('modal-preview');

    // Open modal when clicking the arrow button on a project card
    openBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            const project = projectsData.find(p => p.id === id);
            
            if (project) {
                mTag.textContent = project.category;
                mTitle.textContent = project.title;
                mBody.textContent = project.description;
                mTech.textContent = project.tech;
                
                // Inject image OR the mock into the modal preview
                if (project.image) {
                    mPreview.innerHTML = `<img src="/static/img/${project.image}" alt="${project.title}">`;
                } else {
                    mPreview.innerHTML = `<span class="preview-mock"><i>IN ORBIT</i></span>`;
                }
                
                // Show the modal (remove hidden attribute)
                overlay.removeAttribute('hidden');
            }
        });
    });

    // Close modal functions
    const closeModal = () => overlay.setAttribute('hidden', '');
    
    closeBtn.addEventListener('click', closeModal);
    
    // Close modal if clicking outside the box (on the dark overlay)
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });

    // --- 2. MOBILE MENU ---
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    hamburger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        hamburger.textContent = isOpen ? '✕' : '☰';
        hamburger.setAttribute('aria-expanded', String(isOpen));
        hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close mobile menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            hamburger.textContent = '☰';
            hamburger.setAttribute('aria-expanded', 'false');
            hamburger.setAttribute('aria-label', 'Open menu');
        });
    });

    // --- 3. RESUME BUTTON ---
    const resumeBtn = document.getElementById('resume-btn');
    resumeBtn.addEventListener('click', () => {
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
        e.preventDefault(); // Stop page refresh
        
        const originalText = sendBtn.textContent;
        sendBtn.textContent = 'Sending...';
        sendBtn.disabled = true;

        const formData = {
            name: contactForm.name.value,
            email: contactForm.email.value,
            message: contactForm.message.value
        };

        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify({
                    access_key: contactForm.access_key.value,
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    subject: `New Portfolio Message from ${formData.name}`
                })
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
            } else {
                alert('Send failed: ' + (result.message || 'try again'));
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Something went wrong. Please try again.');
        } finally {
            sendBtn.textContent = originalText;
            sendBtn.disabled = false;
        }
    });

    // --- 5. SMOOTH SCROLLING ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // --- 6. ESCAPE KEY LISTENER (Moved to bottom so it sees all variables) ---
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Close modal if open
            if (!overlay.hasAttribute('hidden')) {
                closeModal();
            }
            // Close mobile menu if open
            if (mobileMenu.classList.contains('open')) {
                mobileMenu.classList.remove('open');
                hamburger.textContent = '☰';
                hamburger.setAttribute('aria-expanded', 'false');
                hamburger.setAttribute('aria-label', 'Open menu');
            }
        }
    });

});