# Portafolio Profesional - Rodrigo Quezada

Portafolio profesional moderno y elegante con animaciones suaves y diseño premium.

## 🚀 Características

- Diseño moderno y elegante inspirado en sitios premium
- Animaciones suaves y transiciones fluidas
- Totalmente responsivo (móvil, tablet, desktop)
- Efectos parallax sutiles
- Animaciones al hacer scroll
- Efecto 3D en cards al pasar el mouse
- Optimizado para rendimiento
- Código limpio y bien comentado

## 📁 Estructura del Proyecto

```
portfolio/
├── index.html          # Estructura principal del sitio
├── css/
│   └── styles.css      # Estilos y animaciones
├── js/
│   └── main.js         # Funcionalidad e interactividad
├── assets/             # Carpeta para imágenes y archivos
│   └── (tus archivos aquí)
└── README.md           # Este archivo
```

## 🛠️ Instalación y Uso

1. **Descarga o clona** todos los archivos manteniendo la estructura de carpetas

2. **Edita los enlaces** en `js/main.js`:
   ```javascript
   const CONFIG = {
       cvLink: 'https://tu-enlace-al-cv.pdf',
       githubLink: 'https://github.com/tu-usuario',
   };
   ```

3. **Personaliza el contenido** en `index.html`:
   - Actualiza textos si lo deseas
   - Agrega más proyectos o experiencias
   - Modifica información de contacto

4. **Abre** `index.html` en tu navegador

¡Listo! Tu portafolio está funcionando.

## 🎨 Personalización

### Cambiar Colores

Edita las variables CSS en `css/styles.css`:

```css
:root {
    --color-primary: #0071e3;        /* Color principal */
    --color-primary-dark: #0055b3;   /* Color principal oscuro */
    --color-secondary: #1d1d1f;      /* Color secundario */
    --color-accent: #06c;            /* Color de acento */
}
```

### Agregar Imágenes

1. Coloca tus imágenes en la carpeta `assets/`
2. Referéncialas en el HTML:
   ```html
   <img src="assets/tu-imagen.jpg" alt="Descripción">
   ```

### Modificar Animaciones

En `css/styles.css`, ajusta las variables de transición:

```css
:root {
    --transition-fast: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-base: 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    --transition-slow: 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
```

## 📱 Responsividad

El sitio se adapta automáticamente a:
- 📱 Móviles (< 480px)
- 📱 Tablets (480px - 768px)
- 💻 Desktop (> 768px)

## ✨ Funcionalidades JavaScript

- **Navegación con scroll**: La barra de navegación cambia al hacer scroll
- **Smooth scroll**: Navegación suave entre secciones
- **Animaciones al scroll**: Los elementos aparecen al entrar en el viewport
- **Contador animado**: Las estadísticas se animan al aparecer
- **Efecto parallax**: Movimiento sutil en el hero
- **Efecto 3D en cards**: Las tarjetas responden al movimiento del mouse

## 🔧 Edición Rápida

### Cambiar Información de Contacto

En `index.html`, busca la sección de contacto y actualiza:

```html
<a href="mailto:tu-email@ejemplo.com" class="contact-card">
<a href="tel:+56912345678" class="contact-card">
<a href="https://linkedin.com/in/tu-perfil" class="contact-card">
```

### Agregar Más Proyectos

Copia y pega este bloque en la sección de proyectos:

```html
<div class="project-card">
    <div class="project-header">
        <h3 class="project-title">Nombre del Proyecto</h3>
        <span class="project-type">Tipo</span>
    </div>
    <p class="project-description">
        Descripción del proyecto...
    </p>
    <div class="project-tech">
        <span class="tech-tag">Tecnología 1</span>
        <span class="tech-tag">Tecnología 2</span>
    </div>
</div>
```

### Agregar Más Experiencias

Copia este bloque en la sección de experiencia:

```html
<div class="timeline-item">
    <div class="timeline-marker"></div>
    <div class="timeline-content">
        <span class="timeline-date">Fecha</span>
        <h3 class="timeline-title">Cargo</h3>
        <h4 class="timeline-company">Empresa</h4>
        <p class="timeline-description">
            Descripción...
        </p>
        <div class="timeline-tags">
            <span class="tag">Habilidad 1</span>
            <span class="tag">Habilidad 2</span>
        </div>
    </div>
</div>
```

## 🌐 Publicación

### Opción 1: GitHub Pages (Gratis)
1. Sube el proyecto a un repositorio de GitHub
2. Ve a Settings > Pages
3. Selecciona la rama main
4. Tu sitio estará en `https://tu-usuario.github.io/nombre-repo`

### Opción 2: Netlify (Gratis)
1. Arrastra la carpeta del proyecto a netlify.com
2. Tu sitio estará publicado en minutos

### Opción 3: Vercel (Gratis)
1. Conecta tu repositorio de GitHub
2. Vercel lo desplegará automáticamente

## 📝 Notas Importantes

- **CV Link**: Recuerda subir tu CV a algún servicio (Google Drive, Dropbox) y agregar el enlace en `js/main.js`
- **GitHub**: Si no tienes GitHub público, puedes eliminar esa card del contacto
- **Imágenes**: El sitio funciona sin imágenes, pero puedes agregar fotos de proyectos si lo deseas
- **SEO**: Considera agregar meta tags en el `<head>` para mejorar el SEO

## 🎯 Próximos Pasos

1. ✅ Editar enlaces en `js/main.js`
2. ✅ Revisar y personalizar textos
3. ✅ Agregar tu CV
4. ✅ Probar en diferentes dispositivos
5. ✅ Publicar en línea

## 💡 Tips

- Mantén los textos concisos y profesionales
- Usa verbos de acción en las descripciones
- Actualiza regularmente con nuevos proyectos
- Prueba el sitio en diferentes navegadores
- Optimiza las imágenes antes de subirlas (usa WebP si es posible)

## 📧 Soporte

Si tienes dudas sobre cómo editar algo específico, revisa los comentarios en el código. Cada sección está bien documentada.

---

**Desarrollado con atención al detalle y enfoque en la experiencia del usuario** ✨
