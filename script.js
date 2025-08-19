// Variables
let counter = 0;

// DOM
document.addEventListener('DOMContentLoaded', () => {
    const arBox = document.getElementById('arBox');          // Modelo 3D
    const marker = document.getElementById('marker');        // Marcador AR
    const counterDisplay = document.getElementById('counter'); // Contador en UI
    const sizeBtn = document.getElementById('changeSize');   // Botón cambiar tamaño

    // Evento cuando se detecta el marcador
    marker.addEventListener('markerFound', () => {
        counter++;
        counterDisplay.textContent = counter;
    });

    // Evento cuando se pierde el marcador
    marker.addEventListener('markerLost', () => {
        console.log('Marcador se perdió');
    });

    // Cambiar tamaño del modelo 3D al hacer clic en el botón
    sizeBtn.addEventListener('click', () => {
        if(arBox) { // Verifica que el modelo exista
            const randomScale = 0.1 + Math.random() * 0.4; // Escala entre 0.1 y 0.5
            arBox.setAttribute('scale', `${randomScale} ${randomScale} ${randomScale}`);
        }
    });
});
