# Brasa Café

Landing page de un tostador de café de especialidad inventado, maquetada con **Tailwind CSS v4** (configuración CSS-first, sin `tailwind.config.js`). Mobile-first, con modo oscuro manual y un sistema de diseño propio.

## Cómo arrancarlo

```bash
npm install
npm run build   # genera dist/styles.css (minificado)
npm run dev     # modo watch mientras trabajas
```

Después abre `index.html` en el navegador. `dist/` no se versiona: se genera con el build.

## Estructura

```
index.html           # marcado de la página
src/css/main.css     # @import "tailwindcss" + variante dark
src/css/theme.css    # @theme: colores, tipografía, radios, espaciado, animación
src/js/main.js       # punto de entrada
src/js/menu.js       # menú móvil
src/js/tema.js       # alternar modo oscuro
```

## Decisiones de diseño

- **Tokens en `@theme`**: paleta `brasa` (acento) y `tierra` (neutros cálidos), `--radius-card`, `--shadow-card` y `--spacing-section`. Así se usan como `bg-brasa-600`, `rounded-card`, `py-section`.
- **Mobile-first**: se escribe para 360 px y se amplía con `sm:`, `md:` y `lg:`.
- **Flex vs Grid**: Grid para las colecciones de tarjetas (cafés, planes, opiniones, hero); Flex para filas de una dimensión (cabecera, estadísticas, pasos, formulario).
- **Modo oscuro**: `@custom-variant dark` basado en la clase `.dark` de `<html>`, para poder tener botón manual además de respetar `prefers-color-scheme`.
- **Bonus**: `--animate-aparecer` y su `@keyframes` están dentro de `@theme`, por lo que existe la utilidad `animate-aparecer` (con `motion-safe:`).

## Uso de IA

He usado Claude (Anthropic).

La utilicé mayoritariamente para depurar errores, le pegué los mensajes de la consola y me señaló las posibles causas y soluciones para resolverlos.
Le pedí ayuda con la estructura de las carpetas.
Me ayudó con el estilo de la página y con los textos de relleno.
También me ayudó a comentar el código, que yo después revisé.

Verifiqué lo generado compilando el CSS, comprobando que no hay desbordamiento horizontal y revisando capturas a 360, 768 y 1280 px en claro y oscuro. Repasé cada clase para entender qué hace.

## Autopsia

1. **Modo oscuro con clase `.dark` y JavaScript** en lugar de solo `prefers-color-scheme`. Ganas un botón manual y recordar la elección, pero añades JS, un script inline en `<head>` para evitar el parpadeo y `localStorage`. Alternativa descartada: usar solo la media query, que es más simple y no necesita JS pero no deja elegir.
2. **Todo el marcado en un único `index.html` con clases repetidas** (por ejemplo, las tres tarjetas de plan), en lugar de extraerlas con `@apply` o componentes. Es muy explícito y fiel a utility-first, pero duplica clases. Alternativa descartada: `@apply` en una clase `.card`, que centraliza el estilo pero va contra la filosofía de la asignatura.
