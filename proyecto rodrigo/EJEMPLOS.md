# 📚 Ejemplos de Código para Expandir tu Portafolio

Esta guía contiene ejemplos listos para copiar y pegar para agregar más contenido a tu portafolio.

## 🎯 Agregar Más Proyectos

Copia este bloque completo y pégalo dentro de `<div class="projects-grid">`:

```html
<!-- Nuevo Proyecto -->
<div class="project-card">
    <div class="project-header">
        <h3 class="project-title">Sistema de Gestión de Inventario</h3>
        <span class="project-type">Sistema Web</span>
    </div>
    <p class="project-description">
        Plataforma web para control de inventario en tiempo real con alertas automáticas 
        de stock bajo, generación de reportes y gestión de proveedores. Incluye dashboard 
        interactivo con métricas clave y análisis de tendencias.
    </p>
    <div class="project-tech">
        <span class="tech-tag">Node.js</span>
        <span class="tech-tag">React</span>
        <span class="tech-tag">PostgreSQL</span>
        <span class="tech-tag">Docker</span>
    </div>
    <div class="project-impact">
        <p>Reducción del 40% en tiempo de gestión de inventario</p>
    </div>
</div>
```

## 💼 Agregar Más Experiencias Laborales

Copia este bloque dentro de `<div class="timeline">`:

```html
<!-- Nueva Experiencia -->
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <span class="timeline-date">2024 - 2025</span>
        <h3 class="timeline-title">Desarrollador Full Stack</h3>
        <h4 class="timeline-company">Nombre de la Empresa</h4>
        <p class="timeline-description">
            Desarrollo de aplicaciones web escalables utilizando tecnologías modernas. 
            Implementación de arquitecturas de microservicios, integración continua y 
            despliegue automatizado. Colaboración con equipos multidisciplinarios para 
            entregar soluciones de alta calidad.
        </p>
        <div class="timeline-tags">
            <span class="tag">React</span>
            <span class="tag">Node.js</span>
            <span class="tag">AWS</span>
            <span class="tag">CI/CD</span>
            <span class="tag">Microservicios</span>
        </div>
    </div>
</div>
```

## 🎓 Agregar Más Certificaciones

Copia estos elementos dentro de `<div class="certifications-grid">`:

```html
<div class="cert-item">✓ AWS Certified Solutions Architect</div>
<div class="cert-item">✓ Scrum Master Certified</div>
<div class="cert-item">✓ Docker & Kubernetes Fundamentals</div>
<div class="cert-item">✓ Advanced SQL & Database Design</div>
```

## 🛠️ Agregar Más Casos de Uso

Copia estos bloques dentro de `<div class="cases-grid">`:

```html
<div class="case-card">
    <div class="case-icon">🔐</div>
    <h4 class="case-title">Implementación de Seguridad</h4>
    <p class="case-description">
        Implementación de OAuth 2.0 y JWT para autenticación segura, análisis de 
        vulnerabilidades y aplicación de mejores prácticas de seguridad.
    </p>
</div>

<div class="case-card">
    <div class="case-icon">🚀</div>
    <h4 class="case-title">Migración a Cloud</h4>
    <p class="case-description">
        Migración exitosa de infraestructura on-premise a AWS, mejorando escalabilidad 
        y reduciendo costos operativos.
    </p>
</div>

<div class="case-card">
    <div class="case-icon">🤖</div>
    <h4 class="case-title">Automatización de Testing</h4>
    <p class="case-description">
        Implementación de suite de pruebas automatizadas con Selenium y Jest, 
        reduciendo tiempo de QA en un 60%.
    </p>
</div>
```

## 💻 Agregar Más Habilidades

Copia este bloque completo dentro de `<div class="skills-grid">`:

```html
<!-- Nueva Categoría de Habilidades -->
<div class="skill-category">
    <h3 class="skill-category-title">Frontend</h3>
    <div class="skill-items">
        <span class="skill-item">React</span>
        <span class="skill-item">Vue.js</span>
        <span class="skill-item">HTML5</span>
        <span class="skill-item">CSS3</span>
        <span class="skill-item">Tailwind CSS</span>
    </div>
</div>
```

## 📱 Agregar Sección de Redes Sociales

Agrega esto después de la sección de contacto:

```html
<!-- Redes Sociales -->
<section class="section social-media">
    <div class="container">
        <h2 class="section-title">Sígueme</h2>
        <div class="social-links">
            <a href="https://github.com/tu-usuario" target="_blank" class="social-link">
                <span class="social-icon">💻</span>
                <span class="social-name">GitHub</span>
            </a>
            <a href="https://linkedin.com/in/tu-perfil" target="_blank" class="social-link">
                <span class="social-icon">💼</span>
                <span class="social-name">LinkedIn</span>
            </a>
            <a href="https://twitter.com/tu-usuario" target="_blank" class="social-link">
                <span class="social-icon">🐦</span>
                <span class="social-name">Twitter</span>
            </a>
        </div>
    </div>
</section>
```

Y agrega estos estilos en `css/styles.css`:

```css
.social-links {
    display: flex;
    justify-content: center;
    gap: var(--spacing-md);
    flex-wrap: wrap;
}

.social-link {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-xs);
    padding: var(--spacing-md);
    background: white;
    border-radius: 16px;
    text-decoration: none;
    color: var(--color-text);
    box-shadow: var(--shadow-sm);
    transition: all var(--transition-base);
    min-width: 120px;
}

.social-link:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-lg);
}

.social-icon {
    font-size: 2.5rem;
}

.social-name {
    font-weight: 600;
    font-size: var(--font-size-sm);
}
```

## 🏆 Agregar Sección de Logros

```html
<!-- Logros -->
<section class="section achievements">
    <div class="container">
        <h2 class="section-title">Logros Destacados</h2>
        <div class="achievements-grid">
            <div class="achievement-card">
                <div class="achievement-icon">🏆</div>
                <h3 class="achievement-title">Mejor Proyecto del Año</h3>
                <p class="achievement-description">
                    Reconocimiento por desarrollo de sistema que mejoró eficiencia en 50%
                </p>
                <span class="achievement-year">2024</span>
            </div>
            
            <div class="achievement-card">
                <div class="achievement-icon">⭐</div>
                <h3 class="achievement-title">Certificación AWS</h3>
                <p class="achievement-description">
                    AWS Certified Solutions Architect - Associate
                </p>
                <span class="achievement-year">2024</span>
            </div>
            
            <div class="achievement-card">
                <div class="achievement-icon">🎯</div>
                <h3 class="achievement-title">Líder de Proyecto</h3>
                <p class="achievement-description">
                    Liderazgo exitoso de equipo de 5 desarrolladores
                </p>
                <span class="achievement-year">2023</span>
            </div>
        </div>
    </div>
</section>
```

Estilos para logros:

```css
.achievements-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: var(--spacing-md);
}

.achievement-card {
    background: white;
    padding: var(--spacing-md);
    border-radius: 16px;
    box-shadow: var(--shadow-sm);
    text-align: center;
    transition: all var(--transition-base);
    position: relative;
    overflow: hidden;
}

.achievement-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #fbbf24, #f59e0b);
    transform: scaleX(0);
    transition: transform var(--transition-base);
}

.achievement-card:hover::before {
    transform: scaleX(1);
}

.achievement-card:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-lg);
}

.achievement-icon {
    font-size: 3rem;
    margin-bottom: var(--spacing-sm);
}

.achievement-title {
    font-size: var(--font-size-md);
    font-weight: 600;
    color: var(--color-text);
    margin-bottom: var(--spacing-xs);
}

.achievement-description {
    font-size: var(--font-size-sm);
    color: var(--color-text-light);
    line-height: 1.6;
    margin-bottom: var(--spacing-sm);
}

.achievement-year {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    background: var(--color-bg-alt);
    color: var(--color-primary);
    font-size: var(--font-size-xs);
    font-weight: 600;
    border-radius: 12px;
}
```

## 📝 Agregar Sección de Blog/Artículos

```html
<!-- Blog -->
<section class="section blog">
    <div class="container">
        <h2 class="section-title">Artículos Recientes</h2>
        <div class="blog-grid">
            <article class="blog-card">
                <div class="blog-date">15 Mar 2025</div>
                <h3 class="blog-title">Mejores Prácticas en APIs RESTful</h3>
                <p class="blog-excerpt">
                    Guía completa sobre cómo diseñar APIs RESTful escalables y mantenibles...
                </p>
                <a href="#" class="blog-link">Leer más →</a>
            </article>
            
            <article class="blog-card">
                <div class="blog-date">10 Mar 2025</div>
                <h3 class="blog-title">Automatización de Testing con Jest</h3>
                <p class="blog-excerpt">
                    Cómo implementar una suite completa de pruebas automatizadas...
                </p>
                <a href="#" class="blog-link">Leer más →</a>
            </article>
        </div>
    </div>
</section>
```

Estilos para blog:

```css
.blog-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: var(--spacing-md);
}

.blog-card {
    background: white;
    padding: var(--spacing-md);
    border-radius: 16px;
    box-shadow: var(--shadow-sm);
    transition: all var(--transition-base);
}

.blog-card:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-lg);
}

.blog-date {
    font-size: var(--font-size-xs);
    color: var(--color-primary);
    font-weight: 600;
    margin-bottom: var(--spacing-xs);
}

.blog-title {
    font-size: var(--font-size-lg);
    font-weight: 600;
    color: var(--color-text);
    margin-bottom: var(--spacing-sm);
}

.blog-excerpt {
    font-size: var(--font-size-sm);
    color: var(--color-text-light);
    line-height: 1.7;
    margin-bottom: var(--spacing-sm);
}

.blog-link {
    color: var(--color-primary);
    text-decoration: none;
    font-weight: 600;
    font-size: var(--font-size-sm);
    transition: color var(--transition-fast);
}

.blog-link:hover {
    color: var(--color-primary-dark);
}
```

## 🎨 Variaciones de Botones

Agrega estos estilos para más opciones de botones:

```css
.btn-outline {
    background: transparent;
    color: var(--color-primary);
    border: 2px solid var(--color-primary);
}

.btn-outline:hover {
    background: var(--color-primary);
    color: white;
}

.btn-ghost {
    background: transparent;
    color: var(--color-text);
}

.btn-ghost:hover {
    background: var(--color-bg-alt);
}

.btn-success {
    background: #10b981;
    color: white;
}

.btn-success:hover {
    background: #059669;
}

.btn-danger {
    background: #ef4444;
    color: white;
}

.btn-danger:hover {
    background: #dc2626;
}
```

## 💡 Tips de Uso

1. **Copia el código HTML** y pégalo en la ubicación indicada en `index.html`
2. **Copia los estilos CSS** y pégalos al final de `css/styles.css`
3. **Personaliza el contenido** con tu información real
4. **Prueba en el navegador** para verificar que todo funciona
5. **Ajusta colores y espaciados** según tu preferencia

## 🔄 Orden Recomendado de Secciones

1. Hero
2. Sobre mí
3. Experiencia
4. Proyectos
5. Casos destacados
6. Habilidades
7. Logros (opcional)
8. Blog/Artículos (opcional)
9. Formación
10. Redes Sociales (opcional)
11. Contacto

---

**Recuerda**: Mantén el portafolio limpio y enfocado. No agregues todas las secciones si no tienes contenido de calidad para llenarlas.
