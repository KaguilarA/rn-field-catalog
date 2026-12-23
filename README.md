# Field Catalog

Catálogo móvil con búsqueda remota, paginación, favoritos persistentes y una demo sin conexión.

Ejemplo de portafolio en **React Native + Expo + TypeScript**. Está pensado para ejecutar la app y discutir el código durante una entrevista técnica. Los datos de ejemplo no representan trabajo de un cliente real.

## Ejecutar

Requisitos: Node.js 24 LTS y npm. Cada repositorio es independiente.

```bash
git clone https://github.com/KaguilarA/rn-field-catalog.git
cd rn-field-catalog
npm ci
npm start
```

Presiona `w` para web o `a` para un emulador Android ya configurado. Para un dispositivo, utiliza Expo Go compatible con Expo SDK 58 o un development build. La compilación local de iOS requiere macOS. No requiere variables de entorno, claves ni backend propio.

## Funciones

- Búsqueda con debounce de 350 ms sobre una API real de ejemplo.
- FlatList con paginación, pull-to-refresh, deduplicación y carga manual alternativa.
- Cancelación de solicitudes, protección frente a respuestas obsoletas y timeout de 12 segundos.
- Detalle en Modal nativo y favoritos con una copia local del producto.
- Modo demo explícito con productos locales; no oculta errores de la API.

## Recorrido del código

- `src/hooks/catalog/use-catalog.ts`: ciclo de carga, AbortController, contador de solicitudes y bloqueo de peticiones simultáneas.
- `src/services/catalog/demo-catalog.service.ts`: adaptador HTTP inyectable y fuente de datos local.
- `src/services/catalog/product.service.ts`: validación en tiempo de ejecución y combinación de páginas.
- `src/components/catalog/ProductCard.tsx`: fila memoizada e imagen con fallback.
- `src/hooks/storage/use-persistent-state.ts`: hidratación validada y escrituras serializadas.

La presentación usa componentes nativos: `View`, `Text`, `Pressable`, `TextInput`, `Modal` y listas virtualizadas. `SafeAreaView` y `KeyboardAvoidingView` contemplan bordes del sistema y teclado. Los botones incluyen roles, etiquetas cuando hacen falta y estados accesibles.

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

## Guion para mostrarlo en una entrevista

- Entra en modo API y busca `phone`; cambia rápidamente la búsqueda para mostrar el debounce.
- Abre un producto, guárdalo y entra en Guardados. Recarga para mostrar la persistencia.
- Carga más resultados o usa pull-to-refresh en el teléfono.
- Cambia a modo demo, busca `mochila` y demuestra el funcionamiento sin depender del servicio.

Consulta [docs/INTERVIEW.md](docs/INTERVIEW.md) para preguntas y respuestas basadas en este código.

## Pruebas y validación

```bash
npm run check
npx expo export --platform all --max-workers 2
```

`check` ejecuta TypeScript estricto, ESLint y pruebas con `node:test`. 6 pruebas: contrato de respuesta, favoritos, deduplicación, búsqueda/paginación local, codificación de parámetros y errores HTTP.

El workflow de GitHub Actions repite esas comprobaciones y la exportación web en cada push/PR. Las pruebas automatizadas cubren reglas y adaptadores; no sustituyen una prueba de interfaz en Android/iOS.

### Verificación manual sugerida

- Buscar un término inexistente y comprobar el estado vacío.
- Abrir un detalle y alternar Guardar/Quitar, también desde Guardados.
- Simular desconexión en modo API, comprobar el error, reintentar y pasar a demo.
- En teléfono: pull-to-refresh, teclado abierto, botón atrás y desplazamiento de listas.

## Decisiones y límites

- Los favoritos guardan un snapshot: funcionan sin conexión, pero el precio puede quedar desactualizado.
- Los IDs de demo son negativos para evitar colisiones con los IDs positivos de la API.
- No hay cache del catálogo remoto ni sincronización de favoritos entre dispositivos.
- Los productos e imágenes remotos provienen de [DummyJSON](https://dummyjson.com/docs/products). Los textos de esa fuente están en inglés. La app no realiza compras.

Los cambios se bloquean hasta terminar la hidratación. Si los datos locales no se pueden leer o su esquema es inválido, se ofrece restablecer la demo de forma explícita. Las escrituras se serializan para evitar que una operación lenta sobrescriba un estado más reciente; los fallos de almacenamiento se muestran en pantalla.

Las dependencias de Expo reportan tres avisos moderados transitivos de npm audit en la base utilizada. No se aplicó un downgrade automático del SDK.

## Arquitectura del propietario

Esta demo sigue la estructura de frontend de `megaphone-react-native`: pantallas por funcionalidad, componentes reutilizables, hooks, servicios, contratos individuales y configuración. `App.tsx` solo compone providers y un límite `React.lazy`; no contiene lógica de negocio.

Consulta [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). Las reglas también están en [AGENTS.md](AGENTS.md), y `npm run architecture:check` evita volver al scaffold monolítico. `npm run docs:check` comprueba la presencia de documentación en declaraciones públicas; no sustituye la revisión semántica del TSDoc.

```bash
npm run check
npm run format:check
npm run export:native
npm run export:web
```

La pantalla se evalúa mediante un import dinámico a nivel de módulo. Las funcionalidades con diálogos opcionales cargan esos módulos al abrirlos. La carga diferida no acredita una reducción de tamaño o tiempos en builds nativos de release; esas cifras requieren medición en dispositivo.

## Documentación y mantenimiento

- [Índice de documentación](docs/README.md): ejecución, arquitectura, datos, decisiones, integración, pruebas y entrevista.
- [Mapa del código y README por capa](src/readme.md).
- [Contribuir](CONTRIBUTING.md), [seguridad](SECURITY.md) e [historial](CHANGELOG.md).
- [AGENTS.md](AGENTS.md) define las reglas del propietario; [CLAUDE.md](CLAUDE.md) referencia las mismas instrucciones.
