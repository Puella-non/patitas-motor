const catalogo = {
  nombre: "Patitas", servicios: [], subcategorias: [
    { nombre: "Consultas", servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 }],
      subcategorias: [
        { nombre: "Especializada", servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 }], subcategorias: [] }] },
    { nombre: "Cirugías", servicios: [], subcategorias: [
        { nombre: "Esterilización", servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 }], subcategorias: [] },
        { nombre: "Limpieza dental", servicios: [
            { nombre: "Con anestesia", precio: 150000 }], subcategorias: [] }] },
    { nombre: "Vacunas", servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 }], subcategorias: [] }
  ]
};

function formatoPesos(valor) {
  return '$' + valor.toLocaleString('es-CO');
}

// Cuenta los servicios de la categoría y de todas sus subcategorías
function contarServicios(categoria) {
  let total = categoria.servicios.length;      // servicios de esta categoría

  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);             // + los de cada subcategoría
  }

  return total;                                // sin subcategorías: solo los propios
}

// Imprime el catálogo con sangría según el nivel (2 espacios por nivel)
function listarCatalogo(categoria, nivel = 0) {
  console.log(" ".repeat(nivel * 2) + categoria.nombre);

  for (const servicio of categoria.servicios) {
    console.log(" ".repeat((nivel + 1) * 2) + `- ${servicio.nombre}: ${formatoPesos(servicio.precio)}`);
  }

  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);            // la subcategoría va un nivel más adentro
  }
}

// Cuántos niveles tiene la categoría (ella misma cuenta como 1)
function profundidad(categoria) {
  let maxSub = 0;

  for (const sub of categoria.subcategorias) {
    const p = profundidad(sub);
    if (p > maxSub) {
      maxSub = p;                              // me quedo con la subcategoría más profunda
    }
  }

  return 1 + maxSub;                           // sin subcategorías: 1 + 0 = 1
}

// Busca un servicio por nombre; se detiene en cuanto lo encuentra
function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio;                         // encontrado: retorno temprano
    }
  }

  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado;                       // no sigo con las demás subcategorías
    }
  }

  return null;                                 // no está en esta rama
}

// Ruta completa hasta el servicio, o null si no existe
function rutaDeServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return [categoria.nombre, servicio.nombre];   // caso base: está aquí
    }
  }

  for (const sub of categoria.subcategorias) {
    const ruta = rutaDeServicio(sub, nombre);
    if (ruta !== null) {
      return [categoria.nombre, ...ruta];      // anteponer esta categoría a la ruta
    }
  }

  return null;
}

// Auxiliar recursiva: suma de precios SIN descuento
function sumarPrecios(categoria) {
  let total = 0;

  for (const servicio of categoria.servicios) {
    total += servicio.precio;
  }

  for (const sub of categoria.subcategorias) {
    total += sumarPrecios(sub);
  }

  return total;
}

// Principal: suma todo y aplica el 10 % de descuento una sola vez, al final
function precioPaquete(categoria) {
  return sumarPrecios(categoria) * 0.9;
}

// Todos los servicios con precio entre min y max (inclusive), en cualquier nivel
function serviciosEnRango(categoria, min, max) {
  const encontrados = [];

  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      encontrados.push(servicio);
    }
  }

  for (const sub of categoria.subcategorias) {
    encontrados.push(...serviciosEnRango(sub, min, max));   // + los de cada subcategoría
  }

  return encontrados;
}

module.exports = {
  catalogo, contarServicios, listarCatalogo, profundidad,
  buscarServicio, rutaDeServicio, precioPaquete, serviciosEnRango
};

// ---------- Ejecución ----------
if (require.main === module) {
  console.log('===== CATÁLOGO ORIGINAL =====');
  listarCatalogo(catalogo);
  console.log(`\nServicios: ${contarServicios(catalogo)}`);
  console.log(`Profundidad: ${profundidad(catalogo)}`);

  // Nueva subcategoría dentro de "Especializada" (las funciones no cambian)
  const especializada = catalogo.subcategorias[0].subcategorias[0];
  especializada.subcategorias.push({
    nombre: "Oftalmología",
    servicios: [{ nombre: "Examen de fondo de ojo", precio: 95000 }],
    subcategorias: []
  });

  console.log('\n===== CATÁLOGO CON OFTALMOLOGÍA =====');
  listarCatalogo(catalogo);
  console.log(`\nServicios: ${contarServicios(catalogo)}`);
  console.log(`Profundidad: ${profundidad(catalogo)}`);

  console.log(`\nServicios en Cirugías: ${contarServicios(catalogo.subcategorias[1])}`);
}