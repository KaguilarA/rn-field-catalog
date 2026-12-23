# Contratos TypeScript: ui

Módulo de `rn-field-catalog` en `src/contracts/ui`. Define tipos de dominio y props; cada contrato nombrado ocupa su propio archivo. shared contiene el estado del límite lazy.

Controles de presentación compartidos. Mantener etiquetas accesibles, estados deshabilitados y callbacks tipados.

## Archivos y módulos

- [button-props.ts](button-props.ts)
- [field-props.ts](field-props.ts)
- [header-props.ts](header-props.ts)
- [notice-props.ts](notice-props.ts)
- [sheet-props.ts](sheet-props.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                            | Declaraciones |
| ---------------------------------- | ------------- |
| [button-props.ts](button-props.ts) | `ButtonProps` |
| [field-props.ts](field-props.ts)   | `FieldProps`  |
| [header-props.ts](header-props.ts) | `HeaderProps` |
| [notice-props.ts](notice-props.ts) | `NoticeProps` |
| [sheet-props.ts](sheet-props.ts)   | `SheetProps`  |

## Mantenimiento

Usar import type y evitar lógica o valores de runtime dentro de los contratos.

Volver a [contracts](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
