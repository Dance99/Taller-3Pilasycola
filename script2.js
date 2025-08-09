//* Cola de pacientes (FIFO)
let colaPacientes = [];

//* Función para agregar paciente
function llegaPaciente(nombre) {
    colaPacientes.push(nombre);
    console.log(` ${nombre} ha llegado y está en la cola.`);
    mostrarCola();
}

//* Función para atender paciente
function atenderPaciente() {
    if (colaPacientes.length === 0) {
        console.log(" No hay pacientes para atender.");
    } else {
        let paciente = colaPacientes.shift(); // Saca el primero
        console.log(`Atendiendo a: ${paciente}`);
    }
    mostrarCola();
}

//*Función para mostrar la cola actual
function mostrarCola() {
    if (colaPacientes.length === 0) {
        console.log("Cola actual: (vacía)\n");
    } else {
        console.log(" Cola actual:", colaPacientes.join(" -> "), "\n");
    }
}

//*uso
llegaPaciente("Paciente 1");
llegaPaciente("Paciente 2");
llegaPaciente("Paciente 3");

atenderPaciente(); // Atiende Paciente 1
atenderPaciente(); // Atiende Paciente 2

llegaPaciente("Paciente 4");
atenderPaciente(); // Atiende Paciente 3
atenderPaciente(); // Atiende Paciente 4
atenderPaciente(); // Cola vacía
