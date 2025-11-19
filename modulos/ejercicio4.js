// ejercicio4.js
// ---------------------------------------
// Función declarada: calcula el impuesto de un producto
function calcularImpuestoUnitario(valor, porcentaje) {
  // porcentaje se ingresa como número (ej: 15 para 15%)
  return valor * (porcentaje / 100);
}

// Función expresada: procesa varios productos y acumula el total
const procesarImpuestos = function() {
  const cantidad = parseInt(prompt("¿Cuántos productos desea ingresar?"));
  let totalImpuestos = 0;

  for (let i = 0; i < cantidad; i++) {
    const valor = parseFloat(prompt(`Ingrese el valor del producto ${i + 1}:`));
    const porcentaje = parseFloat(prompt(`Ingrese el porcentaje de impuesto del producto ${i + 1}:`));

    // Usamos la función declarada
    const impuesto = calcularImpuestoUnitario(valor, porcentaje);
    totalImpuestos += impuesto;
  }

  return totalImpuestos;
};

export { calcularImpuestoUnitario, procesarImpuestos };
