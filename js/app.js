// 1. Creamos el array de mensajes
const mensajes = [
    "Tendrás un día lleno de sorpresas positivas.",
    "La paciencia es la clave del éxito.",
    "Un viejo amigo te contactará pronto.",
    "Es el momento ideal para empezar ese proyecto.",
    "Hoy es un buen día para sonreír."
];

// Referencias a los elementos 

const boton = document.getElementById('boton-mensaje');
const textoPantalla = document.getElementById('mensaje'); 
const imagenGalleta = document.getElementById('galleta'); 

function mostrarMensaje() {
  console.log("Número de mensajes", mensajes.length);
  mensajes.push("El éxito no está en vencer siempre sino en no desanimarse nunca.<br><em>Napoleón Bonaparte</em>.") 
}

function recargar() {
  location.reload();
}


boton.addEventListener('click', () => {
    // 2. Leemos cuántos mensajes hay
    const num_mensajes = mensajes.length;

    // 3. Generamos un número random entre 0 y el total 
    // Math.random() * num_mensajes da un decimal, Math.floor lo redondea hacia abajo
    const indiceRandom = Math.floor(Math.random() * num_mensajes);

    // 4. Mostramos el mensaje en la posición generada
    textoPantalla.textContent = mensajes[indiceRandom];

    // 5. Cambiamos la imagen de la galleta
    imagenGalleta.src = "galletas2.png"; // Asegúrate de que la ruta sea correcta
});

