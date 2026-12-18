const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');
const RegistroClinico = require('../src/dominio/RegistroClinico');
const Recepcion = require('../src/dominio/Recepcion');
const Editor = require('../src/dominio/Editor');
const { catalogo, contarServicios, profundidad, rutaDeServicio, precioPaquete } = require('../src/dominio/catalogo');

let fallas = 0;
let total = 0;

function verificar(descripcion, real, esperado) {
  const ok = JSON.stringify(real) === JSON.stringify(esperado);
  total++;
  if (!ok) {
    fallas++;
  }
  console.log(`${ok ? 'OK   ' : 'FALLA'} ${descripcion}`);
  if (!ok) {
    console.log('   esperado:', esperado, ' real:', real);
  }
}

// ---------- Nodo ----------
console.log('--- Nodo ---');
const n1 = new Nodo('A');
const n2 = new Nodo('B');
verificar('Normal: guarda el dato y siguiente es null', [n1.dato, n1.siguiente], ['A', null]);
n1.siguiente = n2;
n1.siguiente = null;
verificar('Borde: cortar el enlace deja a B inalcanzable desde A', n1.siguiente, null);

// ---------- ListaEnlazada ----------
console.log('--- ListaEnlazada ---');
const lista = new ListaEnlazada();
verificar('Borde: lista nueva está vacía', [lista.estaVacia(), lista.cabeza, lista.cola], [true, null, null]);
verificar('Borde: eliminar en lista vacía devuelve null', lista.eliminar((d) => d === 1), null);
verificar('Borde: buscar en lista vacía devuelve null', lista.buscar((d) => d === 1), null);
lista.agregarAlFinal({ costo: 10 });
lista.agregarAlFinal({ costo: 20 });
lista.agregarAlInicio({ costo: 5 });
verificar('Normal: agregarAlInicio y agregarAlFinal', lista.aArreglo().map((d) => d.costo), [5, 10, 20]);
verificar('Normal: obtenerTamanio', lista.obtenerTamanio(), 3);
verificar('Normal: buscar', lista.buscar((d) => d.costo === 10), { costo: 10 });
verificar('Normal: insertarDespuesDe', [lista.insertarDespuesDe((d) => d.costo === 10, { costo: 15 }), lista.aArreglo().map((d) => d.costo)], [true, [5, 10, 15, 20]]);
verificar('Normal: eliminar un intermedio', [lista.eliminar((d) => d.costo === 15), lista.obtenerTamanio()], [{ costo: 15 }, 3]);
verificar('Borde: eliminar la cola mueve cola al anterior', [lista.eliminar((d) => d.costo === 20), lista.cola.dato], [{ costo: 20 }, { costo: 10 }]);
verificar('Normal: métodos recursivos = iterativos',
  [lista.tamanioRecursivo(), lista.costoTotalRecursivo(), lista.buscarRecursivo((d) => d.costo === 10)],
  [lista.obtenerTamanio(), 15, lista.buscar((d) => d.costo === 10)]);
verificar('Borde: buscarRecursivo de algo que no existe', lista.buscarRecursivo((d) => d.costo === 999), null);
lista.eliminar((d) => d.costo === 5);
lista.eliminar((d) => d.costo === 10);
verificar('Borde: eliminar el único nodo deja cabeza y cola en null', [lista.cabeza, lista.cola, lista.tamanioRecursivo()], [null, null, 0]);

// ---------- Cola ----------
console.log('--- Cola ---');
const cola = new Cola();
verificar('Borde: desencolar y verFrente en cola vacía', [cola.desencolar(), cola.verFrente(), cola.estaVacia()], [null, null, true]);
cola.encolar('Lola');
cola.encolar('Toby');
cola.encolar('Mía');
verificar('Normal: verFrente no saca', [cola.verFrente(), cola.tamanio()], ['Lola', 3]);
verificar('Normal: orden FIFO', [cola.desencolar(), cola.desencolar(), cola.desencolar()], ['Lola', 'Toby', 'Mía']);
verificar('Borde: al vaciarse, frente y final quedan en null', [cola.frente, cola.final], [null, null]);

// ---------- Pila ----------
console.log('--- Pila ---');
const pila = new Pila();
verificar('Borde: desapilar y verTope en pila vacía', [pila.desapilar(), pila.verTope(), pila.estaVacia()], [null, null, true]);
pila.apilar(1);
pila.apilar(2);
pila.apilar(3);
verificar('Normal: verTope no saca', [pila.verTope(), pila.tamanio()], [3, 3]);
verificar('Normal: orden LIFO', [pila.desapilar(), pila.desapilar(), pila.desapilar()], [3, 2, 1]);
verificar('Borde: pila vacía tras desapilar todo', [pila.estaVacia(), pila.tope], [true, null]);

// ---------- RegistroClinico ----------
console.log('--- RegistroClinico ---');
const registro = new RegistroClinico();
registro.registrarAtencion('Lola', { motivo: 'Vacuna' });
registro.registrarAtencion('Lola', { motivo: 'Control' });
verificar('Normal: guarda las atenciones en orden', registro.historiales.get('Lola').aArreglo().map((a) => a.motivo), ['Vacuna', 'Control']);
verificar('Borde: mascota sin historial', registro.historiales.get('Max'), undefined);

// ---------- Recepcion ----------
console.log('--- Recepcion ---');
const recepcion = new Recepcion();
verificar('Borde: sala vacía devuelve null', [recepcion.llamarSiguiente(), recepcion.hayEsperando()], [null, false]);
recepcion.registrarLlegada({ mascota: 'Toby', tipo: 'General' });
recepcion.registrarLlegada({ mascota: 'Luna', tipo: 'Urgencia' });
verificar('Normal: la urgencia pasa primero', [recepcion.llamarSiguiente().mascota, recepcion.llamarSiguiente().mascota], ['Luna', 'Toby']);

// ---------- Editor ----------
console.log('--- Editor ---');
const editor = new Editor();
verificar('Borde: deshacer y rehacer sin acciones', [editor.deshacer(), editor.rehacer()], [false, false]);
editor.agregar('Lola', { motivo: 'A' });
editor.agregar('Lola', { motivo: 'B' });
const motivos = () => editor.registro.historiales.get('Lola').aArreglo().map((a) => a.motivo);
editor.deshacer();
verificar('Normal: deshacer quita la última', motivos(), ['A']);
editor.rehacer();
verificar('Normal: rehacer la devuelve', motivos(), ['A', 'B']);
editor.deshacer();
editor.agregar('Lola', { motivo: 'C' });
verificar('Borde: una acción nueva vacía rehacer', [editor.rehacer(), motivos()], [false, ['A', 'C']]);

// ---------- Catálogo ----------
console.log('--- Catálogo ---');
const cirugias = catalogo.subcategorias[1];
verificar('Normal: contarServicios y profundidad', [contarServicios(catalogo), profundidad(catalogo)], [9, 3]);
verificar('Normal: rutaDeServicio de Gata', rutaDeServicio(catalogo, 'Gata'), ['Patitas', 'Cirugías', 'Esterilización', 'Gata']);
verificar('Borde: rutaDeServicio de un servicio que no existe', rutaDeServicio(catalogo, 'Peluquería'), null);
verificar('Normal: precioPaquete de Cirugías', precioPaquete(cirugias), 702000);
verificar('Borde: precioPaquete de una categoría vacía', precioPaquete({ nombre: 'Vacía', servicios: [], subcategorias: [] }), 0);

// ---------- Resultado ----------
console.log(`\nResultado: ${total - fallas} OK, ${fallas} FALLA (de ${total})`);
process.exitCode = fallas === 0 ? 0 : 1;