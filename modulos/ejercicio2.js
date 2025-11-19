// ejercicio2.js
// ---------------------------------------
// Función expresada para validar acceso
// Requiere edad y contraseña como entrada

const validarAcceso = function(edad, contrasena) {
  const edadValida = edad >= 18;                  // Verificamos si es mayor de edad
  const contrasenaValida = contrasena === "nano5402"; // Comparación estricta de contraseña

  // Evaluamos ambas condiciones con operador lógico AND
  if (edadValida && contrasenaValida) {
    return "Acceso concedido";
  } else {
    return "Acceso denegado";
  }
};

export { validarAcceso };