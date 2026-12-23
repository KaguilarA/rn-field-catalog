# Pruebas de Field Catalog

```bash
npm run check
npm run format:check
npm run export:native
npm run export:web
```

`check` reúne arquitectura, presencia de documentación de exports, TypeScript, ESLint y pruebas. [tests/readme.md](../tests/readme.md) enumera los casos reales. `docs:check` revisa comentarios de TypeScript; no comprueba enlaces Markdown ni es un parser completo de TSDoc.

## Revisión manual

1. Arranca desde una instalación local y comprueba carga y estados vacíos.
2. Buscar productos, cargar otra página, abrir un detalle y guardar un favorito; probar también el modo demo.
3. Recarga y comprueba el estado guardado; revisa avisos de almacenamiento sin borrar snapshots personales.
4. En teléfono/emulador, revisa teclado, texto grande, foco, botón Atrás y vuelta desde segundo plano. Registra plataforma y resultado.

La [CI](../.github/workflows/check.yml) repite comprobaciones y exportaciones. Generar bundles no valida un APK/IPA ni acredita rendimiento en dispositivo. [VALIDATION.md](VALIDATION.md) separa lo ejecutado de lo pendiente.

Para documentación: revisa enlaces relativos, nombres de archivos con sus mayúsculas y coherencia con contratos y scripts antes de publicar.
