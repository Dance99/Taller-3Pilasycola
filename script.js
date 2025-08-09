
// Nodo de la lista doblemente enlazada
class Nodo {
  constructor(pagina) {
    this.pagina = pagina;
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

  agregarNodo(pagina) {
    const nuevoNodo = new Nodo(pagina);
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
  push(elemento) {
    this.items.push(elemento);
  }
  pop() {
    return this.items.pop();
  }
  peek() {
    return this.items[this.items.length - 1];
  }
  estaVacia() {
    return this.items.length === 0;
  }
}

// Navegador
class Navegador {
  constructor() {
    this.historial = new ListaDobleEnlazada();
    this.stackAtras = new Stack();
    this.stackAdelante = new Stack();
    this.actual = null;
  }

  visitar(pagina) {
    if (this.actual) {
      this.stackAtras.push(this.actual);
    }
    this.actual = this.historial.agregarNodo(pagina);
    this.stackAdelante = new Stack(); // Limpia el historial de adelante
    console.log(`Visitar: ${pagina}`);
  }

  atras() {
    if (!this.stackAtras.estaVacia()) {
      this.stackAdelante.push(this.actual);
      this.actual = this.stackAtras.pop();
      console.log(`Atrás: ${this.actual.pagina}`);
    } else {
      console.log("No hay página anterior");
    }
  }

  adelante() {
    if (!this.stackAdelante.estaVacia()) {
      this.stackAtras.push(this.actual);
      this.actual = this.stackAdelante.pop();
      console.log(`Adelante: ${this.actual.pagina}`);
    } else {
      console.log("No hay página siguiente");
    }
  }

  paginaActual() {
    return this.actual ? this.actual.pagina : "Ninguna página visitada";
  }
}

// Ejemplo de uso
const navegador = new Navegador();
navegador.visitar("pagina1.com");
navegador.visitar("pagina2.com");
navegador.visitar("pagina3.com");

navegador.atras();  // pagina2.com
navegador.atras();  // pagina1.com
navegador.adelante(); // pagina2.com

navegador.visitar("pagina4.com"); 
navegador.adelante(); // No hay página siguiente
