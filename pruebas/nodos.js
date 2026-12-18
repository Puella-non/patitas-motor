const Nodo = require('../src/estructuras/Nodo');

// Atenciones de Lola, gata de 4 años
const atencion1 = {fecha: '02/02', motivo: 'Vacunación', veterinario: 'Dra. Ríos', costo: 85000};
const atencion2 = {fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000};
const atencion3 = {fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000};

// Un nodo por atención
const nodo1 = new Nodo(atencion1);
const nodo2 = new Nodo(atencion2);
const nodo3 = new Nodo(atencion3);

nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;

const cabeza = nodo1;

//cabeza.siguiente = null; experimento temporal para ver qué para al romper la cadena.

// Recorrido de principio a fin
console.log('Historial clínico de Lola:');
let actual = cabeza;
let numero = 1;
while (actual !== null) {
  const a = actual.dato;
  console.log(
    `${numero}. ${a.fecha} - ${a.motivo} (${a.veterinario}) - $${a.costo.toLocaleString('es-CO')}`
  );
  actual = actual.siguiente;
  numero++;
}

// Segundo recorrido: sumar costos
let total = 0;
let nodoActual = cabeza;
while (nodoActual !== null) {
  total += nodoActual.dato.costo;
  nodoActual = nodoActual.siguiente;
}
console.log(`Costo total del historial: $${total.toLocaleString('es-CO')}`);