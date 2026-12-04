# Patitas Motor v0.1

Núcleo del sistema de historias clínicas de la clínica veterinaria Patitas
(Envigado). Guarda el historial de atenciones de cada mascota usando una
lista enlazada implementada desde cero.

## Cómo ejecutarlo

Requiere Node.js. Desde la raíz del proyecto:

```bash
node src/reporte.js        # reporte de historiales
node pruebas/nodos.js      # MiniReto 1: nodos enlazados a mano
node pruebas/lista.js      # MiniReto 2: pruebas de ListaEnlazada
node pruebas/borde.js      # MiniReto 3: pruebas de casos borde
```

## Estructuras

- `Nodo` (`src/Nodo.js`): guarda una atención (`dato`) y una referencia al siguiente (`siguiente`).
- `ListaEnlazada` (`src/ListaEnlazada.js`): lista con `cabeza`, `cola` y `tamanio`. Agregar al inicio y al final, recorrer, buscar, insertar después de un nodo y eliminar.
- `RegistroClinico` (`src/RegistroClinico.js`): un `Map` con una `ListaEnlazada` por mascota.
- `reporte.js` (`src/reporte.js`): imprime el historial, número de atenciones, costo total y última vacunación de cada mascota.

## Documentación

`bitacora.md` contiene los diagramas de nodos y flechas, los casos borde, las complejidades y la tabla comparativa lista vs. arreglo.