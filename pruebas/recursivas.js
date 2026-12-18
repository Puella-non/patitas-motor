const RegistroClinico = require('../src/dominio/RegistroClinico');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

function verificar(descripcion, real, esperado) {
  const ok = JSON.stringify(real) === JSON.stringify(esperado);
  console.log(`${ok ? 'OK   ' : 'FALLA'} ${descripcion}`);
  if (!ok) {
    console.log('   esperado:', esperado, ' real:', real);
  }
}

// ---------- Historiales de Lola, Toby y Mía ----------
const registro = new RegistroClinico();
registro.registrarAtencion('Lola', { fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 });
registro.registrarAtencion('Lola', { fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 });
registro.registrarAtencion('Lola', { fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 });
registro.registrarAtencion('Toby', { fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 });
registro.registrarAtencion('Toby', { fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 });
registro.registrarAtencion('Toby', { fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 });
registro.registrarAtencion('Mía', { fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 });
registro.registrarAtencion('Mía', { fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 });

const esVacuna = (a) => a.motivo.includes('Vacunación');
const noExiste = (a) => a.motivo === 'Peluquería';

registro.historiales.forEach((historial, mascota) => {
  // Versiones iterativas (con recorrer y buscar)
  let costoIterativo = 0;
  historial.recorrer((a) => { costoIterativo += a.costo; });

  verificar(`${mascota}: tamanioRecursivo = obtenerTamanio`, historial.tamanioRecursivo(), historial.obtenerTamanio());
  verificar(`${mascota}: costoTotalRecursivo = costo iterativo`, historial.costoTotalRecursivo(), costoIterativo);
  verificar(`${mascota}: buscarRecursivo = buscar (existe)`, historial.buscarRecursivo(esVacuna), historial.buscar(esVacuna));
  verificar(`${mascota}: buscarRecursivo = buscar (no existe)`, historial.buscarRecursivo(noExiste), historial.buscar(noExiste));
});

// ---------- Lista vacía ----------
const vacia = new ListaEnlazada();
verificar('Vacía: tamanioRecursivo', vacia.tamanioRecursivo(), 0);
verificar('Vacía: costoTotalRecursivo', vacia.costoTotalRecursivo(), 0);
verificar('Vacía: buscarRecursivo', vacia.buscarRecursivo(esVacuna), null);

// ---------- imprimirAlReves ----------
console.log('\nimprimirAlReves() de Lola (más reciente a más antigua):');
registro.historiales.get('Lola').imprimirAlReves();

// ---------- Muchas atenciones: desbordamiento de pila ----------
console.log('\nPrueba de pila de llamadas:');
function listaDe(n) {
  const lista = new ListaEnlazada();
  for (let i = 0; i < n; i++) {
    lista.agregarAlFinal({ fecha: '01/01', motivo: 'Atención ' + i, veterinario: 'Dra. Ríos', costo: 1000 });
  }
  return lista;
}

for (const n of [1000, 5000, 10000, 20000, 100000]) {
  const lista = listaDe(n);
  try {
    console.log(`${n} atenciones: tamanioRecursivo() = ${lista.tamanioRecursivo()}`);
  } catch (error) {
    console.log(`${n} atenciones: ${error.name}: ${error.message}`);
  }
  console.log(`${n} atenciones: obtenerTamanio() (iterativo) = ${lista.obtenerTamanio()}`);
}