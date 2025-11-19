// ejercicio3.js
// ---------------------------------------
// Función flecha que genera la tabla de multiplicar
// Recibe un número base y devuelve un arreglo con los resultados del 1 al 10

const generarTabla = (numero) => {
  const resultados = [];

  for (let i = 1; i <= 10; i++) {
    resultados.push(i * numero);
  }

  return resultados;
};

export { generarTabla };
