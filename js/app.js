
function registrarPaciente(nombre, fiebre) {
  const paciente = { nombre: nombre, fiebre: fiebre };
  return paciente;
}

function evaluarPaciente(paciente) {
  if (paciente.fiebre) {
    return paciente.nombre + " requiere control de temperatura y observación.";
  } else {
    return paciente.nombre + " se encuentra estable. Control rutinario.";
  }
}


function simular(nombre, fiebre) {
  const paciente = registrarPaciente(nombre, fiebre);
  const resultado = evaluarPaciente(paciente);
  console.log("Paciente:", paciente);
  console.log("Evaluación:", resultado);
  return resultado;
}


const ejemplo = simular("Florencia Ramirez", true);
console.log("Ejemplo automático:", ejemplo);


