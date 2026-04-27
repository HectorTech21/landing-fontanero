/**
 * ============================================================
 * INDEX.JS — Funcionalidades específicas de la landing page
 * ============================================================
 */

/**
 * Datos de reseñas de clientes
 * En un entorno real, esto podría venir de una API o CMS.
 */
const reviewsData = [
    {
        name: 'María García',
        comment: 'Llamé a las 2 de la mañana por una inundación en el baño y en 25 minutos estaban en casa. Profesionales, rápidos y me explicaron todo. Los recomiendo sin dudarlo.',
        stars: 5,
        date: '2026-03-15',
    },
    {
        name: 'Carlos López',
        comment: 'Excelente servicio. Detectaron la fuga en la pared sin tener que romper media casa. Presupuesto claro desde el primer momento y cumplieron el plazo.',
        stars: 5,
        date: '2026-03-28',
    },
    {
        name: 'Ana Martínez',
        comment: 'Muy contenta con el desatasco. Vinieron en domingo, sin recargo, y dejaron todo limpio. Precio muy razonable para la urgencia que era.',
        stars: 5,
        date: '2026-04-02',
    },
    {
        name: 'Javier Ruiz',
        comment: 'He llamado a varios fontaneros y FixPro es, con diferencia, el más profesional. Puntuales, educados y con herramientas modernas. Se nota la experiencia.',
        stars: 5,
        date: '2026-04-10',
    },
    {
        name: 'Laura Sánchez',
        comment: 'Instalación completa del baño nuevo. Me asesoraron en la elección de materiales y el resultado es impecable. Garantía de 5 años por escrito.',
        stars: 4,
        date: '2026-04-18',
    },
    {
        name: 'Pedro Gómez',
        comment: 'Avería en la caldera un sábado por la noche. Atendieron la llamada al instante y a las 22:30 ya tenía agua caliente. Increíble servicio.',
        stars: 5,
        date: '2026-04-22',
    },
];

/**
 * Renderiza las reseñas desde el array de datos
 */
function renderReviews() {
    const grid = document.getElementById('reviewsGrid');
    if (!grid) return;

    const starsMap = {
        5: '★★★★★',
        4: '★★★★☆',
        3: '★★★☆☆',
        2: '★★☆☆☆',
        1: '★☆☆☆☆',
    };

    const reviewsHTML = reviewsData
        .map(
            (review) => `
            <article class="review-card reveal">
                <div class="review-card__stars" aria-label="${review.stars} de 5 estrellas">
                    ${starsMap[review.stars] || '★★★★★'}
                </div>
                <p class="review-card__comment">"${review.comment}"</p>
                <div>
                    <span class="review-card__author">${review.name}</span>
                    <span class="review-card__date"> · ${formatDate(review.date)}</span>
                </div>
            </article>
        `
        )
        .join('');

    grid.innerHTML = reviewsHTML;
}

/**
 * Formatea una fecha ISO a formato legible en español
 */
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}

/**
 * Funcionalidad de acordeón para el FAQ
 */
function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq__item');
    if (!faqItems.length) return;

    faqItems.forEach((item) => {
        const questionBtn = item.querySelector('.faq__question');
        const answer = item.querySelector('.faq__answer');

        if (!questionBtn || !answer) return;

        questionBtn.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');

            // Cierra todos los demás
            faqItems.forEach((otherItem) => {
                otherItem.classList.remove('active');
                const otherAnswer = otherItem.querySelector('.faq__answer');
                const otherBtn = otherItem.querySelector('.faq__question');
                if (otherAnswer) {
                    otherAnswer.setAttribute('hidden', '');
                }
                if (otherBtn) {
                    otherBtn.setAttribute('aria-expanded', 'false');
                }
            });

            // Abre o cierra el actual
            if (!isOpen) {
                item.classList.add('active');
                answer.removeAttribute('hidden');
                questionBtn.setAttribute('aria-expanded', 'true');
            } else {
                item.classList.remove('active');
                answer.setAttribute('hidden', '');
                questionBtn.setAttribute('aria-expanded', 'false');
            }
        });
    });
}

/**
 * Configura los enlaces de WhatsApp con mensaje predefinido
 * (Los mensajes ya están en los href del HTML, pero esta función
 * permite personalizarlos dinámicamente si fuera necesario)
 */
function initWhatsAppLinks() {
    const phoneNumber = '34612345678'; // Número sin el +
    const defaultMessage = 'Hola FixPro, necesito un fontanero urgente. ¿Pueden ayudarme?';

    // Los enlaces ya están hardcodeados en el HTML con el mensaje correcto.
    // Esta función existe por si en el futuro se quiere modificar el mensaje
    // desde JavaScript (A/B testing, personalización por campaña, etc.)
    const waLinks = document.querySelectorAll('a[href*="wa.me"]');
    waLinks.forEach((link) => {
        // Aseguramos que el mensaje esté codificado correctamente
        const currentHref = link.getAttribute('href');
        if (currentHref && !currentHref.includes('text=')) {
            link.setAttribute(
                'href',
                `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`
            );
        }
    });
}

/**
 * Smooth scroll para enlaces internos (anclas)
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = document.getElementById('header')?.offsetHeight || 72;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth',
                });
            }
        });
    });
}

/**
 * Inicialización al cargar el DOM
 */
document.addEventListener('DOMContentLoaded', () => {
    renderReviews();
    initFaqAccordion();
    initWhatsAppLinks();
    initSmoothScroll();

    // Re-inicializar el scroll reveal para las reseñas recién renderizadas
    // (se llama después de un pequeño delay para asegurar que el DOM se actualizó)
    setTimeout(() => {
        const revealElements = document.querySelectorAll('.reveal:not(.revealed)');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
        );
        revealElements.forEach((el) => observer.observe(el));
    }, 100);
});