# Inventario fotográfico y técnico del catálogo

Las **48 referencias** siguientes tienen pendiente la **foto de portada**. Las fotos adicionales y los planos se publican sólo cuando el material esté disponible, identificado y autorizado. Mientras tanto, el catálogo muestra «Fotografía pendiente». Ningún archivo se presenta como imagen de producto sin corresponder a su código.

## Entrega e incorporación

- **Portada:** una foto horizontal de al menos 1200 × 900 px (4:3), con fondo neutro. Conservar aire alrededor de la pieza. Destino sugerido: `portada.webp`.
- **Galería:** misma proporción y resolución; añadir detalles o vistas que ayuden a identificar la pieza. Destinos sugeridos: `detalle-01.webp`, `detalle-02.webp`.
- **Plano:** cuando exista, una imagen nítida (por ejemplo, `plano-01.png`), con cotas y unidades legibles aprobadas. No reconstruir planos a partir del nombre del producto.
- Guardar los archivos en la carpeta indicada abajo. Actualizar **sólo los datos** de `mediaByCategory` en `src/lib/catalog-media.ts`: clave de categoría, código en minúsculas y listas `photos`/`drawings`. Cada entrada lleva `file`, `alt`, `width` y `height` reales. Se usa la primera foto en la tarjeta y como portada de la ficha; las demás aparecen en la galería. Los planos tienen su propia sección.
- Para Línea 25 falta la matriz confirmada de referencia, espesor y acabado. También están pendientes las unidades de comercialización y los campos técnicos que no constan en el catálogo (como dimensiones y longitud). Se pueden incorporar en `src/lib/catalog.ts` al verificarlos; el catálogo no los deduce de los nombres ni completa combinaciones.

| Código | Carpeta de destino |
| --- | --- |
| `l20-04` | `public/productos/linea-20/l20-04/` |
| `l25-01` | `public/productos/linea-25/l25-01/` |
| `l25-02` | `public/productos/linea-25/l25-02/` |
| `l25-03` | `public/productos/linea-25/l25-03/` |
| `l25-04` | `public/productos/linea-25/l25-04/` |
| `l25-05` | `public/productos/linea-25/l25-05/` |
| `l25-06` | `public/productos/linea-25/l25-06/` |
| `l25-07` | `public/productos/linea-25/l25-07/` |
| `l25-08` | `public/productos/linea-25/l25-08/` |
| `tub-01` | `public/productos/tubos/tub-01/` |
| `tub-02` | `public/productos/tubos/tub-02/` |
| `tub-03` | `public/productos/tubos/tub-03/` |
| `tub-04` | `public/productos/tubos/tub-04/` |
| `tub-05` | `public/productos/tubos/tub-05/` |
| `tub-06` | `public/productos/tubos/tub-06/` |
| `temp-01` | `public/productos/templado/temp-01/` |
| `temp-02` | `public/productos/templado/temp-02/` |
| `temp-03` | `public/productos/templado/temp-03/` |
| `temp-04` | `public/productos/templado/temp-04/` |
| `temp-05` | `public/productos/templado/temp-05/` |
| `temp-06` | `public/productos/templado/temp-06/` |
| `box-01` | `public/productos/box-de-ducha/box-01/` |
| `box-02` | `public/productos/box-de-ducha/box-02/` |
| `box-03` | `public/productos/box-de-ducha/box-03/` |
| `box-04` | `public/productos/box-de-ducha/box-04/` |
| `ACC-R20` | `public/productos/accesorios/acc-r20/` |
| `ACC-R25` | `public/productos/accesorios/acc-r25/` |
| `ACC-R4000` | `public/productos/accesorios/acc-r4000/` |
| `ACC-RtempS` | `public/productos/accesorios/acc-rtemps/` |
| `ACC-RtempD` | `public/productos/accesorios/acc-rtempd/` |
| `ACC-RBOx` | `public/productos/accesorios/acc-rbox/` |
| `ACC-B30` | `public/productos/accesorios/acc-b30/` |
| `ACC-B40` | `public/productos/accesorios/acc-b40/` |
| `ACC-B65` | `public/productos/accesorios/acc-b65/` |
| `ACC-B40M` | `public/productos/accesorios/acc-b40m/` |
| `ACC-B60M` | `public/productos/accesorios/acc-b60m/` |
| `ACC-SIL` | `public/productos/accesorios/acc-sil/` |
| `ACC-FEL20` | `public/productos/accesorios/acc-fel20/` |
| `ACC-FEL25` | `public/productos/accesorios/acc-fel25/` |
| `ACC-BUR20` | `public/productos/accesorios/acc-bur20/` |
| `ACC-BUR25` | `public/productos/accesorios/acc-bur25/` |
| `ACC-BURColaRata` | `public/productos/accesorios/acc-burcolarata/` |
| `ACC-Bis` | `public/productos/accesorios/acc-bis/` |
| `ACC-Jal` | `public/productos/accesorios/acc-jal/` |
| `ACC-JalPlast` | `public/productos/accesorios/acc-jalplast/` |
| `CH-L35` | `public/productos/chapas-cerraduras/ch-l35/` |
| `CH-PICO` | `public/productos/chapas-cerraduras/ch-pico/` |
| `CH-COR` | `public/productos/chapas-cerraduras/ch-cor/` |
