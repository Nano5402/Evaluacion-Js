import { calcularPromedio,
validarAcceso,

 } from "./modulos/index.js";


function ejercicio1() {
  const cantidad = parseInt(prompt("¿Cuántas notas desea ingresar?"));
  const notas = [];

  for (let i = 0; i < cantidad; i++) {
    const nota = parseFloat(prompt("Ingrese la nota " + (i + 1) + ":"));
    notas.push(nota);
  }

  const resultado = calcularPromedio(notas);
  alert(`Su promedio final es: ${resultado.promedio.toFixed(2)}\nRendimiento: ${resultado.rendimiento}`);
  console.log(`Su promedio final es: ${resultado.promedio.toFixed(2)}\nRendimiento: ${resultado.rendimiento}`);
}

// Esta línea es obligatoria para que el HTML lo reconozca
window.ejercicio1 = ejercicio1;

function ejercicio2() {
  const edad = parseInt(prompt("Ingrese su edad:"));
  const contrasena = prompt("Ingrese su contraseña:");

  const mensaje = validarAcceso(edad, contrasena);
  alert(mensaje);
}
window.ejercicio2 = ejercicio2;