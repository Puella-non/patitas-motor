const Cola = require('../src/estructuras/Cola');

const N = 100000;

// ---------- Cola con nodos ----------
const cola = new Cola();

console.time('Cola (nodos): encolar 100.000');
for (let i = 0; i < N; i++) {
  cola.encolar({ mascota: 'M' + i, tutor: 'T' + i, horaLlegada: '08:00', motivo: 'Consulta' });
}
console.timeEnd('Cola (nodos): encolar 100.000');

console.time('Cola (nodos): desencolar 100.000');
for (let i = 0; i < N; i++) {
  cola.desencolar();
}
console.timeEnd('Cola (nodos): desencolar 100.000');

// ---------- Arreglo con push y shift ----------
const arreglo = [];

console.time('Arreglo: push 100.000');
for (let i = 0; i < N; i++) {
  arreglo.push({ mascota: 'M' + i, tutor: 'T' + i, horaLlegada: '08:00', motivo: 'Consulta' });
}
console.timeEnd('Arreglo: push 100.000');

console.time('Arreglo: shift 100.000');
for (let i = 0; i < N; i++) {
  arreglo.shift();
}
console.timeEnd('Arreglo: shift 100.000');