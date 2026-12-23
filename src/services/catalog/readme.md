# Reglas y adaptadores: catalog

Módulo de `rn-field-catalog` en `src/services/catalog`. Los servicios de la funcionalidad contienen validación, reglas y transformaciones. storage es la frontera explícita con AsyncStorage.

## Archivos y módulos

- [demo-catalog.service.ts](demo-catalog.service.ts)
- [product.service.ts](product.service.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                                            | Declaraciones                                            |
| -------------------------------------------------- | -------------------------------------------------------- |
| [demo-catalog.service.ts](demo-catalog.service.ts) | `demoProducts`, `getDemoPage`                            |
| [product.service.ts](product.service.ts)           | `isProduct`, `isFavorites`, `parsePage`, `mergeProducts` |

## Mantenimiento

Mantener las reglas puras; no importar React ni controles visuales. Concentrar I/O de almacenamiento en su adaptador.

Volver a [services](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
