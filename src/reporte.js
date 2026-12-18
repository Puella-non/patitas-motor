const RegistroClinico = require('./dominio/RegistroClinico');

const registro = new RegistroClinico();

// ---------- Carga de datos de la tabla ----------
registro.registrarAtencion('Lola', { fecha: '02/02', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 });
registro.registrarAtencion('Lola', { fecha: '15/03', motivo: 'Control de peso', veterinario: 'Dr. Gómez', costo: 40000 });
registro.registrarAtencion('Lola', { fecha: '20/05', motivo: 'Limpieza dental', veterinario: 'Dra. Ríos', costo: 150000 });

registro.registrarAtencion('Toby', { fecha: '10/01', motivo: 'Consulta por cojera', veterinario: 'Dr. Gómez', costo: 60000 });
registro.registrarAtencion('Toby', { fecha: '12/01', motivo: 'Radiografía de pata', veterinario: 'Dr. Gómez', costo: 120000 });
registro.registrarAtencion('Toby', { fecha: '05/04', motivo: 'Vacunación anual', veterinario: 'Dra. Ríos', costo: 85000 });

registro.registrarAtencion('Mía', { fecha: '18/02', motivo: 'Esterilización', veterinario: 'Dra. Ríos', costo: 280000 });
registro.registrarAtencion('Mía', { fecha: '25/02', motivo: 'Control posquirúrgico', veterinario: 'Dra. Ríos', costo: 0 });

// ---------- Reporte ----------
function formatoPesos(valor) {
  return '$' + valor.toLocaleString('es-CO');
}

console.log('===== REPORTE DE HISTORIALES · PATITAS =====');

registro.historiales.forEach((historial, mascota) => {
  console.log(`\n${mascota}`);

  // Recorrido: imprime cada atención y suma el costo
  let total = 0;
  historial.recorrer((a) => {
    console.log(`  ${a.fecha} - ${a.motivo} (${a.veterinario}) - ${formatoPesos(a.costo)}`);
    total += a.costo;
  });

  console.log(`  Atenciones: ${historial.obtenerTamanio()}`);
  console.log(`  Costo total: ${formatoPesos(total)}`);

  // Última vacunación, usando buscar (no índices)
  const vacuna = historial.buscar((a) => a.motivo.includes('Vacunación'));
  if (vacuna !== null) {
    console.log(`  Última vacunación: ${vacuna.fecha}`);
  } else {
    console.log('  Última vacunación: sin registro');
  }
});