const n1 = document.getElementById("n1");
const n2 = document.getElementById("n2");
const resultado = document.getElementById("resultado");

function leerNumeros() {
  if (n1.value === "" || n2.value === "") {
    return null;
  }

  const a = Number(n1.value);
  const b = Number(n2.value);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return null;
  }

  return { a, b };
}

function mostrarResultado(valor) {
  resultado.textContent = `Resultado: ${valor}`;
}

function ejecutarOperacion(operacion) {
  const numeros = leerNumeros();

  if (!numeros) {
    mostrarResultado("Ingresa dos numeros");
    return;
  }

  mostrarResultado(operacion(numeros.a, numeros.b));
}

document.getElementById("sumar").addEventListener("click", () => {
  ejecutarOperacion(sumar);
});

document.getElementById("restar").addEventListener("click", () => {
  ejecutarOperacion(restar);
});

document.getElementById("multiplicar").addEventListener("click", () => {
  ejecutarOperacion(multiplicar);
});

document.getElementById("dividir").addEventListener("click", () => {
  ejecutarOperacion(dividir);
});
