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
## MiniReto 4: lista enlazada vs. arreglo

| Operación | ListaEnlazada | Arreglo | Explicación |
|---|---|---|---|
| Agregar al final | O(1) | O(1) | La lista usa `cola`; el arreglo usa `push` (amortizado) |
| Agregar al inicio | O(1) | O(n) | La lista solo mueve `cabeza`; el arreglo desplaza todos los elementos (`unshift`) |
| Acceder a la atención k | O(n) | O(1) | La lista debe avanzar k nodos; el arreglo salta directo por índice |
| Buscar | O(n) | O(n) | Ambas revisan elemento por elemento en el peor caso |
| Eliminar la primera | O(1) | O(n) | La lista mueve `cabeza` si ya se conoce el nodo; el arreglo desplaza todo (`shift`) |

Notas:
- "Eliminar la primera" se refiere a la atención que está en la primera posición. Mi método `eliminar(condicion)` es O(n) porque primero busca; pero si el nodo a eliminar es la cabeza, la búsqueda termina en el primer paso, así que en ese caso concreto es O(1).
- `push` en arreglos es O(1) amortizado: casi siempre es constante, y de vez en cuando el arreglo crece y copia sus elementos.

Conclusión: la lista enlazada gana cuando se insertan o eliminan elementos al inicio con frecuencia; el arreglo gana cuando se necesita acceder por posición.
---------------------------------------------------------------------------------------------------------------------------------
## MiniReto 5: Cola (FIFO)

### Encolar Lola, Toby y Mía

```
Inicio:         frente → null    final → null    tamanio: 0

Encolar Lola:   frente → [Lola | null]
                final  → [Lola]                  tamanio: 1

Encolar Toby:   frente → [Lola | •]──▶[Toby | null]
                final  → [Toby]                  tamanio: 2

Encolar Mía:    frente → [Lola | •]──▶[Toby | •]──▶[Mía | null]
                final  → [Mía]                   tamanio: 3
```

### Desencolar una vez (sale Lola)

```
Antes:    frente → [Lola | •]──▶[Toby | •]──▶[Mía | null]   final → [Mía]
Después:  frente → [Toby | •]──▶[Mía | null]                final → [Mía]   tamanio: 2
```
Cambia: `frente` avanza a `frente.siguiente`. `final` no cambia.

### Caso especial: desencolar el último
```
Antes:    frente → [Mía | null]   final → [Mía]
Después:  frente → null           final → null     tamanio: 0
```
Cambia: si `frente` queda en null, `final` también debe quedar en null.
---------------------------------------------------------------------------------------------------------------------------------
### Comparación: Cola de nodos vs. arreglo (100.000 turnos)

| Operación | Cola (nodos) | Arreglo (push/shift) |
|---|---|---|
| Encolar 100.000 | 79,5 ms | 17,3 ms |
| Desencolar 100.000 | 3,8 ms | 1.523 ms |

(Tiempos medidos con `console.time` en `pruebas/comparacion.js`; valores de mi equipo, cambian en cada ejecución.)

Observaciones:
- Desencolar con nodos fue ~400 veces más rápido que `shift()`, porque
  `shift()` desplaza todos los elementos restantes y `desencolar()` solo
  mueve `frente`.
- Encolar con nodos fue más lento que `push` en esta medición. Ambos son
  O(1), pero crear un `Nodo` por turno tiene un costo constante mayor
  que escribir en un arreglo ya reservado. La complejidad describe cómo
  crece el costo, no cuál operación individual es más rápida.
- La ventaja de la cola aparece en desencolar, que es la operación que
  más se repite en una fila de recepción.

  ### Complejidad

| Operación | Cola (nodos) | Arreglo |
|---|---|---|
| Encolar | O(1) | O(1) amortizado (`push`) |
| Desencolar | O(1) | O(n) (`shift`) |
| Ver frente | O(1) | O(1) |
| Está vacía | O(1) | O(1) |
| Tamaño | O(1) | O(1) |

### Explicación de la diferencia

En la cola de nodos, desencolar solo mueve `frente` al siguiente nodo:
una asignación, sin importar cuántos turnos haya. Es O(1).

En un arreglo, `shift()` quita el primer elemento y todos los demás
deben correrse una posición a la izquierda para que el índice 0 vuelva a
estar ocupado. Con n elementos, eso son n movimientos: O(n). Al sacar
100.000 turnos uno por uno, el costo total crece de forma cuadrática,
mientras que con nodos crece de forma lineal.

`push` y `encolar` son equivalentes: ambos agregan al final sin mover
nada (el arreglo solo se redimensiona de vez en cuando, por eso se dice
"amortizado").
---------------------------------------------------------------------------------------------------------------------------------
## MiniReto 6: Recepción con prioridad

### Traza manual (tiempos en minutos desde las 00:00; atención = 20 min)

Regla: al quedar libre el consultorio en el minuto t, primero se registran
todos los que llegaron hasta t (inclusive) y luego se llama al siguiente.

| Consultorio libre | Urgencias esperando | Generales esperando | Se llama | Inicio | Fin |
|---|---|---|---|---|---|
| 8:00 | — | Toby | Toby | 8:00 | 8:20 |
| 8:20 | Luna | Max, Simón | Luna | 8:20 | 8:40 |
| 8:40 | Kira | Max, Simón, Nala | Kira | 8:40 | 9:00 |
| 9:00 | Rocky | Max, Simón, Nala | Rocky | 9:00 | 9:20 |
| 9:20 | — | Max, Simón, Nala | Max | 9:20 | 9:40 |
| 9:40 | — | Simón, Nala | Simón | 9:40 | 10:00 |
| 10:00 | — | Nala | Nala | 10:00 | 10:20 |

Orden de atención: Toby, Luna, Kira, Rocky, Max, Simón, Nala.

| Mascota | Llegada | Atención | Espera |
|---|---|---|---|
| Toby | 8:00 | 8:00 | 0 |
| Luna | 8:10 | 8:20 | 10 |
| Kira | 8:25 | 8:40 | 15 |
| Rocky | 9:00 | 9:00 | 0 |
| Max | 8:05 | 9:20 | 75 |
| Simón | 8:20 | 9:40 | 80 |
| Nala | 8:40 | 10:00 | 80 |

Promedio urgencias: (10 + 15 + 0) / 3 = 8,33 min
Promedio generales: (0 + 75 + 80 + 80) / 4 = 58,75 min

Observación: Rocky llega a las 9:00, justo cuando Kira termina. Ya está
esperando, así que pasa antes que Max aunque Max lleve esperando desde
las 8:05.
---------------------------------------------------------------------------------------------------------------------------------
### Comparación programa vs. cálculo manual
El programa coincidió con la traza manual en el orden de atención, las
horas de inicio, las esperas de cada mascota y los dos promedios
(urgencias 8,33 min, generales 58,75 min). No hubo errores que documentar.
---------------------------------------------------------------------------------------------------------------------------------
## MiniReto 7: Deshacer y rehacer (Pila)

### Decisión: Pila con nodos
Apilar y desapilar solo cambian la referencia `tope`: O(1) real, sin
redimensionar. Reutiliza `Nodo`.

### Reglas
- Acción nueva: se apila en deshacer y **se vacía** rehacer.
- Deshacer: la acción pasa de la pila deshacer a la pila rehacer.
- Rehacer: la acción pasa de la pila rehacer a la pila deshacer.
- Deshacer o rehacer con la pila vacía no hace nada.

### Traza (pilas de base → tope)

| Paso | Acción | Historial | Pila deshacer | Pila rehacer |
|---|---|---|---|---|
| 0 | inicio | [] | [] | [] |
| 1 | agregar A | [A] | [agregar A] | [] |
| 2 | agregar B | [A, B] | [agregar A, agregar B] | [] |
| 3 | eliminar A | [B] | [agregar A, agregar B, eliminar A] | [] |
| 4 | deshacer | [A, B] | [agregar A, agregar B] | [eliminar A] |
| 5 | deshacer | [A] | [agregar A] | [eliminar A, agregar B] |
| 6 | rehacer | [A, B] | [agregar A, agregar B] | [eliminar A] |
| 7 | agregar C | [A, B, C] | [agregar A, agregar B, agregar C] | [] |
| 8 | rehacer | [A, B, C] | [agregar A, agregar B, agregar C] | [] |

Observaciones:
- Paso 4: al deshacer "eliminar A", A vuelve a su posición original (al inicio).
- Paso 5: deshacer "agregar B" quita B; en rehacer, B queda encima de eliminar A.
- Paso 7: la acción nueva vació la pila rehacer; "eliminar A" se perdió.
- Paso 8: rehacer con la pila vacía no hace nada.
---------------------------------------------------------------------------------------------------------------------------------
### Complejidad de Pila

| Método | Complejidad | Por qué |
|---|---|---|
| `apilar` | O(1) | Cambia 2 referencias (`nuevo.siguiente` y `tope`) |
| `desapilar` | O(1) | Mueve `tope` al siguiente |
| `verTope` | O(1) | Solo lee `tope.dato` |
| `estaVacia` | O(1) | Compara `cantidad` con 0 |
| `tamanio` | O(1) | Devuelve `cantidad` |

(`aArreglo` es O(n), pero es solo una ayuda para pruebas.)

### Comparación programa vs. traza manual
El programa coincidió con la traza manual en el historial y en el estado
de las dos pilas en los ocho pasos. El último `rehacer` no hizo nada
porque la acción nueva (agregar C) había vaciado la pila de rehacer.
---------------------------------------------------------------------------------------------------------------------------------
## MiniReto 8: Patitas v0.2, la recepción completa

### Tabla de estructuras del motor

| Estructura | Principio | Uso en Patitas | Operaciones principales y complejidad |
|---|---|---|---|
| `Cola` | FIFO (el primero en llegar es el primero en salir) | `Recepcion` guarda en una cola a las mascotas que esperan: una para urgencias y otra para generales | `encolar` O(1), `desencolar` O(1), `verFrente` O(1), `estaVacia` O(1), `tamanio` O(1) |
| `Pila` | LIFO (el último en entrar es el primero en salir) | `Editor` guarda las acciones para deshacer y rehacer (el último cambio es el primero que se revierte) | `apilar` O(1), `desapilar` O(1), `verTope` O(1), `estaVacia` O(1), `tamanio` O(1) |
| `ListaEnlazada` | Secuencial (se recorre en orden, de la cabeza a la cola) | `RegistroClinico` guarda el historial de atenciones de cada mascota, en orden cronológico | `agregarAlFinal` O(1), `agregarAlInicio` O(1), `recorrer` O(n), `buscar` O(n), `insertarDespuesDe` O(n), `eliminar` O(n) |

Las tres están hechas con `Nodo`.
---------------------------------------------------------------------------------------------------------------------------------
## MiniReto 9: El catálogo de servicios anidado

### Diseño de cada función (antes de programar)

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| `contarServicios(categoria)` | Categoría sin subcategorías: el `for...of` no se ejecuta y devuelve solo `servicios.length` | Cada subcategoría es una categoría más pequeña: `contarServicios(sub)` | Sumar los servicios propios + el resultado de cada subcategoría |
| `listarCatalogo(categoria, nivel)` | Categoría sin subcategorías: imprime su nombre y sus servicios, y no hace más llamadas | Cada subcategoría se lista con `nivel + 1` | No devuelve nada: la combinación es el orden de impresión (nombre, servicios, luego subcategorías) y la sangría `" ".repeat(nivel * 2)` |
| `profundidad(categoria)` | Categoría sin subcategorías: profundidad 1 (`1 + 0`) | `profundidad(sub)` de cada subcategoría | `1 +` la mayor de las profundidades de las subcategorías |

### Resultados

| Catálogo | `contarServicios` | `profundidad` |
|---|---|---|
| Original | 9 | 3 |
| Con "Oftalmología" dentro de "Especializada" | 10 | 4 |

Las tres funciones se actualizaron sin cambiar el código, porque recorren la estructura sin importar cuántos niveles tenga.

---------------------------------------------------------------------------------------------------------------------------------
### Traza de la pila de llamadas: `contarServicios(Cirugías)`

Cirugías no tiene servicios propios y tiene dos subcategorías: Esterilización (2 servicios) y Limpieza dental (1 servicio).

| Paso | Qué ocurre | Pila de llamadas (base → tope) | Devuelve |
|---|---|---|---|
| 1 | Se llama `contarServicios(Cirugías)`; `total = 0`; empieza el `for...of` | Cirugías | |
| 2 | Primera subcategoría: se llama `contarServicios(Esterilización)`; `total = 2`; no tiene subcategorías | Cirugías → Esterilización | |
| 3 | Esterilización termina y sale de la pila | Cirugías | 2 |
| 4 | Cirugías: `total = 0 + 2 = 2`; segunda subcategoría: se llama `contarServicios(Limpieza dental)`; `total = 1` | Cirugías → Limpieza dental | |
| 5 | Limpieza dental termina y sale de la pila | Cirugías | 1 |
| 6 | Cirugías: `total = 2 + 1 = 3`; el `for...of` termina | Cirugías | 3 |
| 7 | Cirugías sale de la pila | (vacía) | 3 |

La pila llega como máximo a 2 llamadas a la vez (la profundidad de Cirugías). Cada llamada espera el resultado de la de arriba, igual que una `Pila` LIFO: la última en entrar es la primera en salir.
---------------------------------------------------------------------------------------------------------------------------------
---------------------------------------------------------------------------------------------------------------------------------
## MiniReto 10: Buscar en profundidad: rutas y paquetes

### Diseño de cada función

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| `buscarServicio(categoria, nombre)` | El servicio está en `categoria.servicios`: lo devuelve. Sin subcategorías y sin coincidencia: `null` | `buscarServicio(sub, nombre)` en cada subcategoría | Si el resultado no es `null`, lo devuelve de inmediato (retorno temprano) y no revisa las demás subcategorías |
| `rutaDeServicio(categoria, nombre)` | El servicio está aquí: `[categoria.nombre, nombre]`. Si no está: `null` | `rutaDeServicio(sub, nombre)` en cada subcategoría | Si la ruta no es `null`, le antepone `categoria.nombre` con `[categoria.nombre, ...ruta]` |
| `sumarPrecios(categoria)` (auxiliar) | Sin subcategorías: suma solo los precios propios | `sumarPrecios(sub)` en cada subcategoría | Precios propios + suma de cada subcategoría, sin descuento |
| `precioPaquete(categoria)` (principal) | No es recursiva | Llama una sola vez a `sumarPrecios` | `sumarPrecios(categoria) * 0.9`: el descuento se aplica una vez, al final |
| `serviciosEnRango(categoria, min, max)` | Sin subcategorías: devuelve solo sus servicios dentro del rango (o `[]`) | `serviciosEnRango(sub, min, max)` en cada subcategoría | Une los arreglos de cada rama con `push(...)` |

### Resultados

| Prueba | Resultado |
|---|---|
| `rutaDeServicio(catalogo, "Rabia")` (primer nivel) | `["Patitas", "Vacunas", "Rabia"]` |
| `rutaDeServicio(catalogo, "Gata")` (más profundo) | `["Patitas", "Cirugías", "Esterilización", "Gata"]` |
| `rutaDeServicio(catalogo, "Peluquería")` (no existe) | `null` |
| `precioPaquete(Cirugías)` | 780.000 - 10 % = **702.000** |
| `serviciosEnRango(catalogo, 80000, 150000)` | Consulta a domicilio, Dermatología, Cardiología, Con anestesia, Triple felina (5 servicios) |

`buscarServicio` se detiene al encontrar el servicio: en la prueba, una categoría "trampa" ubicada después de la rama donde está el servicio nunca fue visitada.

---------------------------------------------------------------------------------------------------------------------------------
### Error común: aplicar el descuento en cada llamada recursiva

Versión incorrecta (el `* 0.9` queda dentro de la recursión):

```js
function precioPaqueteMal(categoria) {
  let total = 0;
  for (const servicio of categoria.servicios) total += servicio.precio;
  for (const sub of categoria.subcategorias) total += precioPaqueteMal(sub);
  return total * 0.9;                        // ← se descuenta en CADA llamada
}
```

Traza con `Cirugías`:

| Llamada | Suma que recibe | Devuelve (× 0,9) |
|---|---|---|
| `Esterilización` | 280.000 + 350.000 = 630.000 | 567.000 |
| `Limpieza dental` | 150.000 | 135.000 |
| `Cirugías` | 0 + 567.000 + 135.000 = 702.000 | **631.800** |

| Versión | Resultado |
|---|---|
| Correcta (descuento una vez) | 780.000 × 0,9 = **702.000** |
| Incorrecta (descuento en cada llamada) | **631.800** |

Diferencia: 70.200 pesos de más descontados.

Por qué es incorrecto: cada servicio de Esterilización y de Limpieza dental se descontó dos veces, una en su subcategoría y otra en Cirugías, o sea 0,9 × 0,9 = 0,81, y 780.000 × 0,81 = 631.800. Un paquete tiene un solo 10 % sobre el total. Con más niveles el error crece: un servicio a profundidad 4 se descontaría tres veces (0,9³ = 0,729). Por eso la suma recursiva (`sumarPrecios`) está separada del descuento (`precioPaquete`).
---------------------------------------------------------------------------------------------------------------------------------
---------------------------------------------------------------------------------------------------------------------------------
## MiniReto 11: El historial, de forma recursiva

### Idea
Una lista enlazada es un nodo seguido de otra lista más pequeña. El caso base es el nodo `null` (lista vacía) y la reducción es `nodo.siguiente`. Cada método público llama a una función auxiliar que recibe un nodo.

| Método | Auxiliar | Caso base | Combinación |
|---|---|---|---|
| `tamanioRecursivo()` | `contarNodos(nodo)` | `null` → 0 | `1 + contarNodos(nodo.siguiente)` |
| `costoTotalRecursivo()` | `sumarCostos(nodo)` | `null` → 0 | `nodo.dato.costo + sumarCostos(nodo.siguiente)` |
| `buscarRecursivo(condicion)` | `buscarDesde(nodo, condicion)` | `null` → `null` | Si cumple, devuelve el dato; si no, sigue con `nodo.siguiente` |
| `imprimirAlReves()` | `imprimirDesdeElFinal(nodo)` | `null` → no hace nada | Llama primero a `nodo.siguiente` y luego imprime |

### Verificación contra las versiones iterativas
Con los historiales de Lola, Toby y Mía, y con una lista vacía, cada método recursivo dio el mismo resultado que su equivalente iterativo (`obtenerTamanio`, suma con `recorrer` y `buscar`), incluyendo el caso en que no existe el elemento.

### ¿Por qué la pila de llamadas imprime al revés?
En `imprimirDesdeElFinal` el `console.log` va **después** de la llamada recursiva. La lista solo se recorre hacia adelante, así que las llamadas se apilan de la primera a la última atención: cada una queda en pausa esperando a la siguiente. Al llegar al `null` empieza a volver, y las llamadas se desapilan en orden LIFO: la última en entrar (la atención más reciente) es la primera en terminar, así que imprime primero. Cada llamada pendiente recuerda en su propio marco cuál nodo le toca imprimir, sin arreglo ni pila explícita: la pila de llamadas es la estructura auxiliar, solo que invisible.

### Desbordamiento de pila con 100.000 atenciones
Se generó una lista con 100.000 atenciones y se ejecutó `tamanioRecursivo()`.

| Atenciones | `tamanioRecursivo()` | `obtenerTamanio()` (iterativo) |
|---|---|---|
| 1.000 | 1000 | 1000 |
| 5.000 | 5000 | 5000 |
| 10.000 | RangeError | 10000 |
| 20.000 | RangeError | 20000 |
| 100.000 | `RangeError: Maximum call stack size exceeded` | 100000 |

(Valores de mi equipo con Node; el límite exacto cambia según la máquina, pero siempre es de unos pocos miles de llamadas.)

Causa: cada llamada recursiva deja un marco en la pila de llamadas (parámetros, variables locales y a dónde volver), y ninguna termina hasta llegar al final de la lista. Con n nodos hay n marcos al mismo tiempo, o sea memoria O(n), y la pila tiene un tamaño máximo fijo. Al superarlo, JavaScript lanza `RangeError`. La versión iterativa usa un solo `actual` que avanza, memoria O(1), y no tiene ese límite.

### Complejidad: iterativa vs. recursiva

| Operación | Iterativa: tiempo | Iterativa: memoria | Recursiva: tiempo | Recursiva: memoria |
|---|---|---|---|---|
| Tamaño | O(n) recorriendo (O(1) con el contador `tamanio`) | O(1) | O(n) | O(n) |
| Costo total | O(n) | O(1) | O(n) | O(n) |
| Buscar | O(n) peor caso | O(1) | O(n) peor caso | O(n) peor caso (un solo marco si está en la cabeza) |
| Imprimir al revés | O(n) | O(n) (necesita arreglo o pila explícita) | O(n) | O(n) (la pila de llamadas) |

En tiempo son iguales. La diferencia está en la memoria: la recursión gasta O(n) en la pila de llamadas, que además es mucho más pequeña que el heap y se desborda.

### Decisión: qué versión queda como oficial

| Operación | Versión oficial | Justificación |
|---|---|---|
| Tamaño | `obtenerTamanio()` con el contador `tamanio` | O(1) en tiempo y memoria; `tamanioRecursivo()` queda solo como ejercicio |
| Costo total | Iterativa (`recorrer`) | Misma velocidad, memoria O(1) y no se desborda con historiales largos |
| Buscar | `buscar` iterativa | Memoria O(1) y sin riesgo de `RangeError`; la recursiva no aporta nada |
| Imprimir al revés | `imprimirAlReves()` recursiva | La lista solo avanza hacia adelante: la iterativa necesitaría un arreglo o una pila explícita. El historial de una mascota tiene decenas de atenciones, muy lejos del límite de la pila. Si algún día supera unos miles, habría que cambiarla por la versión con arreglo |
---------------------------------------------------------------------------------------------------------------------------------
---------------------------------------------------------------------------------------------------------------------------------
## MiniReto 12: Patitas v1.0, cierre

### Qué construí en cada MiniReto

| MiniReto | Qué construí | Aprendizaje principal |
|---|---|---|
| 1 | `Nodo`, enlaces a mano y experimento del enlace perdido | Un nodo solo conoce al siguiente; si se pierde una flecha, lo que sigue es inalcanzable |
| 2 | `ListaEnlazada` con `cabeza`, `cola` y `tamanio`; agregar al inicio y al final | Guardar la `cola` hace que agregar al final sea O(1) |
| 3 | `buscar`, `insertarDespuesDe` y `eliminar` con casos borde | Eliminar la cola cuesta O(n) porque no hay referencia al nodo anterior |
| 4 | `RegistroClinico`, `reporte.js` (v0.1) y comparación lista vs. arreglo | La lista gana en inserciones al inicio; el arreglo, en acceso por índice |
| 5 | `Cola` FIFO con nodos y medición contra el arreglo | `desencolar` O(1) frente a `shift` O(n): 3,8 ms contra 1.523 ms con 100.000 turnos |
| 6 | `Recepcion` con dos colas y traza manual | La prioridad se resuelve con dos colas, sin ordenar nada |
| 7 | `Pila` y `Editor` con deshacer y rehacer | Una acción nueva debe vaciar la pila de rehacer |
| 8 | Patitas v0.2: simulación completa de la mañana (commit `patitas v0.2`) | Integrar cola, pila y lista en un solo flujo |
| 9 | Catálogo anidado con `contarServicios`, `listarCatalogo` y `profundidad` | Caso base + reducción + combinación; las funciones no cambian si el catálogo crece |
| 10 | `buscarServicio`, `rutaDeServicio`, `precioPaquete` y `serviciosEnRango` | Retorno temprano, rutas con arreglos y descuento aplicado una sola vez |
| 11 | Métodos recursivos de `ListaEnlazada` y prueba con 100.000 nodos | La recursión cuesta O(n) de pila y se desborda con `RangeError` |
| 12 | `demo.js`, `pruebas/todo.js`, carpetas `estructuras/` y `dominio/`, README de producto | Organizar módulos y comprobar el proyecto clonándolo desde cero |

### Qué estructura elegí para cada problema y por qué

| Problema | Estructura elegida | Por qué |
|---|---|---|
| Historial de atenciones de cada mascota | `ListaEnlazada` dentro de un `Map` (mascota → lista) | Se agrega al final en O(1) con `cola`, se recorre en orden cronológico y no hay que redimensionar nada |
| Sala de espera | `Cola` (FIFO) | El primero en llegar es el primero en salir y `desencolar` es O(1); con un arreglo, `shift` es O(n) |
| Urgencias antes que generales | Dos `Cola` en `Recepcion` | Cada tipo respeta el orden de llegada y siempre se vacía primero urgencias, sin ordenar ni buscar |
| Deshacer y rehacer | Dos `Pila` (LIFO) en `Editor` | Lo último que se hizo es lo primero que se revierte; apilar y desapilar son O(1) |
| Catálogo de servicios | Estructura anidada (categoría con servicios y subcategorías) + recursión | Cada subcategoría es una categoría más pequeña, así que el mismo código sirve para cualquier número de niveles |
| Buscar un servicio y su ruta | Recursión con retorno temprano | Se detiene al encontrarlo y la ruta se arma al volver de cada llamada |
| Precio de un paquete | Suma recursiva auxiliar + descuento en la función principal | Si el descuento va dentro de la recursión, se aplica varias veces (631.800 en lugar de 702.000) |
| Imprimir el historial al revés | Recursión (la pila de llamadas hace de pila) | La lista solo avanza; los historiales son cortos y no se acercan al límite de la pila |
| Tamaño, costo total y búsqueda en el historial | Versiones iterativas (y el contador `tamanio`) | Misma velocidad que la recursión, memoria O(1) y sin riesgo de `RangeError` |

### Verificación final
- `node demo.js` muestra las cinco secciones sin errores.
- `node pruebas/todo.js` muestra OK en las 35 pruebas (un caso normal y uno borde por estructura).
- El repositorio se clonó en una carpeta nueva y la demostración y las pruebas funcionaron.
- El historial de git tiene un commit por MiniReto.
---------------------------------------------------------------------------------------------------------------------------------