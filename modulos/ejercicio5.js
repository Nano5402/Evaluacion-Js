// ejercicio5.js
// ---------------------------------------
// Función flecha para buscar un elemento en un arreglo
// Recorre manualmente con un ciclo y devuelve true/false

const buscarElemento = (lista, elemento) => {
  let encontrado = false;

  for (let i = 0; i < lista.length; i++) {
    if (lista[i] === elemento) {
      encontrado = true;
      break; // salimos del ciclo al encontrarlo
    }
  }

  return encontrado;
};

export { buscarElemento };
