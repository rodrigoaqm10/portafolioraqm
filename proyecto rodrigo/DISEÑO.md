# 🎨 Documentación de Diseño

Este documento explica las decisiones de diseño y el sistema visual del portafolio.

## 🎯 Filosofía de Diseño

El portafolio está diseñado siguiendo estos principios:

1. **Minimalismo Premium** - Menos es más, pero con atención al detalle
2. **Jerarquía Visual Clara** - Guiar la atención del usuario naturalmente
3. **Movimiento Sutil** - Animaciones que mejoran, no distraen
4. **Profesionalismo Tecnológico** - Transmitir competencia técnica
5. **Accesibilidad** - Legible y usable para todos

---

## 🎨 Sistema de Colores

### Paleta Principal

```css
Azul Principal:    #0071e3  /* Confianza, profesionalismo, tecnología */
Azul Oscuro:       #0055b3  /* Hover states, énfasis */
Azul Acento:       #06c     /* Detalles, links */

Gris Oscuro:       #1d1d1f  /* Texto principal, fondos oscuros */
Gris Medio:        #6e6e73  /* Texto secundario */
Gris Claro:        #86868b  /* Texto terciario */

Blanco:            #ffffff  /* Fondo principal */
Gris Muy Claro:    #f5f5f7  /* Fondo alternativo */
Borde:             #d2d2d7  /* Separadores sutiles */
```

### Uso de Colores

- **Azul Principal**: Botones primarios, enlaces, elementos interactivos
- **Gris Oscuro**: Texto principal, títulos
- **Gris Medio**: Descripciones, texto secundario
- **Blanco/Gris Claro**: Fondos alternados para separar secciones

### Contraste

Todos los colores cumplen con WCAG AA:
- Texto principal: 16:1 (AAA)
- Texto secundario: 7:1 (AA)
- Elementos interactivos: 4.5:1 (AA)

---

## 📐 Espaciado y Ritmo

### Sistema de Espaciado

```css
--spacing-xs:   0.5rem   (8px)   /* Espacios muy pequeños */
--spacing-sm:   1rem     (16px)  /* Espacios pequeños */
--spacing-md:   2rem     (32px)  /* Espacios medianos */
--spacing-lg:   4rem     (64px)  /* Espacios grandes */
--spacing-xl:   6rem     (96px)  /* Espacios muy grandes */
--spacing-xxl:  8rem     (128px) /* Espacios entre secciones */
```

### Aplicación

- **Entre secciones**: 8rem (128px)
- **Dentro de secciones**: 4rem (64px)
- **Entre elementos**: 2rem (32px)
- **Padding de cards**: 2rem (32px)
- **Gaps en grids**: 2rem (32px)

---

## 🔤 Tipografía

### Fuente Principal: Inter

**Por qué Inter:**
- ✅ Diseñada para pantallas
- ✅ Excelente legibilidad
- ✅ Aspecto moderno y profesional
- ✅ Amplia gama de pesos
- ✅ Gratis y open source

### Escala Tipográfica

```css
--font-size-xs:   0.875rem  (14px)  /* Tags, fechas, detalles */
--font-size-sm:   1rem      (16px)  /* Texto base */
--font-size-md:   1.125rem  (18px)  /* Texto destacado */
--font-size-lg:   1.5rem    (24px)  /* Subtítulos */
--font-size-xl:   2.5rem    (40px)  /* Títulos de sección */
--font-size-xxl:  4rem      (64px)  /* Hero title */
```

### Pesos de Fuente

- **300 (Light)**: Textos muy sutiles
- **400 (Regular)**: Texto base
- **500 (Medium)**: Énfasis ligero
- **600 (Semibold)**: Subtítulos, botones
- **700 (Bold)**: Títulos principales

### Line Height

- Títulos: 1.1 - 1.3 (más compacto)
- Texto base: 1.6 - 1.8 (más legible)

---

## 🎭 Animaciones y Transiciones

### Curvas de Animación

```css
--transition-fast: 0.2s cubic-bezier(0.4, 0, 0.2, 1)
--transition-base: 0.3s cubic-bezier(0.4, 0, 0.2, 1)
--transition-slow: 0.6s cubic-bezier(0.4, 0, 0.2, 1)
```

**cubic-bezier(0.4, 0, 0.2, 1)** = "ease-out"
- Inicio rápido, final suave
- Sensación natural y fluida

### Tipos de Animaciones

1. **Hover States** (0.2s)
   - Cambios de color
   - Transformaciones pequeñas
   - Cambios de opacidad

2. **Scroll Animations** (0.6s)
   - Aparición de elementos
   - Fade in + slide up
   - Activadas por Intersection Observer

3. **Parallax** (continuo)
   - Movimiento sutil en hero
   - Velocidad: 0.3x del scroll

4. **3D Tilt** (0.3s)
   - Efecto en cards al hover
   - Perspectiva: 1000px
   - Rotación máxima: ±20deg

### Principios de Animación

- **Propósito**: Cada animación tiene una razón
- **Sutileza**: Nunca distraen del contenido
- **Rendimiento**: Solo animar transform y opacity
- **Accesibilidad**: Respeta prefers-reduced-motion

---

## 📦 Componentes

### Cards

**Características:**
- Border radius: 16-20px (esquinas suaves)
- Padding: 2rem (espacioso)
- Shadow: Sutil en reposo, pronunciada en hover
- Hover: translateY(-8px a -12px)
- Transición: 0.3s ease-out

**Variantes:**
- Project cards: Borde superior de color en hover
- Case cards: Centradas, con icono grande
- Skill cards: Más compactas, hover sutil

### Botones

**Estilos:**
- Border radius: 24-28px (muy redondeados)
- Padding: 0.875rem 2rem
- Font weight: 600
- Transición: 0.2s

**Variantes:**
- Primary: Fondo azul, sombra de color
- Secondary: Borde, fondo transparente
- Hover: translateY(-2px) + sombra más grande

### Timeline

**Diseño:**
- Línea vertical: 2px, gris claro
- Marcadores: 16px, azul, con borde blanco
- Cards: Fondo blanco, sombra sutil
- Hover: Marcador crece, card se desplaza

---

## 📱 Responsive Design

### Breakpoints

```css
Desktop:  > 768px   (diseño completo)
Tablet:   480-768px (ajustes menores)
Mobile:   < 480px   (layout simplificado)
```

### Estrategia

1. **Desktop First** en el diseño
2. **Mobile Friendly** en la implementación
3. **Fluid Typography** con clamp()
4. **Flexible Grids** con auto-fit/auto-fill

### Ajustes por Dispositivo

**Desktop:**
- Grids de 2-3 columnas
- Navegación horizontal completa
- Animaciones completas
- Hover effects activos

**Tablet:**
- Grids de 2 columnas
- Navegación simplificada
- Animaciones reducidas
- Touch-friendly

**Mobile:**
- Grids de 1 columna
- Navegación oculta/hamburger
- Animaciones mínimas
- Botones grandes (min 44x44px)

---

## 🎯 Jerarquía Visual

### Orden de Importancia

1. **Hero Title** - Lo primero que se ve
2. **Hero CTA** - Acción principal
3. **Section Titles** - Navegación visual
4. **Content Cards** - Información detallada
5. **Supporting Text** - Contexto adicional

### Técnicas Usadas

- **Tamaño**: Elementos importantes son más grandes
- **Peso**: Títulos en bold, texto en regular
- **Color**: Primario para acciones, gris para texto
- **Espaciado**: Más aire alrededor de elementos importantes
- **Contraste**: Alto para elementos clave

---

## 🌊 Flujo Visual

### Recorrido del Usuario

```
1. Hero (Impacto inicial)
   ↓
2. Sobre mí (Contexto)
   ↓
3. Experiencia (Credibilidad)
   ↓
4. Proyectos (Evidencia)
   ↓
5. Habilidades (Capacidades)
   ↓
6. Formación (Respaldo)
   ↓
7. Contacto (Acción)
```

### Elementos de Guía

- **Navegación fija**: Siempre accesible
- **Scroll suave**: Transiciones naturales
- **Animaciones progresivas**: Revelan contenido gradualmente
- **Espaciado generoso**: Respiro visual entre secciones

---

## 🎨 Inspiración y Referencias

### Influencias de Diseño

1. **Apple.com**
   - Espaciado generoso
   - Tipografía fuerte
   - Animaciones sutiles
   - Minimalismo premium

2. **Stripe.com**
   - Gradientes sutiles
   - Microinteracciones
   - Jerarquía clara

3. **Linear.app**
   - Animaciones fluidas
   - Diseño limpio
   - Enfoque en contenido

### Diferenciación

Este portafolio NO es una copia, sino que toma:
- **Principios** de diseño premium
- **Sensación** de calidad y profesionalismo
- **Atención** al detalle

Pero mantiene:
- **Identidad** propia
- **Enfoque** en perfil técnico
- **Personalidad** profesional

---

## 🔍 Detalles Sutiles

### Microinteracciones

1. **Navegación**
   - Línea animada bajo links
   - Backdrop blur en scroll
   - Transición de opacidad

2. **Botones**
   - Elevación en hover
   - Sombra de color
   - Cambio de tono

3. **Cards**
   - Borde superior animado
   - Elevación progresiva
   - Efecto 3D en hover

4. **Tags**
   - Cambio de color en hover
   - Elevación sutil
   - Transición rápida

### Sombras

```css
--shadow-sm:  0 2px 8px rgba(0,0,0,0.04)   /* Sutil */
--shadow-md:  0 4px 16px rgba(0,0,0,0.08)  /* Media */
--shadow-lg:  0 8px 32px rgba(0,0,0,0.12)  /* Pronunciada */
```

**Uso:**
- Reposo: shadow-sm
- Hover: shadow-lg
- Transición suave entre estados

---

## 🎯 Objetivos Logrados

✅ **Profesionalismo**: Diseño serio y confiable
✅ **Modernidad**: Tendencias actuales de diseño
✅ **Elegancia**: Atención al detalle
✅ **Usabilidad**: Fácil de navegar
✅ **Rendimiento**: Carga rápida, animaciones fluidas
✅ **Responsividad**: Funciona en todos los dispositivos
✅ **Accesibilidad**: Contraste adecuado, navegación clara

---

## 💡 Consejos para Mantener el Diseño

1. **Consistencia**: Usa las variables CSS definidas
2. **Espaciado**: Respeta el sistema de espaciado
3. **Colores**: No agregues colores nuevos sin razón
4. **Animaciones**: Mantén la sutileza
5. **Tipografía**: Usa la escala definida

---

**El diseño está pensado para:**
- Impresionar sin ser ostentoso
- Comunicar profesionalismo técnico
- Facilitar la lectura y navegación
- Destacar tu experiencia y habilidades
- Ser memorable y diferenciado
