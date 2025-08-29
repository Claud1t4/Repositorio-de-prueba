//parte 1
class Paciente {
  constructor(id, nombre, edad, diagnostico) {
    this.id = id;
    this.nombre = nombre;
    this.edad = edad;
    this.diagnostico = diagnostico;
  }
}

 let salaUrgencias = [];
 let paciente1 = new Paciente("Juan", 30, "fractura");
 salaUrgencias.push(paciente1);

 console.log(salaUrgencias[0]);
 console.log("Nombre del paciente: " + salaUrgencias[0].nombre); 

 //parte 2
function agregarPaciente(nombre, edad, diagnostico) {
  const nuevoPaciente = new Paciente(nombre, parseInt(edad), diagnostico);
  salaUrgencias.push(nuevoPaciente);
}

for (let i = 0; i < 3; i++) {
  let nombre = prompt(`Paciente ${i + 1} - Ingrese el nombre:`);
  let edad = prompt(`Paciente ${i + 1} - Ingrese la edad:`);
  let diagnostico = prompt(`Paciente ${i + 1} - Ingrese el diagnóstico:`);
  agregarPaciente(nombre, edad, diagnostico);
}

console.log("Pacientes registrados:");
salaUrgencias.forEach((paciente, i) => {
  console.log(`Atención N°${i + 1}: ${paciente.nombre}, Diagnóstico: ${paciente.diagnostico}, ID: ${paciente.id}`);
});

function buscarPacientePorId(id) {
  return salaUrgencias.find(p => p.id === id);
}


//parte 3
function cambiarDiagnosticoPorId(id, nuevoDiagnostico) {
  let paciente = buscarPacientePorId(id);
  if (paciente) {
    paciente.diagnostico = nuevoDiagnostico;
    console.log(`Diagnóstico actualizado para ${paciente.nombre}`);
  } else {
    console.log("Paciente no encontrado");
  }
}

function eliminarPacientePorId(id) {
  let index = salaUrgencias.findIndex(p => p.id === id);
  if (index !== -1) {
    salaUrgencias.splice(index, 1);
    console.log(`Paciente con ID ${id} eliminado`);
  } else {
    console.log("Paciente no encontrado");
  }
}

function mostrarMayoresDe60() {
  const mayores = salaUrgencias.filter(p => p.edad > 60);
  console.log("Pacientes mayores de 60 años:");
  mayores.forEach(p => console.log(`${p.nombre} - ${p.edad} años`));
}

function contarPorDiagnostico(diagnosticoBuscado) {
  const cantidad = salaUrgencias.filter(p => p.diagnostico === diagnosticoBuscado).length;
  console.log(`Cantidad de pacientes con diagnóstico '${diagnosticoBuscado}': ${cantidad}`);
}

//parte 4
function obtenerNombresPacientes() {
  return salaUrgencias.map(p => p.nombre);
}

function ordenarPorEdad() {
  salaUrgencias.sort((a, b) => a.edad - b.edad);
  console.log("Pacientes ordenados por edad:");
  salaUrgencias.forEach(p => console.log(`${p.nombre} - ${p.edad} años`));
}

function pacienteMasJoven() {
  if (salaUrgencias.length === 0) return null;
  let joven = salaUrgencias.reduce((min, actual) => actual.edad < min.edad ? actual : min);
  console.log("Paciente más joven:", joven.nombre, "-", joven.edad, "años");
}
