/**
 * ============================================================
 * GLOBAL.JS — Funcionalidades reutilizables en toda la web
 * ============================================================
 */

/**
 * Scroll Reveal con IntersectionObserver
 * Añade la clase 'revealed' a los elementos con la clase 'reveal'
 * cuando entran en el viewport.
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');

    if (!revealElements.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Dejar de observar una vez revelado para mejorar rendimiento
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px',
        }
    );

    revealElements.forEach((el) => observer.observe(el));
}

/**
 * Header: añade sombra al hacer scroll
 */
function initHeaderShadow() {
    const header = document.getElementById('header');
    if (!header) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                if (window.scrollY > 10) {
                    header.style.boxShadow = '0 2px 16px rgba(0,0,0,0.1)';
                } else {
                    header.style.boxShadow = 'none';
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

/**
 * Inicialización al cargar el DOM
 */
document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initHeaderShadow();
});