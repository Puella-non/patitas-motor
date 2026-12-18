const Nodo = require('./Nodo');

class Pila {
  constructor() {
    this.tope = null;    // último elemento apilado (el próximo en salir)
    this.cantidad = 0;
  }

  apilar(dato) {
    const nuevo = new Nodo(dato);
    nuevo.siguiente = this.tope;   // 1. el nuevo apunta al tope viejo
    this.tope = nuevo;             // 2. el nuevo pasa a ser el tope
    this.cantidad++;
  }

  desapilar() {
    if (this.tope === null) {
      return null;                 // pila vacía: no hay nada que sacar
    }
    const nodoSaliente = this.tope;
    this.tope = nodoSaliente.siguiente;
    this.cantidad--;
    return nodoSaliente.dato;
  }

  verTope() {
    if (this.tope === null) {
      return null;
    }
    return this.tope.dato;         // mira sin sacar
  }

  estaVacia() {
    return this.cantidad === 0;
  }

  tamanio() {
    return this.cantidad;
  }

  // Ayuda solo para pruebas y trazas (NO es una de las cinco operaciones O(1)).
  // Devuelve los datos de base a tope.
  aArreglo() {
    const resultado = [];
    let actual = this.tope;
    while (actual !== null) {
      resultado.unshift(actual.dato);
      actual = actual.siguiente;
    }
    return resultado;
  }
}

module.exports = Pila;