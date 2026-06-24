document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    if(typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }

    // GSAP Animations
    if(typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Hero Section Animation
        const heroTl = gsap.timeline();
        heroTl.from(".hero-text .badge", { y: -20, opacity: 0, duration: 0.5, delay: 0.2 })
              .from(".hero-text h1", { y: 30, opacity: 0, duration: 0.7 }, "-=0.3")
              .from(".hero-text p", { y: 20, opacity: 0, duration: 0.5 }, "-=0.4")
              .from(".hero-buttons", { y: 20, opacity: 0, duration: 0.5 }, "-=0.3")
              .from(".star-rating", { opacity: 0, duration: 0.5 }, "-=0.2")
              .from(".hero-3d", { scale: 0.8, opacity: 0, duration: 1 }, "-=1");

        // Staggered glass cards
        gsap.utils.toArray('.glass-card').forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top bottom-=100",
                    toggleActions: "play none none reverse"
                },
                y: 50,
                opacity: 0,
                duration: 0.6,
                delay: (i % 4) * 0.1 // Stagger based on column index roughly
            });
        });
    }
});
