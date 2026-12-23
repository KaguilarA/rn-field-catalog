# Transporte HTTP

products.api.ts codifica la búsqueda, propaga AbortSignal, comprueba el estado HTTP y valida el cuerpo con los servicios del catálogo.

## Módulos de rn-field-catalog

- [catalog/](catalog/readme.md)

## Regla de dependencia

La UI llama mediante hooks. Mantener la URL y el transporte aquí; probar cancelación y errores con fetch inyectado.

[Mapa de código](../readme.md) · [Arquitectura](../../docs/ARCHITECTURE.md)
