# Patitas Motor v1.0

Motor del sistema de historias clínicas y recepción de la clínica veterinaria Patitas (Envigado). Todas las estructuras de datos están implementadas desde cero con nodos enlazados, sin usar arreglos como estructura principal.

El motor puede:
- Guardar el historial de atenciones de cada mascota.
- Organizar la sala de espera con prioridad para urgencias.
- Deshacer y rehacer cambios en los historiales.
- Consultar el catálogo de servicios (categorías anidadas): ruta de un servicio, precio de paquete y rango de precios.

## Cómo ejecutarlo

Requiere [Node.js](https://nodejs.org). No hay dependencias que instalar.

```bash
git clone https://github.com/Puella-non/patitas-motor.git
cd patitas-motor
node demo.js          # demostración completa (5 secciones)
node pruebas/todo.js  # pruebas finales: muestra OK o FALLA
```

### La demostración (`demo.js`)
1. Catálogo de servicios con su jerarquía.
2. Simulación de la mañana: llegan 7 mascotas y las urgencias pasan primero.
3. Corrección de un error de registro con deshacer y rehacer.
4. Historiales finales de cada mascota.
5. Búsqueda de un servicio con su ruta y el precio del paquete.

### Otros scripts
```bash
node src/reporte.js           # reporte de historiales (costos y última vacunación)
node src/simulacion.js        # simulación detallada de la mañana del sábado
node src/dominio/catalogo.js  # catálogo con la subcategoría "Oftalmología" agregada
node pruebas/nodos.js         # MiniReto 1: Nodo
node pruebas/lista.js         # MiniReto 2: ListaEnlazada
node pruebas/borde.js         # MiniReto 3: casos borde
node pruebas/cola.js          # MiniReto 5: Cola
node pruebas/editor.js        # MiniReto 7: Pila y Editor
node pruebas/busquedas.js     # MiniReto 10: búsquedas, rutas y paquetes
node pruebas/recursivas.js    # MiniReto 11: métodos recursivos y desbordamiento de pila
node pruebas/comparacion.js   # MiniReto 5: Cola vs. arreglo (tiempos)
```

## Estructura del proyecto

```
patitas-motor/
├── demo.js                  demostración final
├── bitacora.md              diseño, trazas, análisis y resumen de los 12 MiniRetos
├── src/
│   ├── estructuras/         estructuras genéricas
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   ├── dominio/             lógica de la clínica
│   │   ├── RegistroClinico.js
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   └── catalogo.js
│   ├── reporte.js
│   └── simulacion.js
└── pruebas/                 pruebas (todo.js reúne las finales)
```

## Estructuras y su uso en Patitas

| Módulo | Qué es | Uso en Patitas |
|---|---|---|
| `Nodo` | Un dato y una referencia al siguiente (`dato`, `siguiente`) | Base de las tres estructuras siguientes |
| `ListaEnlazada` | Secuencia con `cabeza`, `cola` y `tamanio` | Historial de atenciones de una mascota, en orden cronológico |
| `Cola` | Fila FIFO con `frente`, `final` y `cantidad` | Sala de espera: el primero en llegar es el primero en ser atendido |
| `Pila` | Pila LIFO con `tope` y `cantidad` | Acciones para deshacer y rehacer: la última acción es la primera en revertirse |
| `RegistroClinico` | `Map` de mascota a `ListaEnlazada` | Guarda el historial de todas las mascotas |
| `Recepcion` | Dos colas: urgencias y generales | Llama primero a urgencias; con la sala vacía devuelve `null` |
| `Editor` | `RegistroClinico` + dos pilas (deshacer y rehacer) | Agregar y eliminar atenciones con deshacer y rehacer |
| `catalogo` | Objeto anidado: cada categoría tiene `servicios` y `subcategorias` | Funciones recursivas: contar, listar, profundidad, buscar, ruta, paquete y rango de precios |

### Datos que maneja

```js
// Atención del historial
{ hora: '08:00', motivo: 'Control de vacunas', tipo: 'General' }
// (el reporte y los métodos de costo usan también: fecha, veterinario, costo)

// Turno de recepción
{ mascota: 'Luna', tipo: 'Urgencia', motivo: 'Intoxicación', llegada: 490 }  // llegada en minutos

// Categoría del catálogo
{ nombre: 'Cirugías', servicios: [{ nombre: 'Gata', precio: 280000 }], subcategorias: [ /* más categorías */ ] }
```

### Reglas importantes
- `desencolar`, `desapilar` y `eliminar` devuelven `null` si no hay nada que sacar o encontrar.
- Una acción nueva en el `Editor` vacía la pila de rehacer.
- `precioPaquete` aplica el 10 % de descuento una sola vez, al final (la suma recursiva va aparte en `sumarPrecios`).
- Los métodos recursivos de `ListaEnlazada` fallan con `RangeError` en listas de miles de nodos (ver `bitacora.md`). Para esos casos se usan las versiones iterativas.

## Complejidad

`n` es el número de nodos o elementos y `p` la profundidad del catálogo. "Memoria" es la memoria extra, incluida la pila de llamadas.

| Estructura | Operación | Tiempo | Memoria |
|---|---|---|---|
| `Nodo` | Crear | O(1) | O(1) |
| `ListaEnlazada` | `agregarAlFinal` | O(1) | O(1) |
| | `agregarAlInicio` | O(1) | O(1) |
| | `estaVacia`, `obtenerTamanio` | O(1) | O(1) |
| | `recorrer` | O(n) | O(1) |
| | `aArreglo` | O(n) | O(n) |
| | `buscar` | O(n) | O(1) |
| | `insertarDespuesDe` | O(n) | O(1) |
| | `eliminar` | O(n) | O(1) |
| | `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo`, `imprimirAlReves` | O(n) | O(n) (pila de llamadas) |
| `Cola` | `encolar` | O(1) | O(1) |
| | `desencolar` | O(1) | O(1) |
| | `verFrente`, `estaVacia`, `tamanio` | O(1) | O(1) |
| `Pila` | `apilar` | O(1) | O(1) |
| | `desapilar` | O(1) | O(1) |
| | `verTope`, `estaVacia`, `tamanio` | O(1) | O(1) |
| | `aArreglo` (solo para pruebas) | O(n) | O(n) |
| `RegistroClinico` | `registrarAtencion` | O(1) | O(1) |
| `Recepcion` | `registrarLlegada`, `llamarSiguiente`, `hayEsperando` | O(1) | O(1) |
| `Editor` | `agregar` | O(1) | O(1) |
| | `eliminar` | O(n) | O(n) |
| | `deshacer`, `rehacer` | O(n) (revertir y reaplicar buscan en la lista) | O(1) |
| `catalogo` | `contarServicios`, `listarCatalogo`, `profundidad` | O(n) | O(p) |
| | `buscarServicio`, `rutaDeServicio` | O(n) peor caso | O(p) |
| | `precioPaquete` (`sumarPrecios` + descuento) | O(n) | O(p) |
| | `serviciosEnRango` | O(n) | O(p + resultados) |

Aquí `n` del catálogo es el total de categorías y servicios.

## Documentación

`bitacora.md` contiene los diagramas de nodos, los casos borde, las trazas, las comparaciones (lista vs. arreglo, cola vs. arreglo), el análisis del error del descuento repetido, el desbordamiento de pila y el resumen final de los 12 MiniRetos.