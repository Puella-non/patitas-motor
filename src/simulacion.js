const Recepcion = require('./Recepcion');

const DURACION = 20;   // minutos por atención

// "08:05" -> 485
function aMinutos(hora) {
  const partes = hora.split(':');
  return Number(partes[0]) * 60 + Number(partes[1]);
}

// 485 -> "08:05"
function aHora(minutos) {
  const h = String(Math.floor(minutos / 60)).padStart(2, '0');
  const m = String(minutos % 60).padStart(2, '0');
  return `${h}:${m}`;
}

// Llegadas del sábado, ordenadas por hora de llegada
const turnos = [
  { mascota: 'Toby',   tipo: 'General',  motivo: 'Control de vacunas',      llegada: aMinutos('08:00') },
  { mascota: 'Max',    tipo: 'General',  motivo: 'Revisión de piel',        llegada: aMinutos('08:05') },
  { mascota: 'Luna',   tipo: 'Urgencia', motivo: 'Intoxicación',            llegada: aMinutos('08:10') },
  { mascota: 'Simón',  tipo: 'General',  motivo: 'Corte de uñas',           llegada: aMinutos('08:20') },
  { mascota: 'Kira',   tipo: 'Urgencia', motivo: 'Herida en pata',          llegada: aMinutos('08:25') },
  { mascota: 'Nala',   tipo: 'General',  motivo: 'Desparasitación',         llegada: aMinutos('08:40') },
  { mascota: 'Rocky',  tipo: 'Urgencia', motivo: 'Dificultad para respirar', llegada: aMinutos('09:00') },
];

const recepcion = new Recepcion();

let tiempo = turnos[0].llegada;   // reloj de la simulación (minutos)
let siguienteLlegada = 0;         // índice del próximo turno que aún no ha llegado
let atendidos = 0;

// Acumuladores para los promedios
let sumaUrgencias = 0;
let cantidadUrgencias = 0;
let sumaGenerales = 0;
let cantidadGenerales = 0;

console.log('===== SIMULACIÓN · SÁBADO EN PATITAS =====');
console.log('Mascota  | Tipo     | Llegada | Atención | Espera');

while (atendidos < turnos.length) {
  // 1. Registrar a todos los que ya llegaron (hasta "tiempo" inclusive)
  while (siguienteLlegada < turnos.length && turnos[siguienteLlegada].llegada <= tiempo) {
    recepcion.registrarLlegada(turnos[siguienteLlegada]);
    siguienteLlegada++;
  }

  // 2. Si no hay nadie esperando, el reloj salta a la próxima llegada
  if (!recepcion.hayEsperando()) {
    tiempo = turnos[siguienteLlegada].llegada;
    continue;
  }

  // 3. El consultorio está libre: llamar al siguiente
  const turno = recepcion.llamarSiguiente();
  const espera = tiempo - turno.llegada;

  console.log(
    `${turno.mascota.padEnd(8)} | ${turno.tipo.padEnd(8)} | ${aHora(turno.llegada)}   | ${aHora(tiempo)}    | ${espera} min`
  );

  if (turno.tipo === 'Urgencia') {
    sumaUrgencias += espera;
    cantidadUrgencias++;
  } else {
    sumaGenerales += espera;
    cantidadGenerales++;
  }

  // 4. La atención ocupa el consultorio 20 minutos
  tiempo += DURACION;
  atendidos++;
}

console.log(`\nEspera promedio urgencias: ${(sumaUrgencias / cantidadUrgencias).toFixed(2)} min`);
console.log(`Espera promedio generales: ${(sumaGenerales / cantidadGenerales).toFixed(2)} min`);