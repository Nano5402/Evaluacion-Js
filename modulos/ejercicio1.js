// ejercicio1.js
// ---------------------------------------
// Función declarada para calcular el promedio
// Recibe un arreglo de notas y devuelve promedio + rendimiento

function calcularPromedio(notas) {
    let suma = 0;

    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }

    let promedio = suma / notas.length;
    let rendimiento;

    if (promedio >= 4.0) {
        rendimiento = "Su promedio es: Alto";
    } else if (promedio >= 3.0) {
        rendimiento = "Su promedio es: Básico";
    } else {
        rendimiento = "Su promedio es: Bajo";
    }

    return {
        promedio,
        rendimiento
    };
}

// Exportamos la función
export { calcularPromedio };