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