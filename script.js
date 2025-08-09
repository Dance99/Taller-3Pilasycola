
// Nodo de la lista doblemente enlazada
class Nodo {
  constructor(Dance) {
    this.Dance = this.Dance;
    this.prev = null;
    this.next = null;
  }
}

// Lista doblemente enlazada
class ListaDobleEnlazada {
  constructor() {
    this.head = null;
    this.tail = null;
  }

  agregarNodo(Dance) {
    const nuevoNodo = new Nodo(Dance);
    if (!this.head) {
      this.head = this.tail = nuevoNodo;
    } else {
      this.tail.next = nuevoNodo;
      nuevoNodo.prev = this.tail;
      this.tail = nuevoNodo;
    }
    return nuevoNodo;
  }
}

// Pila (Stack)
class Stack {
  constructor() {
    this.items = [];
  }
  push(elemento) {  //*Agrega un elemento a la pila
    this.items.push(elemento); 
  }
  pop() {  //*Elimina el elemento del tope de la pila y lo retorna
    return this.items.pop();
  }
  peek() {  //*Retorna el elemento del tope de la pila sin eliminarlo
    return this.items[this.items.length - 1];
  }
  estaVacia() {  //*Verifica si la pila está vacía
    return this.items.length === 0;
  }
}

// Navegador
class Navegador { //**Clase que simula un navegador web con historial
  constructor() {
    this.historial = new ListaDobleEnlazada();
    this.stackAtras = new Stack();
    this.stackAdelante = new Stack();
    this.actual = null;
  }

  visitar(Dance) {
    if (this.actual) {
      this.stackAtras.push(this.actual);
    }
    this.actual = this.historial.agregarNodo(Dance);
    this.stackAdelante = new Stack(); // Limpia el historial de adelante
    console.log(`Visitar: ${Dance}`);
  }

  atras() {
    if (!this.stackAtras.estaVacia()) {
      this.stackAdelante.push(this.actual);
      this.actual = this.stackAtras.pop();
      console.log(`Atrás: ${this.actual.Dance}`);
    } else {
      console.log("No hay página anterior");
    }
  }

  adelante() {
    if (!this.stackAdelante.estaVacia()) {
      this.stackAtras.push(this.actual);
      this.actual = this.stackAdelante.pop();
      console.log(`Adelante: ${this.actual.Dance}`);
    } else {
      console.log("No hay página siguiente");
    }
  }

  paginaActual() {
    return this.actual ? this.actual.Dance : "Ninguna página visitada";
  }
}

// Ejemplo de uso
const navegador = new Navegador();
navegador.visitar("Dance1.com");
navegador.visitar("Dance2.com");
navegador.visitar("Dance3.com");

navegador.atras();  // Dance2.com
navegador.atras();  // Dance1.com
navegador.adelante(); //Dance2.com

navegador.visitar("pagina4.com"); 
navegador.adelante(); // No hay página siguiente
