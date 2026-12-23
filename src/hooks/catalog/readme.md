# Estado y coordinación: catalog

Módulo de `rn-field-catalog` en `src/hooks/catalog`. Coordina estado React, efectos, acciones y reglas de servicios. storage gestiona hidratación y orden de escrituras.

## Archivos y módulos

- [use-catalog-screen.ts](use-catalog-screen.ts)
- [use-catalog.ts](use-catalog.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                                        | Declaraciones      |
| ---------------------------------------------- | ------------------ |
| [use-catalog-screen.ts](use-catalog-screen.ts) | `useCatalogScreen` |
| [use-catalog.ts](use-catalog.ts)               | `useCatalog`       |

## Mantenimiento

Limpiar efectos al desmontar y conservar los estados de carga y error. El hook no debe asumir que el almacenamiento funciona.

Volver a [hooks](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
