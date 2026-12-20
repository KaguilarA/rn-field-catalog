# Cómo explicar Field Catalog

Ejecuta la demo antes de la entrevista y recorre estos archivos. Puedes señalar las decisiones implementadas y distinguirlas de las mejoras pendientes.

## ¿Cómo evitas que una búsqueda antigua reemplace una nueva?

Cada carga incrementa una versión, aborta la solicitud anterior y comprueba la versión antes de actualizar el estado. El debounce reduce solicitudes, pero la protección de versión resuelve la carrera.

## ¿Por qué validar una respuesta si ya usas TypeScript?

Los tipos desaparecen en ejecución. El proveedor HTTP y el JSON local son fronteras no confiables: parsePage e isFavorites verifican su estructura.

## ¿Cómo mejorarías el rendimiento?

La lista está virtualizada, las filas usan memo y la apertura del detalle tiene un callback estable. Antes de añadir más memoización mediría renders, tamaño de imágenes y memoria en un dispositivo real.

## ¿Cómo probarías el HTTP sin depender de Internet?

fetchProducts acepta un fetcher inyectado. Las pruebas comprueban URL, señal de cancelación, contrato de respuesta y errores HTTP con Response locales.

## Límites de la verificación

Las pruebas de Node verifican dominio y adaptadores. TypeScript y ESLint revisan el código; la exportación verifica que Metro empaqueta la app para web. No equivalen a una compilación nativa ni a pruebas end-to-end en un teléfono.
