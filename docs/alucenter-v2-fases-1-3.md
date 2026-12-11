# ALUCENTER V2: recursos visuales y revisión de dependencias

## Fotografías pendientes

La portada usa `public/hero/perfiles-concepto.svg`, una ilustración original de perfiles genéricos. No representa una referencia concreta ni instalaciones de ALUCENTER. La fotografía existente `public/hero/aluminio-hero.png` no se publica en esta portada porque su procedencia no está confirmada.

| Uso | Fotografía por entregar | Formato de captura sugerido |
| --- | --- | --- |
| Hero, panel derecho | Perfiles de aluminio propios: primeros planos de cantos y secciones, con iluminación que permita distinguir los acabados. Dejar aire alrededor de las piezas para el recorte móvil. | 1800 × 1500 px o superior, horizontal (≈6:5). Composición centrada y utilizable también en 4:3. |
| Destacado de Línea 25 | Dos perfiles reales identificados por referencia y espesor. Para una foto de medición, conservar el contexto y la escala del instrumento. | 1600 × 1200 px o superior, horizontal 4:3. |
| Categorías y futuras fichas | Muestra real por cada categoría; para las fichas, fotos y planos entregados por referencia, con el código y el acabado confirmados. | 1200 × 900 px o superior, horizontal 4:3; fondo neutro y encuadre consistente. |
| Galería empresarial | Almacén, perfiles, recepción de importaciones, medición, accesorios y proyectos terminados con permiso de uso. | 1600 × 1200 px o superior, horizontal 4:3. Las fotos de proyectos pueden entregarse también en 16:9. |

Entregar los originales sin marcas de agua, con descripción y autorización de publicación. Revisar que no aparezcan documentos, datos personales ni cifras de inventario. La galería de `src/app/page.tsx` sólo se renderiza cuando `businessGallery` contiene fotos aprobadas. Cuando se sustituya la ilustración del hero, actualizar también el texto alternativo y retirar su leyenda de ilustración.

## Marca

Los nueve originales se conservan en `public/branding/`. Los derivados WebP de `public/branding/optimized/` mantienen el color y las proporciones, con el margen transparente recortado. `BrandLogo` compone `5 + 4` en escritorio, `5 + 3` en móvil compacto, usa `6` en el menú móvil y `8 + 1` en el pie. También admite logotipo blanco compacto, composición vertical blanca e isotipos independientes. `public/favicon.ico` contiene el isotipo naranja en 16, 32, 48 y 64 píxeles. La composición horizontal original queda como fuente para el Open Graph de la fase SEO.

## Auditoría de seguridad de dependencias

`npm audit --omit=dev` agrupó los avisos bajo **seis paquetes**, no seis vulnerabilidades individuales. La aplicabilidad siguiente se determinó mediante revisión de configuración y código, sin realizar pruebas de explotación.

| Paquete y versión instalada | Versiones corregidas para los avisos reportados | Aplicabilidad al proyecto |
| --- | --- | --- |
| `next` 16.1.1 | Críticos de [Windows](https://github.com/advisories/GHSA-p293-qw3h-jr36) y [AVIF](https://github.com/advisories/GHSA-2xp9-vwfh-vxw4): 16.3.3. Críticos de [SVG en el optimizador](https://github.com/advisories/GHSA-2464-fhr4-w9xw) y [`use cache` con arrays tipados](https://github.com/advisories/GHSA-673q-mjm6-r5xr): 16.4.1. Los demás avisos directos del informe se corrigen hasta 16.4.5. npm propone **16.5.1** para cubrir también las dependencias transitivas. | El proyecto **sí** utiliza App Router y React Server Components, por lo que los avisos de denegación de servicio en RSC son relevantes. No se encontraron `use cache`, Server Actions, proxy propio, rewrites, patrones remotos de imágenes ni AVIF configurado. El aviso de Windows afecta a un servidor que se ejecute en ese sistema y no debe extrapolarse al despliegue administrado de Vercel. Las imágenes de marca y la ilustración SVG se sirven directamente; el optimizador del framework sigue siendo un aspecto a revisar y no se considera mitigado sólo por portar imágenes locales. |
| `postcss` 8.4.31, copia de Next.js | 8.5.10 para [escape de HTML](https://github.com/advisories/GHSA-qx2v-qp2m-jg93); 8.5.23 cubre también los avisos reportados de mapas de origen, incluida la [corrección complementaria](https://github.com/advisories/GHSA-fxqj-rqcc-2cmp). | Procesamiento de CSS durante la compilación, con fuentes del repositorio. No hay entrada pública que procese hojas de estilo ni mapas proporcionados por usuarios. |
| `sharp` 0.34.5 | 0.35.0 para [libvips](https://github.com/advisories/GHSA-f88m-g3jw-g9cj), 0.35.4 para [libheif](https://github.com/advisories/GHSA-rgj7-g3m4-5g8c) y 0.35.5 para [librsvg](https://github.com/advisories/GHSA-wq5f-xc86-pv6w). | Dependencia nativa del optimizador. No hay carga pública de imágenes ni patrones remotos configurados. El riesgo aumenta si en el futuro se procesan recursos no confiables. |
| `nanoid` 3.3.11 | 3.3.12, 3.3.16 y 3.3.18 según el aviso; **3.3.18** cubre los tres, incluido el de [generadores personalizados](https://github.com/advisories/GHSA-2v37-7h3g-55p8). | Transitiva de PostCSS. El código del sitio no invoca el generador ni acepta tamaños del usuario. |
| `source-map-js` 1.2.1 | **1.2.2**, según el [aviso de mapas indexados](https://github.com/advisories/GHSA-68fv-2mgg-jv7q). | Transitiva de PostCSS. No se encontró un flujo que procese mapas de origen de visitantes. |
| `baseline-browser-mapping` 2.9.11 | **2.11.0**, según el [aviso de terminación del proceso](https://github.com/advisories/GHSA-w5vr-8v7q-w6rv). | Utilidad de compatibilidad utilizada por el tooling. No se encontró entrada web que controle sus parámetros. |

**Propuesta:** actualizar `next` y `eslint-config-next` juntos a `16.5.1`, dentro de la rama mayor 16. El manifiesto de esa versión exige Node ≥20.9.0 y admite React 19.2.3. Declara `postcss@8.5.23` y `sharp@^0.35.6`; al regenerar el lockfile, comprobar también los tres mínimos transitivos de la tabla. En una copia temporal, el lockfile candidato dio **0 vulnerabilidades** en `npm audit --omit=dev` después de actualizar la resolución de `source-map-js` a una versión corregida. La instalación limpia de la copia superó el tiempo límite, por lo que su build queda sin validar. Antes de promover la actualización, completar la instalación, lint, tipos y build, y verificar en un preview de Vercel el runtime de Node, la navegación App Router y los recursos visuales. La rama de renovación mantiene su `package.json` y lockfile originales.

## Datos comerciales pendientes

El horario que ya coincidía en Contacto y el pie, **Lun–Vie 8:00–18:30 · Sáb 8:00–14:00**, queda en `src/lib/site.ts` pendiente de confirmación. También quedan pendientes matriz de variantes de Línea 25, unidades de comercialización, fotografías autorizadas y datos adicionales de contacto. Las afirmaciones históricas de la página Nosotros quedan para la fase 6.
