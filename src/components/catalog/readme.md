# Presentación nativa: catalog

Módulo de `rn-field-catalog` en `src/components/catalog`. Contiene piezas visuales por funcionalidad, controles compartidos en ui y LazySection para Suspense y errores de carga.

## Archivos y módulos

- [CatalogHeader.tsx](CatalogHeader.tsx)
- [ProductCard.tsx](ProductCard.tsx)
- [ProductDetails.tsx](ProductDetails.tsx)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                                  | Declaraciones    |
| ---------------------------------------- | ---------------- |
| [CatalogHeader.tsx](CatalogHeader.tsx)   | `CatalogHeader`  |
| [ProductCard.tsx](ProductCard.tsx)       | `ProductCard`    |
| [ProductDetails.tsx](ProductDetails.tsx) | `ProductDetails` |

## Mantenimiento

Usar props y callbacks; no ejecutar HTTP ni acceder a AsyncStorage desde componentes.

Volver a [components](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
