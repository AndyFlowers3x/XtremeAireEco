# XpressAire - Tema Shopify Online Store 2.0

Tema completo para tienda de equipos y refacciones HVAC (Aire Acondicionado).
Diseño moderno, optimizado para conversión, con identidad azul + rojo.

---

## Estructura del Tema

```
xpressaire-theme/
├── assets/
│   ├── xpressaire.css          # Estilos principales + animaciones
│   └── xpressaire.js           # JavaScript (carrito, búsqueda, animaciones)
├── config/
│   ├── settings_schema.json    # Configuración del tema (colores, WhatsApp, SEO)
│   └── settings_data.json      # Valores por defecto
├── layout/
│   ├── theme.liquid             # Layout principal (header, footer, cart drawer, WhatsApp)
│   └── password.liquid          # Layout para página de contraseña
├── locales/
│   └── es.default.json          # Traducciones en español
├── sections/
│   ├── hero-banner.liquid       # Hero principal
│   ├── featured-categories.liquid # Categorías destacadas
│   ├── featured-products.liquid # Productos destacados
│   ├── benefits.liquid          # Sección de beneficios
│   ├── testimonials.liquid      # Slider de testimonios
│   ├── cta-final.liquid         # Llamado a la acción final
│   ├── product-main.liquid      # Página de producto (metafields, specs, structured data)
│   ├── collection-main.liquid   # Página de colección (filtros, grid)
│   ├── cart-main.liquid         # Página de carrito
│   ├── page-main.liquid         # Páginas estáticas
│   ├── blog-main.liquid         # Blog
│   ├── article-main.liquid      # Artículo individual
│   ├── search-main.liquid       # Resultados de búsqueda
│   ├── 404-main.liquid          # Página 404
│   ├── password-main.liquid     # Página de contraseña
│   ├── list-collections-main.liquid # Lista de colecciones
│   ├── customer-login.liquid    # Inicio de sesión
│   ├── customer-register.liquid # Registro
│   ├── customer-account.liquid  # Mi cuenta
│   ├── customer-order.liquid    # Detalle de pedido
│   └── customer-addresses.liquid # Direcciones
├── snippets/
│   ├── product-card.liquid      # Tarjeta de producto reutilizable
│   └── seo-structured-data.liquid # Datos estructurados JSON-LD
├── templates/
│   ├── index.json               # Homepage
│   ├── product.json             # Producto
│   ├── collection.json          # Colección
│   ├── cart.json                # Carrito
│   ├── page.json                # Página
│   ├── blog.json                # Blog
│   ├── article.json             # Artículo
│   ├── search.json              # Búsqueda
│   ├── 404.json                 # Error 404
│   ├── password.json            # Contraseña
│   ├── list-collections.json    # Lista de colecciones
│   └── customers/
│       ├── login.json
│       ├── register.json
│       ├── account.json
│       ├── order.json
│       └── addresses.json
└── README.md
```

---

## Instalación

### Opción 1: Shopify CLI (Recomendado)

```bash
# 1. Instalar Shopify CLI
npm install -g @shopify/cli @shopify/theme

# 2. Autenticarse
shopify auth login --store tu-tienda.myshopify.com

# 3. Subir el tema
cd xpressaire-theme
shopify theme push

# 4. O para desarrollo local con hot-reload
shopify theme dev
```

### Opción 2: Subida manual (ZIP)

1. Comprimir la carpeta `xpressaire-theme` en un archivo `.zip`
2. Ir a **Shopify Admin → Tienda online → Temas**
3. Click en **"Agregar tema" → "Subir archivo zip"**
4. Seleccionar el archivo y esperar la carga
5. Click en **"Publicar"**

---

## Configuración Post-Instalación

### 1. Pasarelas de Pago

#### PayPal Express Checkout
1. Ir a **Configuración → Pagos** en Shopify Admin
2. En la sección **PayPal**, click en **"Activar PayPal"**
3. Iniciar sesión con tu cuenta PayPal Business
4. Activar **"PayPal Express Checkout"** para checkout acelerado
5. El botón de PayPal aparecerá automáticamente en producto y checkout

#### Mercado Pago
1. Ir a **Configuración → Pagos**
2. En **"Proveedores de pago alternativos"**, buscar **"Mercado Pago"**
3. Click en **"Activar"** e iniciar sesión con tu cuenta de Mercado Pago
4. Configurar métodos aceptados:
   - Tarjeta de crédito/débito
   - OXXO (pago en efectivo)
   - Transferencia bancaria
5. Activar **cuotas sin interés** si tu cuenta lo permite
6. Verificar que la moneda esté en **MXN**

#### Moneda MXN
1. Ir a **Configuración → General**
2. En **"Moneda de la tienda"**, seleccionar **"Peso mexicano (MXN)"**
3. Configurar formato: `${{amount}} MXN`

### 2. WhatsApp Flotante

1. Ir a **Tienda online → Temas → Personalizar**
2. En el panel izquierdo, ir a **"Configuración del tema"** (ícono de engranaje)
3. Buscar la sección **"WhatsApp"**
4. Configurar:
   - **Activar**: ✅
   - **Número**: Tu número con código de país (ej: `5215512345678`)
   - **Mensaje**: `Hola, quiero información sobre un equipo de aire acondicionado.`

### 3. Metafields para Especificaciones Técnicas

Crear los siguientes metafields en **Configuración → Datos personalizados → Productos**:

| Nombre | Namespace.Key | Tipo |
|--------|--------------|------|
| BTU | `custom.btu` | Texto de una línea |
| SEER | `custom.seer` | Texto de una línea |
| Voltaje | `custom.voltaje` | Texto de una línea |
| Garantía | `custom.garantia` | Texto de una línea |
| Compatibilidad | `custom.compatibilidad` | Texto de una línea |
| Peso | `custom.peso` | Texto de una línea |

**Pasos:**
1. Ir a **Configuración → Datos personalizados**
2. Click en **"Productos"**
3. Click en **"Agregar definición"** para cada metafield
4. Llenar nombre, namespace/key y tipo
5. Al editar productos, los campos aparecerán en la sección de metafields

### 4. Menú de Navegación

Crear el menú principal en **Tienda online → Navegación**:

**Menú principal (`main-menu`):**
- Mini Splits → `/collections/mini-splits`
- Aires Centrales → `/collections/aires-centrales`
- Termostatos → `/collections/termostatos`
- Refacciones → `/collections/refacciones`
- Filtros y Accesorios → `/collections/filtros-accesorios`

**Menú footer (`footer`):**
- Mini Splits → `/collections/mini-splits`
- Aires Centrales → `/collections/aires-centrales`
- Termostatos → `/collections/termostatos`
- Refacciones → `/collections/refacciones`

### 5. Colecciones Recomendadas

Crear las siguientes colecciones en **Productos → Colecciones**:

| Colección | Handle | Condición |
|-----------|--------|-----------|
| Mini Splits | `mini-splits` | Tipo = Mini Split |
| Aires Centrales | `aires-centrales` | Tipo = Aire Central |
| Termostatos | `termostatos` | Tipo = Termostato |
| Refacciones | `refacciones` | Tipo = Refacción |
| Filtros y Accesorios | `filtros-accesorios` | Tipo = Filtro OR Accesorio |
| Promociones | `promociones` | Tag = promocion |

### 6. Etiquetas (Tags) para Badges Automáticos

Al crear productos, usar estos tags para activar badges:

| Tag | Badge que muestra |
|-----|-------------------|
| `mas-vendido` | 🔴 Más Vendido |
| `ahorro-energetico` | 🟢 Ahorro Energético |
| `nuevo` | 🔵 Nuevo |
| `recomendado` | 🟡 Recomendado por Técnicos |

### 7. Páginas Estáticas

Crear en **Tienda online → Páginas**:

- **Contacto** (handle: `contacto`)
- **Envíos** (handle: `envios`)
- **Devoluciones** (handle: `devoluciones`)
- **Garantía** (handle: `garantia`)
- **Preguntas Frecuentes** (handle: `preguntas-frecuentes`)

### 8. Personalización Visual

1. Ir a **Tienda online → Temas → Personalizar**
2. En **"Configuración del tema"**:
   - **Color principal**: `#0056B3` (azul confianza)
   - **Color de acción**: `#E63946` (rojo CTA)
   - **Fondo**: `#FFFFFF` (blanco limpio)
   - **Texto**: `#1A1A2E` (oscuro profesional)
3. Subir logo de XpressAire si está disponible
4. Configurar favicon

---

## Características Incluidas

### Diseño y UX
- ✅ Fondo blanco limpio con identidad azul + rojo
- ✅ Diseño 100% responsive (móvil, tablet, desktop)
- ✅ Tarjetas con sombras suaves y efecto elevado
- ✅ Tipografía Inter (moderna y legible)

### Animaciones
- ✅ Fade-in al hacer scroll (IntersectionObserver)
- ✅ Hover lift en tarjetas de producto (+6px)
- ✅ Animación en botón "Agregar al carrito" (pulse + color verde)
- ✅ Carrito lateral deslizante con overlay
- ✅ Microinteracciones en botones (shine effect)
- ✅ Transiciones suaves entre páginas (pageIn)
- ✅ Pulse en botón de WhatsApp
- ✅ Badge flotante animado en hero

### Secciones Editables (Homepage)
- ✅ Hero Banner con CTA dual
- ✅ Categorías destacadas (5 con íconos SVG)
- ✅ Productos destacados (grid con badges automáticos)
- ✅ Beneficios (4 cards con íconos)
- ✅ Testimonios (slider con autoplay)
- ✅ CTA final

### eCommerce
- ✅ Carrito lateral (drawer) animado
- ✅ Barra sticky "Agregar al carrito" en móvil
- ✅ Búsqueda predictiva (suggest API)
- ✅ Filtros por precio, marca y categoría
- ✅ Paginación en colecciones
- ✅ Badges automáticos por tags
- ✅ Metafields para specs técnicas (BTU, SEER, Voltaje, etc.)
- ✅ Íconos de pago seguro en producto y checkout
- ✅ Express checkout (PayPal + Mercado Pago)

### SEO
- ✅ Datos estructurados JSON-LD (Organization, Product, BreadcrumbList, WebSite)
- ✅ Meta tags dinámicos (title, description, canonical)
- ✅ Breadcrumbs en producto y colección
- ✅ Imágenes con alt text y lazy loading
- ✅ Semántica HTML5 correcta

### Integraciones
- ✅ WhatsApp flotante con mensaje precargado
- ✅ PayPal Express Checkout (configuración en admin)
- ✅ Mercado Pago (configuración en admin)
- ✅ Redes sociales en footer

---

## Soporte

Para dudas sobre la configuración del tema, contactar al equipo de desarrollo.

**Versión:** 1.0.0
**Compatibilidad:** Shopify Online Store 2.0
**Idioma:** Español (México)
