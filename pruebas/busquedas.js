const { catalogo, buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango } = require('../src/dominio/catalogo');

function verificar(descripcion, real, esperado) {
  const ok = JSON.stringify(real) === JSON.stringify(esperado);
  console.log(`${ok ? 'OK   ' : 'FALLA'} ${descripcion}`);
  if (!ok) {
    console.log('   esperado:', esperado, ' real:', real);
  }
}

const cirugias = catalogo.subcategorias[1];
const vacia = { nombre: "Vacía", servicios: [], subcategorias: [] };

// ---------- buscarServicio ----------
verificar('buscarServicio: primer nivel (Rabia)', buscarServicio(catalogo, "Rabia"), { nombre: "Rabia", precio: 45000 });
verificar('buscarServicio: más profundo (Gata)', buscarServicio(catalogo, "Gata"), { nombre: "Gata", precio: 280000 });
verificar('buscarServicio: no existe (Peluquería)', buscarServicio(catalogo, "Peluquería"), null);
verificar('buscarServicio: categoría vacía', buscarServicio(vacia, "Gata"), null);

// Retorno temprano: la categoría "Trampa" queda después de Consultas y avisa si se visita
let visitada = false;
const trampa = { nombre: "Trampa", subcategorias: [], get servicios() { visitada = true; return []; } };
const conTrampa = { nombre: "Patitas", servicios: [], subcategorias: [catalogo.subcategorias[0], trampa] };
buscarServicio(conTrampa, "Consulta general");
verificar('buscarServicio: no sigue recorriendo tras encontrar', visitada, false);

// ---------- rutaDeServicio ----------
verificar('rutaDeServicio: primer nivel (Rabia)', rutaDeServicio(catalogo, "Rabia"), ["Patitas", "Vacunas", "Rabia"]);
verificar('rutaDeServicio: más profundo (Gata)', rutaDeServicio(catalogo, "Gata"), ["Patitas", "Cirugías", "Esterilización", "Gata"]);
verificar('rutaDeServicio: no existe (Peluquería)', rutaDeServicio(catalogo, "Peluquería"), null);
verificar('rutaDeServicio: categoría vacía', rutaDeServicio(vacia, "Gata"), null);

// ---------- precioPaquete ----------
verificar('precioPaquete: Cirugías (780.000 - 10 %)', precioPaquete(cirugias), 702000);
verificar('precioPaquete: Vacunas (sin subcategorías)', precioPaquete(catalogo.subcategorias[2]), 117000);
verificar('precioPaquete: categoría vacía', precioPaquete(vacia), 0);

// ---------- serviciosEnRango ----------
const nombres = (lista) => lista.map((s) => s.nombre);
verificar('serviciosEnRango: 80.000 a 150.000 (5 servicios)', nombres(serviciosEnRango(catalogo, 80000, 150000)),
  ["Consulta a domicilio", "Dermatología", "Cardiología", "Con anestesia", "Triple felina"]);
verificar('serviciosEnRango: solo el primer nivel (40.000 a 50.000)', nombres(serviciosEnRango(catalogo, 40000, 50000)), ["Rabia"]);
verificar('serviciosEnRango: solo el más profundo (300.000 a 400.000)', nombres(serviciosEnRango(catalogo, 300000, 400000)), ["Perra"]);
verificar('serviciosEnRango: ninguno (1 a 10)', serviciosEnRango(catalogo, 1, 10), []);
verificar('serviciosEnRango: categoría vacía', serviciosEnRango(vacia, 0, 999999), []);