const Pila = require('../estructuras/Pila');
const RegistroClinico = require('./RegistroClinico');

class Editor {
  constructor() {
    this.registro = new RegistroClinico();
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);

    this.pilaDeshacer.apilar({
      descripcion: `agregar ${atencion.motivo}`,
      // Revertir: quitar esa atención del historial
      revertir: () => {
        this.registro.historiales.get(mascota).eliminar((d) => d === atencion);
      },
      // Reaplicar: volver a agregarla al final
      reaplicar: () => {
        this.registro.registrarAtencion(mascota, atencion);
      },
    });

    this.pilaRehacer = new Pila();   // regla: acción nueva vacía rehacer
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.historiales.get(mascota);
    if (historial === undefined) {
      return null;                   // esa mascota no tiene historial
    }

    // Antes de eliminar, guardamos qué atención es y cuál la precedía
    const lista = historial.aArreglo();
    const posicion = lista.findIndex(condicion);
    if (posicion === -1) {
      return null;                   // no existe: no pasó nada, no se guarda acción
    }
    const atencion = lista[posicion];
    const previa = posicion === 0 ? null : lista[posicion - 1];

    historial.eliminar((d) => d === atencion);

    this.pilaDeshacer.apilar({
      descripcion: `eliminar ${atencion.motivo}`,
      // Revertir: devolver la atención a su posición original
      revertir: () => {
        if (previa === null) {
          historial.agregarAlInicio(atencion);
        } else {
          historial.insertarDespuesDe((d) => d === previa, atencion);
        }
      },
      // Reaplicar: volver a eliminarla
      reaplicar: () => {
        historial.eliminar((d) => d === atencion);
      },
    });

    this.pilaRehacer = new Pila();   // regla: acción nueva vacía rehacer
    return atencion;
  }

  deshacer() {
    const accion = this.pilaDeshacer.desapilar();
    if (accion === null) {
      return false;                  // nada que deshacer
    }
    accion.revertir();
    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    const accion = this.pilaRehacer.desapilar();
    if (accion === null) {
      return false;                  // nada que rehacer
    }
    accion.reaplicar();
    this.pilaDeshacer.apilar(accion);
    return true;
  }
}

module.exports = Editor;