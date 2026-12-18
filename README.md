# Patitas Motor v0.2

Núcleo del sistema de historias clínicas de la clínica veterinaria Patitas
(Envigado). Guarda el historial de atenciones de cada mascota usando una
lista enlazada implementada desde cero. La v0.2 agrega colas y pilas, y una
simulación completa de la recepción.

## Cómo ejecutarlo

Requiere Node.js. Desde la raíz del proyecto:

```bash
node src/reporte.js        # reporte de historiales
node pruebas/nodos.js      # MiniReto 1: nodos enlazados a mano
node pruebas/lista.js      # MiniReto 2: pruebas de ListaEnlazada
node pruebas/borde.js      # MiniReto 3: pruebas de casos borde
node pruebas/cola.js       # MiniReto 5: pruebas de Cola
node pruebas/editor.js     # MiniReto 7: pruebas de Pila y Editor
node src/simulacion.js     # MiniReto 8: simulación completa de la mañana del sábado
node pruebas/busquedas.js  # MiniReto 10: búsquedas, rutas y paquetes
node pruebas/recursivas.js # MiniReto 11: métodos recursivos de ListaEnlazada y desbordamiento de pila
```

## Estructuras

- `Nodo` (`src/Nodo.js`): guarda una atención (`dato`) y una referencia al siguiente (`siguiente`).
- `ListaEnlazada` (`src/ListaEnlazada.js`): lista con `cabeza`, `cola` y `tamanio`. Agregar al inicio y al final, recorrer, buscar, insertar después de un nodo y eliminar.
- `RegistroClinico` (`src/RegistroClinico.js`): un `Map` con una `ListaEnlazada` por mascota.
- `Cola` (`src/Cola.js`): fila FIFO con `frente`, `final` y `cantidad`. Encolar, desencolar, ver el frente.
- `Pila` (`src/Pila.js`): pila LIFO con `tope`. Apilar, desapilar, ver el tope.
- `Recepcion` (`src/Recepcion.js`): dos colas (urgencias y generales). Llama primero a urgencias; con la sala vacía devuelve `null`.
- `Editor` (`src/Editor.js`): agrega y elimina atenciones del historial con deshacer y rehacer (dos pilas).
- `reporte.js` (`src/reporte.js`): imprime el historial, número de atenciones, costo total y última vacunación de cada mascota.

## Documentación

`bitacora.md` contiene los diagramas de nodos y flechas, los casos borde, las complejidades y la tabla comparativa lista vs. arreglo.

## Simulación (v0.2)

`node src/simulacion.js` ejecuta la mañana del sábado: llegan 7 mascotas, la
recepción las atiende dando prioridad a urgencias y cada atención se registra
en el historial de la mascota con el `Editor`. Incluye un error de la
recepcionista (la atención de Luna se registra en Toby) que se corrige con
deshacer. Al final muestra el reporte de atención (orden, horas y esperas), los
historiales actualizados y la validación de llamar al siguiente con la sala vacía.