# 🚀 Guía de Despliegue

Esta guía te ayudará a publicar tu portafolio en internet de forma gratuita.

## 🌐 Opciones de Hosting Gratuito

### 1. GitHub Pages (Recomendado)

**Ventajas:**
- ✅ Completamente gratis
- ✅ HTTPS automático
- ✅ Fácil de actualizar
- ✅ Dominio personalizado gratis

**Pasos:**

1. **Crear cuenta en GitHub** (si no tienes)
   - Ve a [github.com](https://github.com)
   - Regístrate gratis

2. **Crear nuevo repositorio**
   - Click en "New repository"
   - Nombre: `tu-usuario.github.io` (reemplaza tu-usuario con tu nombre de usuario)
   - Marca como "Public"
   - Click en "Create repository"

3. **Subir archivos**
   
   Opción A - Interfaz web:
   - Click en "uploading an existing file"
   - Arrastra todos los archivos de tu portafolio
   - Click en "Commit changes"

   Opción B - Git (línea de comandos):
   ```bash
   git init
   git add .
   git commit -m "Primer commit - Portafolio"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/tu-usuario.github.io.git
   git push -u origin main
   ```

4. **Activar GitHub Pages**
   - Ve a Settings > Pages
   - En "Source", selecciona "main" branch
   - Click en "Save"
   - Espera 2-3 minutos

5. **¡Listo!**
   - Tu sitio estará en: `https://tu-usuario.github.io`

**Dominio personalizado (opcional):**
- Compra un dominio (ej: tudominio.com)
- En Settings > Pages > Custom domain
- Agrega tu dominio
- Configura DNS según instrucciones

---

### 2. Netlify

**Ventajas:**
- ✅ Despliegue instantáneo
- ✅ HTTPS automático
- ✅ Formularios funcionales gratis
- ✅ Muy fácil de usar

**Pasos:**

1. **Crear cuenta**
   - Ve a [netlify.com](https://netlify.com)
   - Regístrate con GitHub, GitLab o email

2. **Desplegar sitio**
   
   Opción A - Drag & Drop:
   - Click en "Add new site" > "Deploy manually"
   - Arrastra la carpeta completa de tu portafolio
   - ¡Listo! Tu sitio está en línea

   Opción B - Desde Git:
   - Sube tu código a GitHub
   - Click en "Add new site" > "Import from Git"
   - Conecta tu repositorio
   - Click en "Deploy"

3. **Configurar dominio**
   - Tu sitio estará en: `nombre-random.netlify.app`
   - Puedes cambiar el nombre en Site settings > Domain management
   - O agregar dominio personalizado

**Características extra:**
- Formularios: Agrega `netlify` al form tag
- Funciones serverless disponibles
- Analytics incluido

---

### 3. Vercel

**Ventajas:**
- ✅ Despliegue ultra rápido
- ✅ HTTPS automático
- ✅ Excelente rendimiento
- ✅ Integración con Git

**Pasos:**

1. **Crear cuenta**
   - Ve a [vercel.com](https://vercel.com)
   - Regístrate con GitHub

2. **Importar proyecto**
   - Click en "Add New" > "Project"
   - Selecciona tu repositorio de GitHub
   - Click en "Import"
   - Click en "Deploy"

3. **¡Listo!**
   - Tu sitio estará en: `tu-proyecto.vercel.app`
   - Puedes agregar dominio personalizado gratis

---

### 4. Cloudflare Pages

**Ventajas:**
- ✅ Red CDN global
- ✅ Muy rápido
- ✅ HTTPS automático
- ✅ Ilimitado ancho de banda

**Pasos:**

1. **Crear cuenta**
   - Ve a [pages.cloudflare.com](https://pages.cloudflare.com)
   - Regístrate gratis

2. **Crear proyecto**
   - Click en "Create a project"
   - Conecta con GitHub
   - Selecciona tu repositorio
   - Click en "Begin setup"
   - Click en "Save and Deploy"

3. **Configurar**
   - Tu sitio estará en: `tu-proyecto.pages.dev`
   - Dominio personalizado disponible

---

## 📋 Preparación Pre-Despliegue

Antes de desplegar, asegúrate de:

### 1. Verificar Enlaces
```javascript
// En js/main.js
const CONFIG = {
    cvLink: 'TU_ENLACE_REAL',  // ✅ Actualizado
    githubLink: 'TU_ENLACE_REAL',  // ✅ Actualizado
};
```

### 2. Optimizar Imágenes
- Comprime imágenes con [TinyPNG](https://tinypng.com)
- Convierte a WebP si es posible
- Tamaño recomendado: < 500KB por imagen

### 3. Probar Localmente
- Abre `index.html` en navegador
- Verifica que todo funciona
- Prueba en móvil y desktop
- Revisa consola (F12) sin errores

### 4. Limpiar Código
- Elimina console.logs innecesarios
- Revisa ortografía
- Verifica que todos los enlaces funcionan

---

## 🔧 Configuración de Dominio Personalizado

Si compraste un dominio (ej: tudominio.com):

### Para GitHub Pages:

1. En tu proveedor de dominio (GoDaddy, Namecheap, etc.)
2. Agrega estos registros DNS:

```
Tipo: A
Host: @
Valor: 185.199.108.153

Tipo: A
Host: @
Valor: 185.199.109.153

Tipo: A
Host: @
Valor: 185.199.110.153

Tipo: A
Host: @
Valor: 185.199.111.153

Tipo: CNAME
Host: www
Valor: tu-usuario.github.io
```

3. En GitHub: Settings > Pages > Custom domain
4. Agrega tu dominio
5. Espera 24-48 horas para propagación DNS

### Para Netlify/Vercel:

1. En el dashboard del servicio
2. Ve a Domain settings
3. Sigue las instrucciones específicas
4. Generalmente solo necesitas agregar un registro CNAME

---

## 📊 Agregar Google Analytics

1. **Crear cuenta**
   - Ve a [analytics.google.com](https://analytics.google.com)
   - Crea una propiedad

2. **Obtener ID de seguimiento**
   - Copia tu ID (ej: G-XXXXXXXXXX)

3. **Agregar al sitio**
   
   En `index.html`, dentro del `<head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🔍 SEO Básico

Agrega en el `<head>` de `index.html`:

```html
<!-- SEO Meta Tags -->
<meta name="description" content="Portafolio profesional de Rodrigo Quezada - Ingeniero en Informática especializado en desarrollo backend, QA y automatización">
<meta name="keywords" content="desarrollador backend, QA, automatización, ingeniero informático, Node.js, Python, Java">
<meta name="author" content="Rodrigo Quezada">
<meta name="robots" content="index, follow">

<!-- Open Graph (Facebook, LinkedIn) -->
<meta property="og:type" content="website">
<meta property="og:title" content="Rodrigo Quezada | Ingeniero en Informática">
<meta property="og:description" content="Portafolio profesional - Desarrollo backend, QA y automatización">
<meta property="og:url" content="https://tu-sitio.com">
<meta property="og:image" content="https://tu-sitio.com/assets/preview.jpg">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Rodrigo Quezada | Ingeniero en Informática">
<meta name="twitter:description" content="Portafolio profesional">
<meta name="twitter:image" content="https://tu-sitio.com/assets/preview.jpg">

<!-- Favicon -->
<link rel="icon" type="image/png" href="assets/favicon.png">
```

---

## 🎯 Crear Imagen de Preview

Para redes sociales, crea una imagen 1200x630px con:
- Tu nombre
- Título profesional
- Diseño limpio y profesional

Guárdala como `assets/preview.jpg`

---

## 🔄 Actualizar el Sitio

### GitHub Pages:
```bash
git add .
git commit -m "Actualización de contenido"
git push
```

### Netlify/Vercel:
- Si conectaste con Git: solo haz push a GitHub
- Si usaste drag & drop: arrastra los archivos nuevamente

---

## ✅ Checklist Post-Despliegue

- [ ] Sitio accesible desde la URL
- [ ] HTTPS funcionando (candado verde)
- [ ] Todos los enlaces funcionan
- [ ] Imágenes cargan correctamente
- [ ] Responsivo en móvil
- [ ] Sin errores en consola
- [ ] Analytics funcionando (si lo agregaste)
- [ ] Compartido en LinkedIn
- [ ] Agregado a CV

---

## 🆘 Solución de Problemas

### El sitio no carga
- Espera 5-10 minutos después del despliegue
- Verifica que los archivos estén en la raíz del repositorio
- Limpia caché del navegador (Ctrl + Shift + R)

### Imágenes no cargan
- Verifica rutas: `assets/imagen.jpg` (no `/assets/imagen.jpg`)
- Asegúrate de que las imágenes estén en la carpeta assets

### CSS/JS no funciona
- Verifica rutas en index.html
- Asegúrate de que las carpetas css/ y js/ existan
- Revisa consola del navegador (F12)

### Dominio personalizado no funciona
- Espera 24-48 horas para propagación DNS
- Verifica registros DNS con [whatsmydns.net](https://whatsmydns.net)
- Asegúrate de haber configurado correctamente en el hosting

---

## 📱 Compartir tu Portafolio

Una vez publicado:

1. **LinkedIn**
   - Agrega URL en sección "Sitio web"
   - Comparte post anunciando tu portafolio

2. **CV**
   - Agrega URL en sección de contacto

3. **Email**
   - Agrega a firma de email

4. **GitHub**
   - Agrega URL en tu perfil
   - Pin el repositorio

---

## 🎉 ¡Felicitaciones!

Tu portafolio está en línea y listo para impresionar a reclutadores y clientes.

**Próximos pasos:**
- Actualiza contenido regularmente
- Agrega nuevos proyectos
- Monitorea analytics
- Pide feedback a colegas

---

**¿Necesitas ayuda?** Revisa la documentación oficial de cada plataforma o busca tutoriales en YouTube.
