let nombre = prompt("Ingresa tu nombre:");
let apellido = prompt("Ingresa tu apellido:");

let inicialNombre = nombre.charAt(0).toLowerCase();
let parteApellido = apellido.slice(0, 3).toLowerCase();

let numeroAleatorio = Math.floor(Math.random() * 90) + 10;

let nombreUsuario = inicialNombre + parteApellido + numeroAleatorio;

console.log("Tu nuevo nombre de usuario es:", nombreUsuario);
