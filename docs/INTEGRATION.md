# Integraciones de Field Catalog

Existe un backend de ejemplo separado: [rust-field-catalog-api](https://github.com/KaguilarA/rust-field-catalog-api). No está conectado automáticamente a esta app.

Punto actual de la funcionalidad: [src/api/catalog/products.api.ts](../src/api/catalog/products.api.ts). Mantén q, skip y limit y valida products/total. Cambia la URL de DummyJSON en el adaptador HTTP. Los favoritos actuales siguen en AsyncStorage; adoptar favoritos remotos exige una decisión y pruebas separadas.

El host de desarrollo del equipo y el loopback del teléfono son distintos. Configura el binding y origen exacto del backend para el entorno elegido; no presupongas que localhost del teléfono alcanza el ordenador. La API de demostración no aporta autenticación ni usuarios aislados.

[Datos](DATA_MODEL.md) · [Arquitectura](ARCHITECTURE.md)
