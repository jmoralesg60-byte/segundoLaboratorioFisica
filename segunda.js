// --- Configuración del Canvas (Lienzo) ---
const canvas = document.getElementById('lienzoAnimacion');
const ctx = canvas.getContext('2d');

// Propiedades de la animación y del objeto (la masa cuadrada)
let animationId; // Para poder detener la animación
let posX = 0;     // Posición X inicial del cuadrado
let velX = 0;     // Velocidad inicial
let accX = 0;     // Aceleración inicial
const mTamaño = 40; // Tamaño del cuadrado (40x40 píxeles)
const sueloY = canvas.height - 20; // Posición Y del suelo

// Función principal que se ejecuta al presionar el botón "Calcular"
function calcular() {
    // 1. Obtener y validar datos (tu código original mejorado)
    const m = parseFloat(document.getElementById('masa').value);
    const f = parseFloat(document.getElementById('fuerza').value);
    const display = document.getElementById('resultado');

    if (isNaN(m) || isNaN(f) || m <= 0) {
        alert("Por favor, ingresa una masa mayor a 0 y una fuerza válida.");
        return; // Detenemos la función si los datos están mal
    }

    // 2. Calcular la física
    accX = f / m; // 2da Ley de Newton: a = F/m
    display.innerText = accX.toFixed(2); // Mostrar resultado

    // 3. Preparar la animación
    resetearAnimacion(); // Reiniciar variables si ya había una animación corriendo
    iniciarAnimacion();   // Empezar a dibujar
}

// --- Funciones del Motor de Animación ---

function resetearAnimacion() {
    cancelAnimationFrame(animationId); // Detiene la animación actual
    posX = 10;   // Empezar un poco separado del borde izquierdo
    velX = 0;    // Reiniciar velocidad
}

function iniciarAnimacion() {
    // Física simple: Actualizar velocidad y posición
    // Usamos un factor pequeño (0.1) para simular el paso del tiempo (dt) y que no vaya muy rápido
    velX += accX * 0.1;
    posX += velX;

    // Dibujar todo en el lienzo
    dibujarEscena();

    // Detener la animación si el cuadrado sale del lienzo por la derecha
    if (posX < canvas.width) {
        // 'requestAnimationFrame' le dice al navegador: "ejecuta esta función antes del próximo refresco de pantalla"
        animationId = requestAnimationFrame(iniciarAnimacion);
    } else {
        // Si sale, lo detenemos al borde para que no desaparezca
        posX = canvas.width - mTamaño;
        dibujarEscena();
    }
}

function dibujarEscena() {
    // A. Limpiar el lienzo (borrar el frame anterior)
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // B. Dibujar el Suelo
    ctx.beginPath();
    ctx.moveTo(0, sueloY);
    ctx.lineTo(canvas.width, sueloY);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.stroke();

    // C. Dibujar la Masa Cuadrada
    ctx.fillStyle = '#3498db'; // Color azul
    ctx.fillRect(posX, sueloY - mTamaño, mTamaño, mTamaño); // (x, y, ancho, alto)
    ctx.strokeStyle = '#2980b9'; // Borde azul oscuro
    ctx.strokeRect(posX, sueloY - mTamaño, mTamaño, mTamaño);

    // D. Dibujar la Flecha de Fuerza (Vector)
    // Solo dibujamos la flecha si hay fuerza y el objeto se mueve
    if (accX > 0 && posX < canvas.width - mTamaño) {
        dibujarFlecha(posX, sueloY - mTamaño / 2, posX - 40, sueloY - mTamaño / 2, 'red');
    }
}

// Función auxiliar para dibujar flechas (vectores)
function dibujarFlecha(fromx, fromy, tox, toy, color) {
    const headlen = 10; // longitud de la cabeza de la flecha
    ctx.beginPath();
    ctx.moveTo(fromx, fromy);
    ctx.lineTo(tox, toy);
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Dibujar la punta de la flecha
    ctx.beginPath();
    ctx.moveTo(fromx, fromy);
    // ctx.lineTo(fromx-headlen*Math.cos(angle-Math.PI/6),fromy-headlen*Math.sin(angle-Math.PI/6));
    // Simplificado para flecha horizontal hacia la derecha:
    ctx.lineTo(fromx - headlen, fromy - headlen/2);
    ctx.lineTo(fromx - headlen, fromy + headlen/2);
    ctx.lineTo(fromx, fromy);
    ctx.fillStyle = color;
    ctx.fill();
}

// Dibujar la escena inicial (vacía) al cargar la página
dibujarEscena();