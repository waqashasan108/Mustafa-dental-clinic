document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if(hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            hamburger.classList.toggle('toggle');
        });
    }

    // Sticky Navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Scroll to Top Button
    const scrollTopBtn = document.querySelector('.scroll-top');
    if(scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if(window.scrollY > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Counter Animation
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // lower = faster

    const startCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 10);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
                observer.unobserve(counter);
            }
        });
    };

    const counterObserver = new IntersectionObserver(startCounters, { threshold: 0.5 });
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // WhatsApp Integration for ALL buttons
    const WHATSAPP_NUMBER = "923145849916";
    const buttons = document.querySelectorAll('.btn, .floating-btn.wa-float, button[type="submit"]');
    
    buttons.forEach(btn => {
        // If it's a specific button like the Call float or Scroll top, skip
        if(btn.classList.contains('call-float') || btn.classList.contains('scroll-top') || btn.classList.contains('hamburger')) {
            return;
        }

        // Add event listener to redirect to WhatsApp
        btn.addEventListener('click', (e) => {
            // Only prevent default if it's a link or button that doesn't have a specific submit action we want to preserve initially
            if(btn.tagName === 'A') {
                e.preventDefault();
            }
            
            // Allow form validation to run if it's a submit button
            if(btn.tagName === 'BUTTON' && btn.type === 'submit') {
                const form = btn.closest('form');
                if(form && !form.checkValidity()) {
                    return; // Let browser show validation errors
                }
                e.preventDefault(); // Prevent actual form submission to server
            }

            // Create custom message based on button context
            let message = "Hello Mustafa Dental Clinic, I would like to know more.";
            if(btn.innerText.toLowerCase().includes('appointment')) {
                message = "Hello, I would like to book an appointment.";
            } else if(btn.innerText.toLowerCase().includes('service')) {
                message = "Hello, I am interested in your dental services.";
            }

            const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        });
    });

    // FAQ Accordion
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            // Close other items
            accordionItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current item
            item.classList.toggle('active');
        });
    });
});
