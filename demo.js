const Recepcion = require('./src/dominio/Recepcion');
const Editor = require('./src/dominio/Editor');
const {
  catalogo, contarServicios, listarCatalogo, profundidad,
  buscarServicio, rutaDeServicio, precioPaquete
} = require('./src/dominio/catalogo');

function formatoPesos(valor) {
  return '$' + valor.toLocaleString('es-CO');
}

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

function titulo(texto) {
  console.log(`\n===== ${texto} =====`);
}

// ---------- 1. Catálogo de servicios ----------
titulo('1. CATÁLOGO DE SERVICIOS');
listarCatalogo(catalogo);
console.log(`\nServicios: ${contarServicios(catalogo)}`);
console.log(`Profundidad: ${profundidad(catalogo)}`);

// ---------- 2. Simulación de la mañana ----------
titulo('2. SIMULACIÓN DE LA MAÑANA (urgencias primero)');

const turnos = [
  { mascota: 'Toby',  tipo: 'General',  motivo: 'Control de vacunas',       llegada: aMinutos('08:00') },
  { mascota: 'Max',   tipo: 'General',  motivo: 'Revisión de piel',         llegada: aMinutos('08:05') },
  { mascota: 'Luna',  tipo: 'Urgencia', motivo: 'Intoxicación',             llegada: aMinutos('08:10') },
  { mascota: 'Simón', tipo: 'General',  motivo: 'Corte de uñas',            llegada: aMinutos('08:20') },
  { mascota: 'Kira',  tipo: 'Urgencia', motivo: 'Herida en pata',           llegada: aMinutos('08:25') },
  { mascota: 'Nala',  tipo: 'General',  motivo: 'Desparasitación',          llegada: aMinutos('08:40') },
  { mascota: 'Rocky', tipo: 'Urgencia', motivo: 'Dificultad para respirar', llegada: aMinutos('09:00') },
];

const DURACION = 20;                 // minutos por atención
const recepcion = new Recepcion();
const atendidas = [];                // orden real de atención

let tiempo = turnos[0].llegada;
let siguienteLlegada = 0;

while (atendidas.length < turnos.length) {
  // Registrar a todos los que ya llegaron
  while (siguienteLlegada < turnos.length && turnos[siguienteLlegada].llegada <= tiempo) {
    recepcion.registrarLlegada(turnos[siguienteLlegada]);
    siguienteLlegada++;
  }

  // Sin nadie esperando, el reloj salta a la próxima llegada
  if (!recepcion.hayEsperando()) {
    tiempo = turnos[siguienteLlegada].llegada;
    continue;
  }

  const turno = recepcion.llamarSiguiente();
  atendidas.push({ turno, inicio: tiempo });
  console.log(`${aHora(tiempo)}  ${turno.mascota.padEnd(6)} ${turno.tipo.padEnd(8)} (llegó ${aHora(turno.llegada)}, esperó ${tiempo - turno.llegada} min)`);
  tiempo += DURACION;
}

// ---------- 3. Corrección con deshacer y rehacer ----------
titulo('3. CORRECCIÓN CON DESHACER Y REHACER');

const editor = new Editor();

function mostrar(mascota) {
  const historial = editor.registro.historiales.get(mascota);
  const motivos = historial === undefined ? [] : historial.aArreglo().map((a) => a.motivo);
  console.log(`  Historial de ${mascota}: [${motivos.join(', ')}]`);
}

// Se registran todas las atenciones en orden; la última se registra mal
atendidas.forEach((fila, i) => {
  const atencion = { hora: aHora(fila.inicio), motivo: fila.turno.motivo, tipo: fila.turno.tipo };
  const esLaUltima = i === atendidas.length - 1;
  editor.agregar(esLaUltima ? 'Max' : fila.turno.mascota, atencion);   // error: la última va a Max
});

const ultima = atendidas[atendidas.length - 1];
const atencionUltima = { hora: aHora(ultima.inicio), motivo: ultima.turno.motivo, tipo: ultima.turno.tipo };

console.log(`Error: la atención de ${ultima.turno.mascota} ("${ultima.turno.motivo}") se registró en Max`);
mostrar('Max');

console.log('\nDeshacer:');
editor.deshacer();
mostrar('Max');

console.log('Rehacer (vuelve el error):');
editor.rehacer();
mostrar('Max');

console.log('Deshacer otra vez y registrar bien (esto vacía rehacer):');
editor.deshacer();
editor.agregar(ultima.turno.mascota, atencionUltima);
mostrar('Max');
mostrar(ultima.turno.mascota);
console.log(`  Rehacer ahora: ${editor.rehacer() ? 'rehízo algo' : 'nada que rehacer'}`);

// ---------- 4. Historiales finales ----------
titulo('4. HISTORIALES FINALES');
editor.registro.historiales.forEach((historial, mascota) => {
  console.log(mascota);
  historial.recorrer((a) => {
    console.log(`  ${a.hora} - ${a.motivo} (${a.tipo})`);
  });
});

// ---------- 5. Búsqueda de un servicio: ruta y paquete ----------
titulo('5. BÚSQUEDA DE UN SERVICIO');
for (const nombre of ['Gata', 'Peluquería']) {
  const servicio = buscarServicio(catalogo, nombre);
  const ruta = rutaDeServicio(catalogo, nombre);
  if (servicio === null) {
    console.log(`${nombre}: no existe en el catálogo`);
  } else {
    console.log(`${nombre}: ${formatoPesos(servicio.precio)}`);
    console.log(`  Ruta: ${ruta.join(' › ')}`);
  }
}

const cirugias = catalogo.subcategorias[1];
console.log(`\nPaquete completo de ${cirugias.nombre} (10 % de descuento): ${formatoPesos(precioPaquete(cirugias))}`);