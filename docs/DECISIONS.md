# Decisiones de Field Catalog

## Pantallas por funcionalidad y capas separadas

Estado: adoptada. Se sigue el scaffold del propietario: screens compone; components presenta; hooks coordina; services aplica reglas; contracts contiene tipos individuales. Así una regla puede probarse sin montar React Native. Se acepta una mayor cantidad de archivos y se documenta su responsabilidad con README por módulo.

## Arranque y herramientas bajo demanda

Estado: adoptada. React.lazy se declara fuera del render y LazySection aporta Suspense y manejo de errores. Las pantallas no pasan por un barrel eager. Las herramientas opcionales se difieren cuando existen. Esto no demuestra mejoras medidas de tamaño o tiempos nativos.

## Persistencia compatible

Estado: adoptada. Se mantiene `field.favorites.v1` y el formato guardado. El hook valida la lectura y serializa escrituras; la recuperación es explícita. Se acepta que AsyncStorage sea local y no transaccional entre clientes. Ver [DATA_MODEL.md](DATA_MODEL.md).

## Alcance remoto

Estado: actual. El catálogo usa un proveedor público y modo demo; sus favoritos continúan locales. Los backends de Rust son repositorios independientes; una futura integración requiere adaptar contratos y fallos según [INTEGRATION.md](INTEGRATION.md).
