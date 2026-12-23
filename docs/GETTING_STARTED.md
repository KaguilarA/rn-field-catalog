# Ejecutar Field Catalog

## Requisitos e instalación

La CI utiliza Node 24 y npm. Las versiones de Expo, React y React Native están fijadas por [package.json](../package.json) y [package-lock.json](../package-lock.json); conserva esas versiones.

```bash
git clone https://github.com/KaguilarA/rn-field-catalog.git
cd rn-field-catalog
npm ci
npm start
```

Abre con Expo Go compatible con el SDK o un development build. Android necesita un emulador configurado o un teléfono; iOS local requiere macOS y sus herramientas. Para iniciar solo web usa `npm run web`. Estas demos no requieren login.

## Recorrido funcional

Buscar productos, cargar otra página, abrir un detalle y guardar un favorito; probar también el modo demo. Recarga la aplicación para comprobar la persistencia de `field.favorites.v1`.

El catálogo remoto usa DummyJSON; el modo demo permite recorrer productos ficticios sin depender de esa red.

## Exportaciones

```bash
npm run export:native
npm run export:web
```

La salida nativa queda en `dist/native` y la web en `dist/web`. No son APK/IPA firmados. Para revisar web localmente puedes servir `dist/web` con un servidor estático; no subas dist ni node_modules al repositorio.

## Problemas frecuentes

| Síntoma                           | Comprobación                                                                                |
| --------------------------------- | ------------------------------------------------------------------------------------------- |
| Expo Go rechaza el proyecto       | Usa una versión compatible con el SDK fijado o un development build.                        |
| Metro conserva un módulo anterior | Detén el proceso y prueba `npx expo start --clear`.                                         |
| Error al leer datos guardados     | Revisa [DATA_MODEL.md](DATA_MODEL.md) antes de usar el restablecimiento explícito.          |
| Un cambio no se guarda            | Mantén la app abierta, revisa el aviso de almacenamiento y no asumas sincronización remota. |

[Índice](README.md) · [Pruebas](TESTING.md)
