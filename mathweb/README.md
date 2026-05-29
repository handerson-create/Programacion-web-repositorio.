# MathWeb — Fibonacci & Números Primos

Proyecto web interactivo que aplica la serie de Fibonacci y los números primos a problemas del mundo real.

## 📁 Estructura del proyecto

```
mathweb/
├── index.html              → Página principal / Home
├── css/
│   └── styles.css          → Estilos globales (paleta, componentes, responsivo)
├── js/
│   ├── global.js           → Canvas animado, navbar, scroll-reveal, utilidades
│   └── navbar.js           → Referencia de navbar (no requiere servidor)
├── pages/
│   ├── primos.html         → Página de Números Primos
│   ├── fibonacci.html      → Página de Fibonacci
│   └── combinado.html      → Página combinada Fibonacci + Primos
└── README.md
```

## 🚀 Cómo usar

1. Abrir `index.html` en cualquier navegador moderno
2. No requiere servidor — funciona como archivos locales
3. Para publicar: subir la carpeta completa a GitHub Pages, Netlify o Vercel

## 📄 Páginas

### 🏠 index.html — Inicio
- Presentación general del proyecto
- Verificador rápido de números primos
- Navegación a las 3 secciones temáticas
- Canvas animado con espiral de Fibonacci

### 🔐 pages/primos.html — Números Primos
**App 1: Verificador de Seguridad de Clave**
- Determina si un número es primo
- Evalúa nivel de seguridad criptográfica
- Muestra divisores y análisis detallado

**App 2: Simulador de Cifrado RSA**
- Genera claves RSA con primos pequeños
- Cifra y descifra mensajes numéricos
- Explica el algoritmo paso a paso

### 🌿 pages/fibonacci.html — Fibonacci
**App 1: Plan de Ahorro Fibonacci**
- Calcula depósitos mensuales siguiendo la secuencia
- Tabla detallada mes a mes
- Comparación con meta de ahorro

**App 2: Simulador de Crecimiento Poblacional**
- Modelo original de Fibonacci (conejos, 1202)
- Simula bacterias, abejas, plantas
- Calcula convergencia hacia la razón áurea φ

### 🌀 pages/combinado.html — Fibonacci + Primos
**App 1: Explorador Fibonacci–Primo**
- Genera n términos de Fibonacci
- Detecta cuáles son también primos
- Tabla, chips visuales y estadísticas

**App 2: Espiral Áurea con Primos Destacados**
- Visualización animada en canvas
- Primos-Fibonacci resaltados con brillo
- Dos modos: espiral y distribución polar

## ⚙️ Tecnologías

| Tecnología | Uso |
|-----------|-----|
| HTML5 semántico | Estructura de páginas |
| CSS3 + Variables | Diseño, paleta, responsivo |
| JavaScript ES6+ | Lógica matemática, DOM, animaciones |
| Canvas API | Fondo animado, espiral interactiva |
| IntersectionObserver | Scroll-reveal |
| `document.getElementById()` | Toda interacción con el DOM |

## 🎨 Paleta de colores

| Color | Valor | Uso |
|-------|-------|-----|
| Fondo oscuro | `#0b0e1a` | Fondo principal |
| Dorado | `#f5c542` | Acento primario, logo |
| Cian | `#3be8e0` | Acento secundario |
| Rojo-prima | `#ff6b6b` | Números primos |
| Azul-fib | `#6bcbff` | Fibonacci |
| Violeta-combo | `#c77dff` | Combinado |

## 📋 Restricciones cumplidas

- ✅ `document.getElementById()` para toda interacción con HTML
- ✅ Formularios con validación para ingreso de datos
- ✅ Resultados mostrados en pantalla (no solo consola)
- ✅ Diseño responsivo (móvil, tablet, escritorio)
- ✅ Código propio, organizado y comentado
- ✅ Algoritmo Fibonacci implementado sin vectores (variables simples)
- ✅ Verificación de primos con bucle simple

## 📚 Créditos

Desafío Web 2025 · Matemáticas aplicadas al mundo real  
Serie de Fibonacci · Números Primos · Criptografía · Biología · Finanzas
