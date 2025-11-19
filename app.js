import { calcularPromedio,
validarAcceso,
generarTabla,
procesarImpuestos,
buscarElemento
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

function ejercicio3() {
  const numero = parseInt(prompt("Ingrese el número base para la tabla:"));
  const tabla = generarTabla(numero);

  // Recorremos el arreglo y mostramos cada resultado
  for (let i = 0; i < tabla.length; i++) {
    console.log(`${numero} x ${i+1} = ${tabla[i]}`);
    // alert(`${numero} x ${i+1} = ${tabla[i]}`);
  }
}
window.ejercicio3 = ejercicio3;

function ejercicio4() {
  const total = procesarImpuestos();
  alert(`El impuesto total acumulado es: ${total}`);
}
window.ejercicio4 = ejercicio4;

function ejercicio5() {
  const cantidad = parseInt(prompt("¿Cuántos elementos desea ingresar?"));
  const lista = [];

  for (let i = 0; i < cantidad; i++) {
    const valor = prompt(`Ingrese el elemento ${i + 1}:`);
    lista.push(valor);
  }

  const elementoBuscado = prompt("Ingrese el elemento que desea buscar:");
  const existe = buscarElemento(lista, elementoBuscado);

  if (existe) {
    alert(`El elemento "${elementoBuscado}" SÍ fue encontrado en la lista.`);
  } else {
    alert(`El elemento "${elementoBuscado}" NO está en la lista.`);
  }
}
window.ejercicio5 = ejercicio5;