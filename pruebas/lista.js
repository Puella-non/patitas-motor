const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

// Compara dos valores e imprime si pasó o falló
function verificar(descripcion, real, esperado) {
  const ok = JSON.stringify(real) === JSON.stringify(esperado);
  console.log(`${ok ? 'OK   ' : 'FALLA'} ${descripcion}`);
  if (!ok) {
    console.log('   esperado:', esperado, ' real:', real);
  }
}

// Revisa cabeza, cola, tamaño y orden de la lista
function revisar(nombre, lista, arregloEsperado) {
  const n = arregloEsperado.length;
  verificar(`${nombre}: aArreglo`, lista.aArreglo(), arregloEsperado);
  verificar(`${nombre}: tamanio`, lista.tamanio, n);
  verificar(`${nombre}: obtenerTamanio()`, lista.obtenerTamanio(), n);
  verificar(`${nombre}: cabeza.dato`, lista.cabeza.dato, arregloEsperado[0]);
  verificar(`${nombre}: cola.dato`, lista.cola.dato, arregloEsperado[n - 1]);
  verificar(`${nombre}: cola.siguiente es null`, lista.cola.siguiente, null);
}

// ---------- Lista nueva ----------
const vacia = new ListaEnlazada();
verificar('Lista nueva: estaVacia()', vacia.estaVacia(), true);
verificar('Lista nueva: cabeza', vacia.cabeza, null);
verificar('Lista nueva: cola', vacia.cola, null);
verificar('Lista nueva: tamanio', vacia.tamanio, 0);

// ---------- AL FINAL ----------
// Caso 1: lista vacía
const l1 = new ListaEnlazada();
l1.agregarAlFinal('A');
revisar('Caso 1 (final, vacía)', l1, ['A']);
verificar('Caso 1: cabeza y cola son el mismo nodo', l1.cabeza === l1.cola, true);

// Caso 2: lista con un nodo
l1.agregarAlFinal('B');
revisar('Caso 2 (final, un nodo)', l1, ['A', 'B']);

// Caso 3: lista con varios nodos
l1.agregarAlFinal('C');
revisar('Caso 3 (final, varios)', l1, ['A', 'B', 'C']);

// ---------- AL INICIO ----------
// Caso 4: lista vacía
const l2 = new ListaEnlazada();
l2.agregarAlInicio('C');
revisar('Caso 4 (inicio, vacía)', l2, ['C']);
verificar('Caso 4: cabeza y cola son el mismo nodo', l2.cabeza === l2.cola, true);

// Caso 5: lista con un nodo
l2.agregarAlInicio('B');
revisar('Caso 5 (inicio, un nodo)', l2, ['B', 'C']);

// Caso 6: lista con varios nodos
l2.agregarAlInicio('A');
revisar('Caso 6 (inicio, varios)', l2, ['A', 'B', 'C']);

// ---------- recorrer con callback ----------
const vistos = [];
l2.recorrer((dato) => vistos.push(dato));
verificar('recorrer: visita todos en orden', vistos, ['A', 'B', 'C']);