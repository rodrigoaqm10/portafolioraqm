// ===================================
// CONFIGURACIÓN Y VARIABLES
// ===================================

// Placeholders editables - EDITA ESTOS VALORES
const CONFIG = {
    cvLink: 'assets/cv-rodrigo-quezada.pdf', // CV agregado ✓cal al CV
    githubLink: 'https://github.com/rodrigoaqm10', // GitHub agregado ✓
};

// ===================================
// DARK MODE / LIGHT MODE
// ===================================

const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Cargar tema guardado o usar light mode por defecto
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);

// Toggle theme
themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// ===================================
// NAVEGACIÓN CON SCROLL
// ===================================

const nav = document.querySelector('.nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Agregar clase cuando se hace scroll
    if (currentScroll > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===================================
// SMOOTH SCROLL PARA LINKS DE NAVEGACIÓN
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Ignorar enlaces vacíos o solo con #
        if (href === '#' || href === '') {
            e.preventDefault();
            return;
        }
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const offsetTop = target.offsetTop - 80; // Offset para la navegación fija
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// ANIMACIONES AL HACER SCROLL
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Opcional: dejar de observar después de activar
            // observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar elementos que deben animarse al hacer scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll(
        '.about-content, .stat-item, .project-card, .case-card, ' +
        '.skill-category, .education-card, .cert-item, .contact-card'
    );
    
    elements.forEach(el => {
        el.classList.add('scroll-reveal');
        observer.observe(el);
    });
};

// ===================================
// CONFIGURAR ENLACES EDITABLES
// ===================================

const setupEditableLinks = () => {
    // Configurar enlace del CV
    const cvLink = document.getElementById('cv-link');
    if (cvLink) {
        if (CONFIG.cvLink) {
            cvLink.href = CONFIG.cvLink;
            cvLink.target = '_blank';
        } else {
            cvLink.addEventListener('click', (e) => {
                e.preventDefault();
                alert('Por favor, agrega el enlace a tu CV en el archivo js/main.js en la variable CONFIG.cvLink');
            });
        }
    }
    
    // Configurar enlace de GitHub
    const githubLink = document.getElementById('github-link');
    if (githubLink) {
        if (CONFIG.githubLink) {
            githubLink.href = CONFIG.githubLink;
            githubLink.target = '_blank';
            githubLink.querySelector('.contact-detail').textContent = 
                CONFIG.githubLink.replace('https://', '').replace('http://', '');
        } else {
            githubLink.addEventListener('click', (e) => {
                e.preventDefault();
                alert('Por favor, agrega tu enlace de GitHub en el archivo js/main.js en la variable CONFIG.githubLink');
            });
        }
    }
};

// ===================================
// EFECTO PARALLAX SUTIL EN HERO
// ===================================

const heroParallax = () => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        
        if (heroContent && scrolled < window.innerHeight) {
            // Efecto parallax muy sutil
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
        }
    });
};

// ===================================
// CONTADOR ANIMADO PARA ESTADÍSTICAS
// ===================================

const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200; // Velocidad de la animación
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = entry.target;
                const text = target.textContent;
                const number = parseInt(text.replace(/\D/g, ''));
                const suffix = text.replace(/[0-9]/g, '');
                
                let current = 0;
                const increment = number / speed;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < number) {
                        target.textContent = Math.ceil(current) + suffix;
                        requestAnimationFrame(updateCounter);
                    } else {
                        target.textContent = number + suffix;
                    }
                };
                
                updateCounter();
                target.classList.add('counted');
                counterObserver.unobserve(target);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => counterObserver.observe(counter));
};

// ===================================
// EFECTO HOVER EN CARDS CON MOVIMIENTO 3D
// ===================================

const card3DEffect = () => {
    const cards = document.querySelectorAll('.project-card, .case-card, .skill-category');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
};

// ===================================
// TYPING EFFECT PARA EL TÍTULO (OPCIONAL)
// ===================================

const typingEffect = () => {
    const subtitle = document.querySelector('.hero-subtitle');
    if (!subtitle) return;
    
    const text = subtitle.textContent;
    subtitle.textContent = '';
    subtitle.style.opacity = '1';
    
    let index = 0;
    const speed = 100;
    
    const type = () => {
        if (index < text.length) {
            subtitle.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    };
    
    // Iniciar después de un pequeño delay
    setTimeout(type, 500);
};

// ===================================
// CURSOR PERSONALIZADO (OPCIONAL - COMENTADO)
// ===================================

// Descomenta esta función si quieres un cursor personalizado
/*
const customCursor = () => {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    document.querySelectorAll('a, button, .btn').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
    });
};
*/

// ===================================
// DETECCIÓN DE TEMA OSCURO DEL SISTEMA
// ===================================

const detectDarkMode = () => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Puedes usar esto para ajustar colores si lo deseas
    if (prefersDark.matches) {
        // console.log('Usuario prefiere modo oscuro');
        // Aquí podrías agregar lógica para cambiar colores
    }
    
    // Escuchar cambios en la preferencia
    prefersDark.addEventListener('change', (e) => {
        if (e.matches) {
            // console.log('Cambió a modo oscuro');
        }
    });
};

// ===================================
// LAZY LOADING PARA IMÁGENES (CUANDO LAS AGREGUES)
// ===================================

const lazyLoadImages = () => {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
};

// ===================================
// INICIALIZACIÓN
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Funciones principales
    setupEditableLinks();
    animateOnScroll();
    animateCounters();
    heroParallax();
    card3DEffect();
    detectDarkMode();
    lazyLoadImages();
    
    // Opcional: descomentar si quieres el efecto de typing
    // typingEffect();
    
    // Opcional: descomentar si quieres cursor personalizado
    // customCursor();
    
    console.log('🚀 Portafolio cargado correctamente');
    console.log('📝 Recuerda editar los enlaces en js/main.js');
});

// ===================================
// PERFORMANCE: REDUCIR CÁLCULOS EN SCROLL
// ===================================

let ticking = false;

const optimizedScroll = (callback) => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            callback();
            ticking = false;
        });
        ticking = true;
    }
};

// Ejemplo de uso para futuras optimizaciones
window.addEventListener('scroll', () => {
    optimizedScroll(() => {
        // Aquí van funciones que se ejecutan en scroll
    });
});
