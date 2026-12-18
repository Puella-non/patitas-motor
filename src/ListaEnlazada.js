const Nodo = require('./Nodo');


// ---------- Auxiliares recursivas: reciben un nodo (caso base: nodo null) ----------
function contarNodos(nodo) {
  if (nodo === null) {
    return 0;                                   // caso base: lista vacía
  }
  return 1 + contarNodos(nodo.siguiente);       // este nodo + los del resto
}

function sumarCostos(nodo) {
  if (nodo === null) {
    return 0;
  }
  return nodo.dato.costo + sumarCostos(nodo.siguiente);
}

function buscarDesde(nodo, condicion) {
  if (nodo === null) {
    return null;                                // llegué al final sin encontrar
  }
  if (condicion(nodo.dato)) {
    return nodo.dato;                           // retorno temprano
  }
  return buscarDesde(nodo.siguiente, condicion);
}

function imprimirDesdeElFinal(nodo) {
  if (nodo === null) {
    return;
  }
  imprimirDesdeElFinal(nodo.siguiente);         // primero bajo hasta el último...
  const a = nodo.dato;                          // ...y al volver imprimo, del último al primero
  console.log(`${a.fecha} - ${a.motivo} (${a.veterinario}) - $${a.costo.toLocaleString('es-CO')}`);
}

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

    buscar(condicion) {
    let actual = this.cabeza;
    while (actual !== null) {
      if (condicion(actual.dato)) {
        return actual.dato;   // primer dato que cumple
      }
      actual = actual.siguiente;
    }
    return null;              // no se encontró
  }

    insertarDespuesDe(condicion, dato) {
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;   // 1. el nuevo apunta a lo que venía después
        actual.siguiente = nuevo;             // 2. el encontrado apunta al nuevo

        if (actual === this.cola) {           // si era la cola, el nuevo es la nueva cola
          this.cola = nuevo;
        }

        this.tamanio++;
        return true;                          // se insertó
      }
      actual = actual.siguiente;
    }

    return false;                             // no se encontró, no se insertó nada
  }

    eliminar(condicion) {
    let anterior = null;
    let actual = this.cabeza;

    while (actual !== null) {
      if (condicion(actual.dato)) {

        if (anterior === null) {
          // Es la cabeza
          this.cabeza = actual.siguiente;
          if (this.cabeza === null) {
            this.cola = null;                 // era el único nodo
          }
        } else {
          // Es intermedio o cola
          anterior.siguiente = actual.siguiente;
          if (actual === this.cola) {
            this.cola = anterior;             // era la cola: anterior pasa a ser la cola
          }
        }

        this.tamanio--;
        return actual.dato;                   // devuelve el dato eliminado
      }

      anterior = actual;
      actual = actual.siguiente;
    }

    return null;                              // no existe: la lista no cambia
  }

    tamanioRecursivo() {
    return contarNodos(this.cabeza);
  }

  costoTotalRecursivo() {
    return sumarCostos(this.cabeza);
  }

  buscarRecursivo(condicion) {
    return buscarDesde(this.cabeza, condicion);
  }

  imprimirAlReves() {
    imprimirDesdeElFinal(this.cabeza);
  }

}

module.exports = ListaEnlazada;