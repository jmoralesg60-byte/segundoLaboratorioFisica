// 1. Configuración del Canvas
const canvas = document.getElementById('lienzoAnimacion3');
const ctx = canvas.getContext('2d');

// 2. Variables de estado de la física y visuales
let animationId;
let posX = 30; 
let velX = 0;
let accX = 0;
const radio = 20; 
const sueloY = canvas.height - 20;

// Configuración de Colores
const colorAccion = '#3498db';  // Celeste
const colorReaccion = '#e74c3c'; // Rojo
let colorActual = colorAccion;

function calcular() {
    // Obtener valores de los inputs
    const m = parseFloat(document.getElementById('masa').value);
    const f = parseFloat(document.getElementById('fuerza').value);
    
    // IDs de los resultados en el HTML
    const display1 = document.getElementById('resultado');
    const display2 = document.getElementById('resultado2');

    if (isNaN(m) || isNaN(f) || m <= 0) {
        alert("Por favor, ingresa datos válidos.");
        return;
    }

    // Cálculo de la 3ra Ley
    accX = f / m; // Aceleración de Acción
    
    // Mostrar resultados (Acción positiva, Reacción negativa)
    display1.innerText = accX.toFixed(2);
    display2.innerText = (accX * -1).toFixed(2);

    // Reiniciar estado de la animación
    cancelAnimationFrame(animationId);
    posX = radio + 10; 
    velX = 0;
    colorActual = colorAccion; // Volver a celeste al iniciar
    
    iniciarAnimacion();
}

function iniciarAnimacion() {
    // Aplicar física básica
    velX += accX * 0.1;
    posX += velX;

    // --- DETECCIÓN DE IMPACTO (ACCIÓN Y REACCIÓN) ---
    if (posX + radio >= canvas.width) {
        posX = canvas.width - radio; // Limitar posición al borde
        velX *= -0.7;                // Invertir velocidad (Reacción de la pared)
        accX = 0;                    // La fuerza inicial se agota tras el choque
        colorActual = colorReaccion; // CAMBIO DE COLOR A ROJO
    }

    dibujarEscena();

    // Mantener la animación si aún hay movimiento
    if (Math.abs(velX) > 0.05) {
        animationId = requestAnimationFrame(iniciarAnimacion);
    } else {
        cancelAnimationFrame(animationId);
    }
}

function dibujarEscena() {
    // Limpiar el lienzo
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dibujar el Suelo
    ctx.beginPath();
    ctx.moveTo(0, sueloY);
    ctx.lineTo(canvas.width, sueloY);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Dibujar el Balón (Círculo)
    ctx.beginPath();
    ctx.arc(posX, sueloY - radio, radio, 0, Math.PI * 2);
    ctx.fillStyle = colorActual; // Usa el color según el estado (Celeste o Rojo)
    ctx.fill();
    
    // Estilo del borde del balón
    ctx.strokeStyle = '#2c3e50';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.closePath();
}

// Dibujo inicial al cargar la página
dibujarEscena();