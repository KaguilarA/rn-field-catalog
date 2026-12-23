# Estado y coordinación: storage

Módulo de `rn-field-catalog` en `src/hooks/storage`. Coordina estado React, efectos, acciones y reglas de servicios. storage gestiona hidratación y orden de escrituras.

La clave del snapshot se conserva. Un JSON inválido muestra recuperación explícita; restablecer reemplaza datos por el estado inicial. Las escrituras se serializan; no existe sincronización remota.

## Archivos y módulos

- [use-persistent-state.ts](use-persistent-state.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                                            | Declaraciones        |
| -------------------------------------------------- | -------------------- |
| [use-persistent-state.ts](use-persistent-state.ts) | `usePersistentState` |

## Mantenimiento

Limpiar efectos al desmontar y conservar los estados de carga y error. El hook no debe asumir que el almacenamiento funciona.

Volver a [hooks](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
