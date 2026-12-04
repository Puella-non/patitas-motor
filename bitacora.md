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