const Pila = require('../src/estructuras/Pila');
const Editor = require('../src/dominio/Editor');

function verificar(descripcion, real, esperado) {
  const ok = JSON.stringify(real) === JSON.stringify(esperado);
  console.log(`${ok ? 'OK   ' : 'FALLA'} ${descripcion}`);
  if (!ok) {
    console.log('   esperado:', esperado, ' real:', real);
  }
}

// ---------- Pila sola: LIFO y vacía ----------
const pila = new Pila();
verificar('Pila nueva: estaVacia()', pila.estaVacia(), true);
verificar('Pila nueva: desapilar() devuelve null', pila.desapilar(), null);
verificar('Pila nueva: verTope() devuelve null', pila.verTope(), null);
pila.apilar(1);
pila.apilar(2);
pila.apilar(3);
verificar('Pila: tamanio() es 3', pila.tamanio(), 3);
verificar('Pila: verTope() es 3 y no saca', pila.verTope(), 3);
verificar('Pila: orden LIFO', [pila.desapilar(), pila.desapilar(), pila.desapilar()], [3, 2, 1]);
verificar('Pila: queda vacía', pila.estaVacia(), true);

// ---------- Editor con pilas vacías ----------
const vacio = new Editor();
verificar('Editor nuevo: deshacer() no falla y devuelve false', vacio.deshacer(), false);
verificar('Editor nuevo: rehacer() no falla y devuelve false', vacio.rehacer(), false);

// ---------- Secuencia del reto ----------
const A = { motivo: 'A' };
const B = { motivo: 'B' };
const C = { motivo: 'C' };

const editor = new Editor();

// Devuelve el estado actual: historial y las dos pilas (base -> tope)
function estado() {
  const historial = editor.registro.historiales.get('Lola');
  return {
    historial: historial ? historial.aArreglo().map((a) => a.motivo) : [],
    tamanio: historial ? historial.tamanio : 0,
    deshacer: editor.pilaDeshacer.aArreglo().map((x) => x.descripcion),
    rehacer: editor.pilaRehacer.aArreglo().map((x) => x.descripcion),
  };
}

// Ejecuta una acción, muestra la traza y verifica
function paso(numero, nombre, accion, historialEsperado, deshacerEsperado, rehacerEsperado) {
  accion();
  const e = estado();
  console.log(`\nPaso ${numero}: ${nombre}`);
  console.log('  historial:', e.historial, '| deshacer:', e.deshacer, '| rehacer:', e.rehacer);
  verificar(`Paso ${numero}: historial`, e.historial, historialEsperado);
  verificar(`Paso ${numero}: tamanio coincide`, e.tamanio, historialEsperado.length);
  verificar(`Paso ${numero}: pila deshacer`, e.deshacer, deshacerEsperado);
  verificar(`Paso ${numero}: pila rehacer`, e.rehacer, rehacerEsperado);
}

paso(1, 'agregar A', () => editor.agregar('Lola', A),
  ['A'], ['agregar A'], []);

paso(2, 'agregar B', () => editor.agregar('Lola', B),
  ['A', 'B'], ['agregar A', 'agregar B'], []);

paso(3, 'eliminar A', () => editor.eliminar('Lola', (d) => d.motivo === 'A'),
  ['B'], ['agregar A', 'agregar B', 'eliminar A'], []);

paso(4, 'deshacer', () => editor.deshacer(),
  ['A', 'B'], ['agregar A', 'agregar B'], ['eliminar A']);

paso(5, 'deshacer', () => editor.deshacer(),
  ['A'], ['agregar A'], ['eliminar A', 'agregar B']);

paso(6, 'rehacer', () => editor.rehacer(),
  ['A', 'B'], ['agregar A', 'agregar B'], ['eliminar A']);

paso(7, 'agregar C', () => editor.agregar('Lola', C),
  ['A', 'B', 'C'], ['agregar A', 'agregar B', 'agregar C'], []);

// Paso 8: rehacer no debe hacer nada
let resultadoPaso8;
paso(8, 'rehacer (no debe hacer nada)', () => { resultadoPaso8 = editor.rehacer(); },
  ['A', 'B', 'C'], ['agregar A', 'agregar B', 'agregar C'], []);
verificar('Paso 8: rehacer() devuelve false', resultadoPaso8, false);

// ---------- Extra mínimo: eliminar intermedio y deshacer lo devuelve a su lugar ----------
const ed2 = new Editor();
ed2.agregar('Lola', A);
ed2.agregar('Lola', B);
ed2.agregar('Lola', C);
ed2.eliminar('Lola', (d) => d.motivo === 'B');
ed2.deshacer();
verificar('Deshacer eliminar intermedio: B vuelve a su lugar',
  ed2.registro.historiales.get('Lola').aArreglo().map((a) => a.motivo), ['A', 'B', 'C']);