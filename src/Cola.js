const Nodo = require('./Nodo');

class Cola {
  constructor() {
    this.frente = null;   // primero en la fila (el próximo en salir)
    this.final = null;    // último en llegar
    this.cantidad = 0;
  }

  encolar(dato) {
    const nuevo = new Nodo(dato);

    if (this.frente === null) {
      // Cola vacía: el nuevo es el frente y el final
      this.frente = nuevo;
      this.final = nuevo;
    } else {
      this.final.siguiente = nuevo;
      this.final = nuevo;
    }

    this.cantidad++;
  }

  desencolar() {
    if (this.frente === null) {
      return null;               // cola vacía: no hay nada que sacar
    }

    const nodoSaliente = this.frente;
    this.frente = this.frente.siguiente;

    if (this.frente === null) {
      this.final = null;         // quedó vacía: final también en null
    }

    this.cantidad--;
    return nodoSaliente.dato;
  }

  verFrente() {
    if (this.frente === null) {
      return null;
    }
    return this.frente.dato;     // mira sin sacar
  }

  estaVacia() {
    return this.cantidad === 0;
  }

  tamanio() {
    return this.cantidad;
  }
}

module.exports = Cola;