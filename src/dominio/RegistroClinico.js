const ListaEnlazada = require('../estructuras/ListaEnlazada');

class RegistroClinico {
  constructor() {
    this.historiales = new Map();   // clave: nombre de la mascota, valor: ListaEnlazada
  }

  registrarAtencion(mascota, atencion) {
    // Si la mascota no tiene historial, se crea uno vacío
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new ListaEnlazada());
    }
    // Se agrega la atención al final de su historial
    this.historiales.get(mascota).agregarAlFinal(atencion);
  }
}

module.exports = RegistroClinico;