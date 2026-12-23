# Presentación nativa: ui

Módulo de `rn-field-catalog` en `src/components/ui`. Contiene piezas visuales por funcionalidad, controles compartidos en ui y LazySection para Suspense y errores de carga.

Controles de presentación compartidos. Mantener etiquetas accesibles, estados deshabilitados y callbacks tipados.

## Archivos y módulos

- [Button.tsx](Button.tsx)
- [Field.tsx](Field.tsx)
- [Header.tsx](Header.tsx)
- [Notice.tsx](Notice.tsx)
- [Sheet.tsx](Sheet.tsx)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                  | Declaraciones |
| ------------------------ | ------------- |
| [Button.tsx](Button.tsx) | `Button`      |
| [Field.tsx](Field.tsx)   | `Field`       |
| [Header.tsx](Header.tsx) | `Header`      |
| [Notice.tsx](Notice.tsx) | `Notice`      |
| [Sheet.tsx](Sheet.tsx)   | `Sheet`       |

## Mantenimiento

Usar props y callbacks; no ejecutar HTTP ni acceder a AsyncStorage desde componentes.

Volver a [components](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
