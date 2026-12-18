const Cola = require('../src/estructuras/Cola');

function verificar(descripcion, real, esperado) {
  const ok = JSON.stringify(real) === JSON.stringify(esperado);
  console.log(`${ok ? 'OK   ' : 'FALLA'} ${descripcion}`);
  if (!ok) {
    console.log('   esperado:', esperado, ' real:', real);
  }
}

const turnos = [
  { mascota: 'Lola',  tutor: 'Ana Gómez',    horaLlegada: '08:00', motivo: 'Vacunación' },
  { mascota: 'Toby',  tutor: 'Carlos Ruiz',  horaLlegada: '08:10', motivo: 'Cojera' },
  { mascota: 'Mía',   tutor: 'Sofía Pérez',  horaLlegada: '08:20', motivo: 'Control' },
  { mascota: 'Rocky', tutor: 'Juan Mora',    horaLlegada: '08:30', motivo: 'Limpieza dental' },
  { mascota: 'Nala',  tutor: 'Paula Díaz',   horaLlegada: '08:40', motivo: 'Consulta' },
];

// ---------- Cola recién creada ----------
const cola = new Cola();
verificar('Nueva: estaVacia()', cola.estaVacia(), true);
verificar('Nueva: tamanio()', cola.tamanio(), 0);
verificar('Nueva: verFrente() es null', cola.verFrente(), null);
verificar('Nueva: desencolar() devuelve null', cola.desencolar(), null);
verificar('Nueva: frente es null', cola.frente, null);
verificar('Nueva: final es null', cola.final, null);

// ---------- Encolar los cinco turnos ----------
turnos.forEach((t) => cola.encolar(t));
verificar('Tras encolar: tamanio() es 5', cola.tamanio(), 5);
verificar('Tras encolar: estaVacia() es false', cola.estaVacia(), false);
verificar('Tras encolar: frente es Lola', cola.verFrente().mascota, 'Lola');
verificar('Tras encolar: final es Nala', cola.final.dato.mascota, 'Nala');

// ---------- verFrente no saca ----------
cola.verFrente();
verificar('verFrente no cambia el tamaño', cola.tamanio(), 5);

// ---------- Desencolar: orden FIFO ----------
const salida = [];
while (!cola.estaVacia()) {
  salida.push(cola.desencolar().mascota);
}
verificar('Orden de salida FIFO', salida, ['Lola', 'Toby', 'Mía', 'Rocky', 'Nala']);

// ---------- Estado tras quedar vacía ----------
verificar('Vacía: tamanio() es 0', cola.tamanio(), 0);
verificar('Vacía: frente es null', cola.frente, null);
verificar('Vacía: final es null', cola.final, null);
verificar('Vacía: desencolar() devuelve null', cola.desencolar(), null);

// ---------- La cola sigue sirviendo después de vaciarse ----------
cola.encolar(turnos[0]);
verificar('Reutilizada: frente es Lola', cola.verFrente().mascota, 'Lola');
verificar('Reutilizada: frente y final son el mismo nodo', cola.frente === cola.final, true);