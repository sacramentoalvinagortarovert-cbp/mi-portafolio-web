// Esperar a que el HTML esté completamente cargado
document.addEventListener("DOMContentLoaded", function() {
    
    // Seleccionar los elementos del DOM necesarios
    const boton = document.getElementById("boton-saludo");
    const mensaje = document.getElementById("mensaje-saludo");

    // Añadir un receptor de eventos (Event Listener) al botón
    boton.addEventListener("click", function() {
        // Modificar el texto y cambiar la clase CSS dinámicamente
        mensaje.textContent = "¡Gracias por visitar mi portafolio! Que tengas un excelente día.";
        mensaje.className = "mostrar"; 
    });
    
});