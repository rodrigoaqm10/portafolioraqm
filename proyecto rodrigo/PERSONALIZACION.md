# Guía de Personalización Avanzada

Esta guía te ayudará a personalizar aspectos más específicos de tu portafolio.

## 🎨 Cambiar Esquema de Colores

### Paleta Azul (Actual)
```css
--color-primary: #0071e3;
--color-primary-dark: #0055b3;
--color-accent: #06c;
```

### Paleta Verde Profesional
```css
--color-primary: #10b981;
--color-primary-dark: #059669;
--color-accent: #34d399;
```

### Paleta Morada Moderna
```css
--color-primary: #8b5cf6;
--color-primary-dark: #7c3aed;
--color-accent: #a78bfa;
```

### Paleta Naranja Energética
```css
--color-primary: #f59e0b;
--color-primary-dark: #d97706;
--color-accent: #fbbf24;
```

## 📝 Editar Textos Clave

### Hero Section
Ubicación: `index.html` líneas 28-42

```html
<p class="hero-greeting">Hola, soy</p>
<h1 class="hero-title">Tu Nombre Completo</h1>
<h2 class="hero-subtitle">Tu Título Profesional</h2>
<p class="hero-description">
    Tu descripción profesional aquí...
</p>
```

### Sobre Mí
Ubicación: `index.html` líneas 50-70

Edita los párrafos para reflejar tu experiencia y enfoque profesional.

### Estadísticas
Ubicación: `index.html` líneas 72-84

```html
<h3 class="stat-number">3+</h3>
<p class="stat-label">Años de experiencia</p>
```

Cambia los números según tu experiencia real.

## 🔗 Configurar Enlaces

### En JavaScript (js/main.js)

```javascript
const CONFIG = {
    cvLink: 'https://drive.google.com/file/d/TU_ID/view',
    githubLink: 'https://github.com/tu-usuario',
};
```

### En HTML (index.html)

**LinkedIn:**
```html
<a href="https://www.linkedin.com/in/tu-perfil" target="_blank">
```

**Email:**
```html
<a href="mailto:tu-email@ejemplo.com" class="contact-card">
```

**Teléfono:**
```html
<a href="tel:+56912345678" class="contact-card">
```

## 📊 Agregar Nuevas Secciones

### Agregar Sección de Testimonios

Después de la sección de proyectos, agrega:

```html
<section class="section testimonials">
    <div class="container">
        <h2 class="section-title">Testimonios</h2>
        <div class="testimonials-grid">
            <div class="testimonial-card">
                <p class="testimonial-text">
                    "Texto del testimonio aquí..."
                </p>
                <div class="testimonial-author">
                    <p class="author-name">Nombre</p>
                    <p class="author-role">Cargo - Empresa</p>
                </div>
            </div>
        </div>
    </div>
</section>
```

Y agrega estos estilos en `css/styles.css`:

```css
.testimonials-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: var(--spacing-md);
}

.testimonial-card {
    background: white;
    padding: var(--spacing-md);
    border-radius: 16px;
    box-shadow: var(--shadow-sm);
    transition: all var(--transition-base);
}

.testimonial-card:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-lg);
}

.testimonial-text {
    font-size: var(--font-size-sm);
    color: var(--color-text-light);
    font-style: italic;
    margin-bottom: var(--spacing-sm);
    line-height: 1.7;
}

.author-name {
    font-weight: 600;
    color: var(--color-text);
}

.author-role {
    font-size: var(--font-size-xs);
    color: var(--color-text-light);
}
```

## 🖼️ Agregar Imágenes a Proyectos

1. Guarda tu imagen en `assets/proyecto1.jpg`

2. En el HTML del proyecto, agrega antes del título:

```html
<div class="project-card">
    <img src="assets/proyecto1.jpg" alt="Nombre del Proyecto" class="project-image">
    <div class="project-header">
        ...
    </div>
</div>
```

3. Agrega estos estilos en CSS:

```css
.project-image {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 12px;
    margin-bottom: var(--spacing-sm);
}
```

## ⚡ Optimizar Velocidad

### Minificar CSS
Usa una herramienta online como [CSS Minifier](https://cssminifier.com/)

### Comprimir Imágenes
- Usa [TinyPNG](https://tinypng.com/) para comprimir imágenes
- Convierte a WebP para mejor rendimiento

### Lazy Loading de Imágenes
Ya está implementado en `js/main.js`. Solo usa:

```html
<img data-src="assets/imagen.jpg" alt="Descripción">
```

## 🎭 Personalizar Animaciones

### Cambiar Velocidad de Animaciones

En `css/styles.css`:

```css
:root {
    --transition-fast: 0.15s cubic-bezier(0.4, 0, 0.2, 1);   /* Más rápido */
    --transition-base: 0.5s cubic-bezier(0.4, 0, 0.2, 1);    /* Más lento */
}
```

### Desactivar Efecto 3D en Cards

En `js/main.js`, comenta la función:

```javascript
// card3DEffect();
```

### Activar Efecto de Typing

En `js/main.js`, descomenta:

```javascript
typingEffect();
```

## 📱 Ajustar Responsividad

### Cambiar Breakpoints

En `css/styles.css`:

```css
@media (max-width: 768px) {
    /* Estilos para tablets */
}

@media (max-width: 480px) {
    /* Estilos para móviles */
}
```

### Ocultar Elementos en Móvil

```css
@media (max-width: 768px) {
    .elemento-a-ocultar {
        display: none;
    }
}
```

## 🔍 SEO y Meta Tags

Agrega en el `<head>` de `index.html`:

```html
<!-- SEO Meta Tags -->
<meta name="description" content="Portafolio profesional de [Tu Nombre] - Ingeniero en Informática especializado en desarrollo backend, QA y automatización">
<meta name="keywords" content="desarrollador, backend, QA, automatización, ingeniero informático">
<meta name="author" content="Tu Nombre">

<!-- Open Graph para redes sociales -->
<meta property="og:title" content="Tu Nombre | Ingeniero en Informática">
<meta property="og:description" content="Portafolio profesional">
<meta property="og:image" content="assets/preview.jpg">
<meta property="og:url" content="https://tu-sitio.com">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Tu Nombre | Ingeniero en Informática">
<meta name="twitter:description" content="Portafolio profesional">
<meta name="twitter:image" content="assets/preview.jpg">
```

## 🌙 Modo Oscuro (Opcional)

Para implementar modo oscuro, agrega en `css/styles.css`:

```css
@media (prefers-color-scheme: dark) {
    :root {
        --color-bg: #1d1d1f;
        --color-bg-alt: #2d2d2f;
        --color-text: #f5f5f7;
        --color-text-light: #a1a1a6;
    }
    
    .nav {
        background: rgba(29, 29, 31, 0.8);
    }
    
    .hero {
        background: linear-gradient(135deg, #1d1d1f 0%, #2d2d2f 100%);
    }
}
```

## 📧 Formulario de Contacto

Si quieres agregar un formulario funcional, usa servicios como:

- [Formspree](https://formspree.io/) - Gratis
- [Netlify Forms](https://www.netlify.com/products/forms/) - Gratis
- [EmailJS](https://www.emailjs.com/) - Gratis

Ejemplo con Formspree:

```html
<form action="https://formspree.io/f/TU_ID" method="POST">
    <input type="text" name="name" placeholder="Nombre" required>
    <input type="email" name="email" placeholder="Email" required>
    <textarea name="message" placeholder="Mensaje" required></textarea>
    <button type="submit" class="btn btn-primary">Enviar</button>
</form>
```

## 🎯 Analytics

Para rastrear visitas, agrega Google Analytics en el `<head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=TU_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'TU_ID');
</script>
```

## 💡 Tips Finales

1. **Mantén la consistencia**: Usa los mismos espaciados y colores en todo el sitio
2. **Menos es más**: No sobrecargues con información
3. **Prueba en múltiples dispositivos**: Móvil, tablet, desktop
4. **Actualiza regularmente**: Mantén tu portafolio al día
5. **Pide feedback**: Muéstralo a colegas y amigos

---

¿Necesitas ayuda con algo específico? Revisa los comentarios en el código o consulta la documentación de CSS y JavaScript.
