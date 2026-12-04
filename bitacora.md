# Bitácora Patitas

## MiniReto 1: Nodos enlazados

### Estado inicial (nodos sueltos)
```
[vacunación | null]   [control peso | null]   [limpieza | null]
```

### Después de enlazar
```
nodo1: [vacunación | •]──▶ nodo2: [control peso | •]──▶ nodo3: [limpieza | null]
```

### Aprendizajes
- Un nodo solo conoce al siguiente, nunca al anterior.
- Si hago `nodo1.siguiente = null`, nodo2 y nodo3 quedan inaccesibles.

---------------------------------------------------------------------------------------------------------------------------------
### Experimento: enlace perdido

Acción: `cabeza.siguiente = null`

Antes:
```
cabeza ──▶ [vacunación | •]──▶[control peso | •]──▶[limpieza | null]
```

Después:
```
cabeza ──▶ [vacunación | null]     [control peso | •]──▶[limpieza | null]
                                    (inalcanzable desde cabeza)
```

Resultado: el recorrido imprime solo 1 atención y el costo total
baja de $275.000 a $85.000.

Explicación: el recorrido solo sigue flechas. Al asignar `null` al
`siguiente` del primer nodo, el `while` cree que la cadena terminó ahí.
Los otros nodos existen, pero sin una flecha que llegue a ellos son
invisibles.

---------------------------------------------------------------------------------------------------------------------------------
## MiniReto 2: ListaEnlazada con cabeza y cola

### Caso 1: agregarAlFinal en lista VACÍA
Antes:   cabeza → null     cola → null     tamanio: 0
Después: cabeza → [A | null] ← cola        tamanio: 1
Cambia: cabeza y cola apuntan al mismo nodo nuevo.

### Caso 2: agregarAlFinal en lista con UN nodo
Antes:   cabeza → [A | null] ← cola        tamanio: 1
Después: cabeza → [A | •]──▶[B | null] ← cola   tamanio: 2
Cambia: A.siguiente apunta a B, y cola pasa a B. La cabeza no cambia.

### Caso 3: agregarAlFinal en lista con VARIOS nodos
Antes:   cabeza → [A | •]──▶[B | null] ← cola   tamanio: 2
Después: cabeza → [A | •]──▶[B | •]──▶[C | null] ← cola   tamanio: 3
Cambia: B.siguiente apunta a C, y cola pasa a C. La cabeza no cambia.

### Caso 4: agregarAlInicio en lista VACÍA
Antes:   cabeza → null     cola → null     tamanio: 0
Después: cabeza → [A | null] ← cola        tamanio: 1
Cambia: cabeza y cola apuntan al mismo nodo nuevo (igual que el caso 1).

### Caso 5: agregarAlInicio en lista con UN nodo
Antes:   cabeza → [B | null] ← cola        tamanio: 1
Después: cabeza → [A | •]──▶[B | null] ← cola   tamanio: 2
Cambia: A.siguiente apunta a B, y cabeza pasa a A. La cola no cambia.

### Caso 6: agregarAlInicio en lista con VARIOS nodos
Antes:   cabeza → [B | •]──▶[C | null] ← cola   tamanio: 2
Después: cabeza → [A | •]──▶[B | •]──▶[C | null] ← cola   tamanio: 3
Cambia: A.siguiente apunta a B, y cabeza pasa a A. La cola no cambia.

### Resumen de referencias que cambian
| Operación       | Lista vacía      | Con nodos                              |
|-----------------|------------------|----------------------------------------|
| agregarAlFinal  | cabeza y cola    | cola.siguiente y cola                  |
| agregarAlInicio | cabeza y cola    | nuevo.siguiente y cabeza               |

---------------------------------------------------------------------------------------------------------------------------------
### Complejidad de cada método

| Método | Complejidad | Por qué |
|---|---|---|
| `agregarAlFinal` | O(1) | Usa `cola` para llegar al último nodo directo; solo cambia 2 referencias, sin ciclo |
| `agregarAlInicio` | O(1) | Usa `cabeza`; solo cambia 2 referencias, sin ciclo |
| `recorrer` | O(n) | Visita cada uno de los n nodos una vez |
| `aArreglo` | O(n) | Llama a `recorrer` y agrega cada dato |
| `estaVacia` | O(1) | Solo compara `tamanio` con 0 |
| `obtenerTamanio` | O(1) | Solo devuelve `tamanio` |

Sin `cola`, agregar al final sería O(n) porque habría que recorrer toda la lista para encontrar el último nodo.

---------------------------------------------------------------------------------------------------------------------------------
## MiniReto 3: búsqueda, inserción intermedia y eliminación

### Eliminar la CABEZA
```
Antes:    cabeza → [A | •]──▶[B | •]──▶[C | null]   cola → [C]   tamanio: 3
Después:  cabeza → [B | •]──▶[C | null]              cola → [C]   tamanio: 2
```
Cambia: cabeza avanza a B (cabeza.siguiente). Si la lista tenía un solo nodo, cola también pasa a null.

### Eliminar un nodo INTERMEDIO
```
Antes:    cabeza → [A | •]──▶[B | •]──▶[C | null]   cola → [C]   tamanio: 3
Después:  cabeza → [A | •]──────────▶[C | null]     cola → [C]   tamanio: 2
```
Cambia: anterior.siguiente (A) apunta a actual.siguiente (C). Cabeza y cola no cambian.

### Eliminar la COLA
```
Antes:    cabeza → [A | •]──▶[B | •]──▶[C | null]   cola → [C]   tamanio: 3
Después:  cabeza → [A | •]──▶[B | null]             cola → [B]   tamanio: 2
```
Cambia: anterior (B).siguiente pasa a null y cola se mueve a B.

---------------------------------------------------------------------------------------------------------------------------------
### Complejidad de las operaciones del MiniReto 3

| Método | Complejidad | Por qué |
|---|---|---|
| `buscar` | O(n) | En el peor caso recorre los n nodos |
| `insertarDespuesDe` | O(n) | Buscar el nodo cuesta O(n); insertar después de él es O(1) |
| `eliminar` | O(n) | Buscar el nodo cuesta O(n); saltarlo es O(1) |

### ¿Por qué eliminar la cola requiere recorrer la lista?

Para eliminar la cola hay que dejar `siguiente = null` en el penúltimo
nodo y mover `cola` hacia él. Pero en una lista simplemente enlazada cada
nodo solo conoce al siguiente, nunca al anterior: desde la cola no hay
flecha que lleve al penúltimo. La única forma de encontrarlo es empezar
en la cabeza y avanzar hasta el nodo cuyo `siguiente` sea la cola. Eso
visita n-1 nodos, por eso es O(n), aunque tengamos la referencia `cola`.

---------------------------------------------------------------------------------------------------------------------------------
