// Juego de adivinanza.
// El usuario tiene 3 intentos para adivinar un número secreto entre 1 y 10.
// Se utilizan variables, condicionales, bucles y validaciones.

console.log("🎮 INICIO DEL JUEGO: Adivina el número");

// Pedimos el nombre del usuario
let nombre = prompt("¿Cómo te llamas?");

// Generar número secreto entre 1 y 10
let numeroSecreto = Math.floor(Math.random() * 10) + 1;

// Mostrar en consola (solo para debug)
console.log("Número secreto:", numeroSecreto);

let intentosMaximos = 3;
let intentoActual = 1;

while (intentoActual <= intentosMaximos) {

    let entrada = prompt(
        nombre + ", intento " + intentoActual +
        " de " + intentosMaximos +
        ". Adivina el número entre 1 y 10:"
    );

    // VALIDACIONES
    if (entrada === "" || entrada === null) {
        alert("⚠️ Debes ingresar un número.");
        console.log("Entrada vacía");
        continue;
    }

    let numeroUsuario = Number(entrada);

    if (isNaN(numeroUsuario)) {
        alert("⚠️ Debes ingresar un número válido.");
        console.log("Entrada no numérica");
        continue;
    }

    if (numeroUsuario < 1 || numeroUsuario > 10) {
        alert("⚠️ El número debe estar entre 1 y 10.");
        console.log("Número fuera de rango");
        continue;
    }

    console.log("Intento del usuario:", numeroUsuario);

    // CONDICIONES DEL JUEGO
    if (numeroUsuario === numeroSecreto) {

        alert("🎉 ¡Correcto " + nombre + "! Adivinaste el número.");

        console.log("El usuario ganó en el intento", intentoActual);

        break;

    } else if (numeroUsuario > numeroSecreto) {

        alert("⬇️ Demasiado alto");

    } else {

        alert("⬆️ Demasiado bajo");

    }

    intentoActual++;
}

// Si pierde
if (intentoActual > intentosMaximos) {

    alert("😢 Lo siento " + nombre +
          ", perdiste. El número era " + numeroSecreto);

    console.log("El usuario perdió");
}

console.log("🏁 FIN DEL JUEGO");