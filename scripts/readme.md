# Controles de mantenimiento

- [check-architecture.mjs](check-architecture.mjs): revisa imports estáticos del arranque, pantallas separadas, contratos y límites de I/O.
- [check-docs.mjs](check-docs.mjs): exige documentación en declaraciones públicas TypeScript. No valida enlaces Markdown ni toda la sintaxis TSDoc.

Ejecuta `npm run architecture:check` y `npm run docs:check`, o `npm run check` para el conjunto. Los scripts inspeccionan convenciones concretas; no reemplazan la revisión de responsabilidades.

[Contribuir](../CONTRIBUTING.md)
