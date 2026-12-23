# Pruebas de rn-field-catalog

Ejecuta npm test. Node ejecuta estos casos de servicios y adaptadores sin montar pantallas React Native.

## [products.test.ts](products.test.ts)

- rejects an invalid API response instead of crashing the list
- validates persisted favorites
- merges overlapping pages without duplicate rows
- demo supports pagination and search
- API encodes search and passes the cancellation signal
- non-200 responses surface as errors

Las pruebas de reglas no cubren por sí solas teclado, lectores de pantalla, ciclo nativo o todas las carreras de efectos React.

[Guía de pruebas](../docs/TESTING.md) · [Evidencia registrada](../docs/VALIDATION.md)
