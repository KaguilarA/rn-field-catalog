# Datos y persistencia de Field Catalog

## Snapshot local

| Dato            | Valor                                                   |
| --------------- | ------------------------------------------------------- |
| Clave existente | `field.favorites.v1`                                    |
| Forma           | `Product[]` serializado como JSON                       |
| Contratos       | [contracts/catalog](../src/contracts/catalog/readme.md) |
| Reglas          | [services/catalog](../src/services/catalog/readme.md)   |

Cada página contiene products y total. Se validan respuestas desconocidas y se fusionan páginas por ID. Los favoritos son productos completos guardados localmente; el modo demo usa IDs negativos.

## Lectura, escritura y recuperación

[usePersistentState](../src/hooks/storage/use-persistent-state.ts) lee el snapshot y ejecuta el validador antes de habilitar mutaciones. Solo una clave ausente usa el estado inicial. Un error de lectura/JSON/validación muestra un aviso y no sustituye automáticamente el contenido ilegible.

Las escrituras pasan por [snapshot.service.ts](../src/services/storage/snapshot.service.ts) y una cola de promesas. Esto ordena escrituras de esa instancia del hook; no implementa bloqueo entre pestañas, transacciones entre dispositivos ni sincronización con servidor. Un error de escritura se comunica en la UI.

Restablecer es una decisión explícita que vuelve al snapshot inicial y lo escribe; puede reemplazar datos anteriores. Antes de cambiar el formato, define migración, compatibilidad y pruebas. No renombres la clave para ocultar errores de migración.

## Datos remotos

Solo el catálogo consulta una API externa; favoritos siguen locales. El transporte y validación están separados en api/catalog y services/catalog. Los datos del proveedor se tratan como entrada desconocida.

[Integración](INTEGRATION.md) · [Seguridad](../SECURITY.md)
