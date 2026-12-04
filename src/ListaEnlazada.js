const Nodo = require('./Nodo');

class ListaEnlazada {
  constructor() {
    this.cabeza = null;
    this.cola = null;
    this.tamanio = 0;
  }

    agregarAlFinal(dato) {
    const nuevo = new Nodo(dato);

    if (this.cabeza === null) {
      // Lista vacía: el nuevo es el primero y el último
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      // El último actual apunta al nuevo, y el nuevo pasa a ser el último
      this.cola.siguiente = nuevo;
      this.cola = nuevo;
    }

    this.tamanio++;
  }

    agregarAlInicio(dato) {
    const nuevo = new Nodo(dato);

    if (this.cabeza === null) {
      // Lista vacía: el nuevo es el primero y el último
      this.cabeza = nuevo;
      this.cola = nuevo;
    } else {
      // El nuevo apunta a la cabeza vieja, y el nuevo pasa a ser la cabeza
      nuevo.siguiente = this.cabeza;
      this.cabeza = nuevo;
    }

    this.tamanio++;
  }

    recorrer(callback) {
    let actual = this.cabeza;
    while (actual !== null) {
      callback(actual.dato);   // ejecuta la función que te pasen con cada dato
      actual = actual.siguiente;
    }
  }

    aArreglo() {
    const resultado = [];
    this.recorrer((dato) => {
      resultado.push(dato);
    });
    return resultado;
  }

    estaVacia() {
    return this.tamanio === 0;
  }

  obtenerTamanio() {
    return this.tamanio;
  }

}

module.exports = ListaEnlazada;