// Seleccionamos los elementos del HTML
const boton = document.getElementById('miBoton');
const cuerpo = document.body;

// Agregamos el evento de clic
boton.addEventListener('click', () => {
    // Genera un color aleatorio
    const colores = ['#ffadad', '#ffd6a5', '#fdffb6', '#caffbf', '#9bf6ff'];
    const colorAzar = colores[Math.floor(Math.random() * colores.length)];
    
    cuerpo.style.backgroundColor = colorAzar;
    document.getElementById('mensaje').innerText = "¡Color cambiado con éxito!";
});