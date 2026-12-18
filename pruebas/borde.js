const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

function verificar(descripcion, real, esperado) {
  const ok = JSON.stringify(real) === JSON.stringify(esperado);
  console.log(`${ok ? 'OK   ' : 'FALLA'} ${descripcion}`);
  if (!ok) {
    console.log('   esperado:', esperado, ' real:', real);
  }
}

// Revisa cabeza, cola y tamanio. Si la lista debe estar vacía, el arreglo es []
function revisar(nombre, lista, arregloEsperado) {
  const n = arregloEsperado.length;
  verificar(`${nombre}: aArreglo`, lista.aArreglo(), arregloEsperado);
  verificar(`${nombre}: tamanio`, lista.tamanio, n);
  if (n === 0) {
    verificar(`${nombre}: cabeza es null`, lista.cabeza, null);
    verificar(`${nombre}: cola es null`, lista.cola, null);
  } else {
    verificar(`${nombre}: cabeza.dato`, lista.cabeza.dato, arregloEsperado[0]);
    verificar(`${nombre}: cola.dato`, lista.cola.dato, arregloEsperado[n - 1]);
    verificar(`${nombre}: cola.siguiente es null`, lista.cola.siguiente, null);
  }
}

// Crea una lista A, B, C
function crearLista() {
  const lista = new ListaEnlazada();
  lista.agregarAlFinal('A');
  lista.agregarAlFinal('B');
  lista.agregarAlFinal('C');
  return lista;
}

// ---------- buscar ----------
const lb = crearLista();
verificar('buscar: encuentra B', lb.buscar(d => d === 'B'), 'B');
verificar('buscar: no existe devuelve null', lb.buscar(d => d === 'Z'), null);
verificar('buscar en lista vacía devuelve null', new ListaEnlazada().buscar(d => d === 'A'), null);
revisar('buscar no modifica la lista', lb, ['A', 'B', 'C']);

// ---------- Caso 1: eliminar en lista vacía ----------
const l1 = new ListaEnlazada();
verificar('Caso 1: eliminar en vacía devuelve null', l1.eliminar(d => d === 'A'), null);
revisar('Caso 1 (eliminar en vacía)', l1, []);

// ---------- Caso 2: eliminar el único nodo ----------
const l2 = new ListaEnlazada();
l2.agregarAlFinal('A');
verificar('Caso 2: devuelve el dato eliminado', l2.eliminar(d => d === 'A'), 'A');
revisar('Caso 2 (eliminar único nodo)', l2, []);

// ---------- Caso 3: eliminar la cabeza ----------
const l3 = crearLista();
verificar('Caso 3: devuelve el dato eliminado', l3.eliminar(d => d === 'A'), 'A');
revisar('Caso 3 (eliminar cabeza)', l3, ['B', 'C']);

// ---------- Caso 4: eliminar la cola ----------
const l4 = crearLista();
verificar('Caso 4: devuelve el dato eliminado', l4.eliminar(d => d === 'C'), 'C');
revisar('Caso 4 (eliminar cola)', l4, ['A', 'B']);

// ---------- Caso 5: eliminar algo que no existe ----------
const l5 = crearLista();
verificar('Caso 5: devuelve null', l5.eliminar(d => d === 'Z'), null);
revisar('Caso 5 (eliminar inexistente)', l5, ['A', 'B', 'C']);

// ---------- Caso 6: insertar después de la cola ----------
const l6 = crearLista();
verificar('Caso 6: inserta correctamente', l6.insertarDespuesDe(d => d === 'C', 'D'), true);
revisar('Caso 6 (insertar después de la cola)', l6, ['A', 'B', 'C', 'D']);

// ---------- Extra necesario: eliminar intermedio e insertar en medio ----------
const l7 = crearLista();
verificar('Intermedio: devuelve el dato eliminado', l7.eliminar(d => d === 'B'), 'B');
revisar('Eliminar intermedio', l7, ['A', 'C']);

const l8 = crearLista();
l8.insertarDespuesDe(d => d === 'A', 'X');
revisar('Insertar en medio (después de A)', l8, ['A', 'X', 'B', 'C']);

const l9 = crearLista();
verificar('Insertar con condición inexistente devuelve false', l9.insertarDespuesDe(d => d === 'Z', 'X'), false);
revisar('Insertar con condición inexistente no modifica', l9, ['A', 'B', 'C']);