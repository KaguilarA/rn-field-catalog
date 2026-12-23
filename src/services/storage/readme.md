# Reglas y adaptadores: storage

Módulo de `rn-field-catalog` en `src/services/storage`. Los servicios de la funcionalidad contienen validación, reglas y transformaciones. storage es la frontera explícita con AsyncStorage.

La clave del snapshot se conserva. Un JSON inválido muestra recuperación explícita; restablecer reemplaza datos por el estado inicial. Las escrituras se serializan; no existe sincronización remota.

## Archivos y módulos

- [snapshot.service.ts](snapshot.service.ts)

## Declaraciones del módulo

Inventario de nombres exportados; sus tipos y comportamiento se consultan en el archivo propietario.

| Archivo                                    | Declaraciones                   |
| ------------------------------------------ | ------------------------------- |
| [snapshot.service.ts](snapshot.service.ts) | `readSnapshot`, `writeSnapshot` |

## Mantenimiento

Mantener las reglas puras; no importar React ni controles visuales. Concentrar I/O de almacenamiento en su adaptador.

Volver a [services](../readme.md) y consultar la [arquitectura](../../../docs/ARCHITECTURE.md).
