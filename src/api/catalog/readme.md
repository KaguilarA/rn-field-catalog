# Transporte HTTP: catalog

Módulo de `rn-field-catalog` en `src/api/catalog`. products.api.ts codifica la búsqueda, propaga AbortSignal, comprueba el estado HTTP y valida el cuerpo con los servicios del catálogo.

## Archivos y módulos

- [products.api.ts](products.api.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                            | Declaraciones   |
| ---------------------------------- | --------------- |
| [products.api.ts](products.api.ts) | `fetchProducts` |

## Mantenimiento

La UI llama mediante hooks. Mantener la URL y el transporte aquí; probar cancelación y errores con fetch inyectado.

Volver a [api](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
