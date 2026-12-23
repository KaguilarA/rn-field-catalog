# Arquitectura React Native por funcionalidad

Referencia verificada: `megaphone-react-native`, con sus carpetas `screens`, `components`, `hooks`, `services`, `contracts`, `config` y el límite lazy de `App.tsx`. Este proyecto es independiente; no importa archivos de otros repositorios.

```text
App.tsx                              Providers y límite lazy
src/
  screens/catalog/CatalogScreen.tsx     Composición de la funcionalidad
  components/catalog/             Presentación de esa funcionalidad
  components/ui/                    Controles nativos reutilizables
  components/LazySection.tsx         Suspense y límite de errores
  hooks/catalog/                  Estado, efectos y acciones
  hooks/storage/                    Hidratación y orden de escrituras
  services/catalog/               Reglas y selectores puros
  services/storage/                 Adaptador AsyncStorage
  contracts/catalog/              Un contrato por archivo
  contracts/ui/                     Props de controles compartidos
  config/                           Tema y configuración estable
  styles/                           Estilos nativos compartidos
scripts/                            Controles de arquitectura y documentación
tests/                              Casos límite del dominio
src/api/catalog/products.api.ts      Transporte HTTP del catálogo
```

## Responsabilidades

- `App.tsx`: contenedores nativos, identidad visual y activación diferida de la pantalla.
- `screens/catalog`: compone la vista y los componentes de la funcionalidad.
- `components`: controles y fragmentos visuales. No acceden a AsyncStorage ni ejecutan HTTP.
- `hooks/catalog`: coordina el estado, los efectos y las acciones del usuario.
- `services/catalog`: reglas y transformaciones puras, comprobables sin cargar React Native.
- `services/storage`: único adaptador de almacenamiento; el hook de persistencia valida la hidratación y serializa las escrituras.
- `contracts`: tipos/props en archivos individuales, importados con `import type`.
- `config`: tema, opciones y valores iniciales estables cuando la funcionalidad los necesita.
- `styles`: estilos compartidos con `StyleSheet`; los detalles visuales de un componente pueden permanecer junto a su JSX.
- `api/catalog`: único transporte remoto actual; conserva la API de DummyJSON y la cancelación de solicitudes. La demo local permanece en un servicio independiente.

## Carga diferida y errores

Los componentes de pantalla se declaran con `React.lazy` fuera de las funciones React. No se exportan desde un barrel compartido. `LazySection` contiene `Suspense` y un límite de errores con feedback accesible. Un fallo de módulo pide reiniciar la aplicación; no promete reintentar una promesa que React ya almacenó como fallida.

`@expo/metro-runtime` se importa en el entry point para soportar los chunks web de producción. La exportación nativa sigue empaquetando el código requerido por la app. No se ha añadido descarga remota de código ni se presentan cifras de rendimiento no medidas.

## Compatibilidad

Se conservan la UI española, los temas, las acciones y las claves/formatos de datos locales. En las demos originales se añadió validación de la hidratación: un snapshot ilegible o inválido se conserva y se muestra una recuperación explícita. Las escrituras se serializan. La app de hábitos conserva sus claves de calendario sin ceros de relleno para mantener la historia anterior.

Esta reorganización no conecta automáticamente las APIs Rust ni añade autenticación, permisos, guards o interceptores que la demo no necesita.

## Comprobaciones que mantienen esta línea

- `architecture:check`: verifica el grafo estático del arranque, pantallas independientes, contratos individuales y separación de I/O.
- `docs:check`: comprueba documentación de declaraciones públicas.
- TypeScript estricto, ESLint sin advertencias y Prettier con el estilo del proyecto de referencia.
- Tests de reglas y adaptadores; exportación de Android/iOS y web en GitHub Actions.

Los checks de código y los bundles no sustituyen pruebas de teclado, accesibilidad, navegación o rendimiento en un teléfono real.
