const canvas = document.getElementById('snowCanvas');
const ctx = canvas.getContext('2d');

const snowflakes = [];


function snowFlakesConfig() {
    return {
        x: Math.random() * canvas.width,
        y: 0,
        radius: 2,
        color: '#ffffff',
        speed: .1 + Math.random() * 1,
        swing: Math.random() * Math.PI * 1,
        swingSpeed: 0.02 + Math.random() * 0.05,
        swingMagnitude: .5 + Math.random() * 3
    };
}

function updateSnowFlakes() {
    for (let i = 0; i < snowflakes.length; i++) {
        let flake = snowflakes[i];

        flake.y += flake.speed;
        flake.x += Math.sin(flake.swing) * flake.swingMagnitude;
        flake.swing += flake.swingSpeed;

        i = deleteFlake(flake, i);
    }

    adjustProbabilityToControlFlakesDensity();
   
    function adjustProbabilityToControlFlakesDensity() {
         const FLAKES_DENSITY = 0.05;
        if (Math.random() < FLAKES_DENSITY  ) {
            snowflakes.push(snowFlakesConfig());
        }
    }

    function deleteFlake(flake, i) {
        if (flake.y > canvas.height) {
            snowflakes.splice(i, 1);
            i--;
        }
        return i;
    }
}

function drawSnowflakes() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < snowflakes.length; i++) {
        let flake = snowflakes[i];
        ctx.fillStyle = flake.color;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0,  Math.PI * 20);
        ctx.fill();

    }
}
function animate() {
    updateSnowFlakes();
    drawSnowflakes();
    requestAnimationFrame(animate);
}

animate();