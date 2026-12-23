# Contratos TypeScript: catalog

Módulo de `rn-field-catalog` en `src/contracts/catalog`. Define tipos de dominio y props; cada contrato nombrado ocupa su propio archivo. shared contiene el estado del límite lazy.

## Archivos y módulos

- [catalog-part-props.ts](catalog-part-props.ts)
- [catalog-phase.ts](catalog-phase.ts)
- [catalog-snapshot.ts](catalog-snapshot.ts)
- [product-card-props.ts](product-card-props.ts)
- [product-page.ts](product-page.ts)
- [product.ts](product.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                                        | Declaraciones      |
| ---------------------------------------------- | ------------------ |
| [catalog-part-props.ts](catalog-part-props.ts) | `CatalogPartProps` |
| [catalog-phase.ts](catalog-phase.ts)           | `Phase`            |
| [catalog-snapshot.ts](catalog-snapshot.ts)     | `Snapshot`         |
| [product-card-props.ts](product-card-props.ts) | `ProductCardProps` |
| [product-page.ts](product-page.ts)             | `ProductPage`      |
| [product.ts](product.ts)                       | `Product`          |

## Mantenimiento

Usar import type y evitar lógica o valores de runtime dentro de los contratos.

Volver a [contracts](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
