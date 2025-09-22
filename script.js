// Fondo estrellado animado
const canvas = document.getElementById('star-canvas');
const ctx = canvas.getContext('2d');

let stars = [];
const STAR_COUNT = 150;
const STAR_COLOR = 'white';
const STAR_MIN_RADIUS = 0.5;
const STAR_MAX_RADIUS = 1.8;
const STAR_SPEED = 0.15;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function createStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: STAR_MIN_RADIUS + Math.random() * (STAR_MAX_RADIUS - STAR_MIN_RADIUS),
            speed: STAR_SPEED + Math.random() * STAR_SPEED,
            alpha: 0.5 + Math.random() * 0.5,
            twinkle: Math.random() * 0.05 + 0.01
        });
    }
}

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let star of stars) {
        ctx.save();
        ctx.globalAlpha = star.alpha;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, 2 * Math.PI);
        ctx.fillStyle = STAR_COLOR;
        ctx.shadowColor = STAR_COLOR;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
    }
}

function animateStars() {
    for (let star of stars) {
        star.y += star.speed;
        star.alpha += (Math.random() - 0.5) * star.twinkle;
        if (star.alpha < 0.3) star.alpha = 0.3;
        if (star.alpha > 1) star.alpha = 1;
        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }
    }
    drawStars();
    requestAnimationFrame(animateStars);
}

window.addEventListener('resize', () => {
    resizeCanvas();
    createStars();
});

resizeCanvas();
createStars();
animateStars();
function createFlower() {
    const flowerContainer = document.querySelector(".flower-container");

    // Número máximo de flores en pantalla
    const maxFlowersOnScreen = 15;

    // Verificar si ya hay 10 flores en pantalla
    if (document.querySelectorAll(".flower").length >= maxFlowersOnScreen) {
        return; // No crear más flores
    }

    // Número máximo de flores a crear simultáneamente (entre 1 y 5)
    const maxFlowers = Math.ceil(Math.random() * 5 + 1);
    const flowerSize = 100; // Tamaño de la flor

    // Arrays para almacenar las posiciones de las flores existentes
    const existingPositions = [];

    for (let j = 0; j < maxFlowers; j++) {
        let positionValid = false;
        let randomX, randomY;

        // Generar posiciones aleatorias y verificar que no se superpongan con las existentes
        while (!positionValid) {
            randomX = Math.random() * (window.innerWidth - flowerSize);
            randomY = Math.random() * (window.innerHeight - flowerSize);

            positionValid = true;

            // Verificar si la nueva posición está lo suficientemente alejada de las posiciones existentes
            for (const position of existingPositions) {
                const distance = Math.sqrt(Math.pow(position.x - randomX, 2) + Math.pow(position.y - randomY, 2));
                if (distance < 0) { // Rango de 300 píxeles recomendado para pc, en celular con 0
                    positionValid = false;
                    break;
                }
            }
        }

        // Agregar la nueva posición a la lista de posiciones existentes
        existingPositions.push({ x: randomX, y: randomY });

        const flower = document.createElement("div");
        flower.classList.add("flower");
        flower.style.animation = "fadeInFlower 1s ease-in-out both"; // Agregar animación de entrada a la flor



        // Crear pétalos bien distribuidos en círculo
        const petalCount = 10;
        // Tiempo aleatorio de desaparición entre 2 y 5 segundos (igual para todos los pétalos y el centro)
        const disappearanceTime = Math.random() * 3000 + 2000;
        for (let i = 0; i < petalCount; i++) {
            const petal = document.createElement("div");
            petal.classList.add("petal", `p${i+1}`);
            // Calcular ángulo para cada pétalo
            const angle = (360 / petalCount) * i;
            petal.style.transform = `translate(-50%, -100%) rotate(${angle}deg)`;
            flower.appendChild(petal);

            // Agrega una animación de salida a los pétalos con el tiempo aleatorio de desaparición
            petal.style.animation = `fadeOutPetal 0.5s ease-in-out both ${(i+1) * 0.1}s, fadeOutFlower 0.5s ease-in-out both ${disappearanceTime}s`;
        }

        // Crear centro de la flor (desaparece un poco después que los pétalos)
        const center = document.createElement("div");
        center.className = "flower-center";
        center.style.animation = `fadeOutPetal 0.5s ease-in-out both, fadeOutFlower 0.5s ease-in-out both ${(disappearanceTime + 300)}ms`;
        flower.appendChild(center);

        flower.style.position = "fixed";
        flower.style.left = `${randomX}px`;
        flower.style.top = `${randomY}px`;

        flowerContainer.appendChild(flower);

        setTimeout(() => {
            flowerContainer.removeChild(flower);
            // Remover la posición de la flor que desapareció de la lista de posiciones existentes
            existingPositions.splice(existingPositions.findIndex(pos => pos.x === randomX && pos.y === randomY), 1);
        }, disappearanceTime);
    }
}

// Cambia el intervalo de tiempo para controlar la aparición de las flores cada 3 segundos
setInterval(createFlower, 1000); // Nuevas flores cada 3 segundos