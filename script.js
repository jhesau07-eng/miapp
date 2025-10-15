// --- Mensaje animado tipo máquina de escribir ---
const messageLines = [
  "Querida Teresita,",
  "",
  "🎂 ¡Muchísimas felicidades en tu día!",
  "Eres una luz increíble y especial 💖",
  "Que este nuevo año te traiga alegría,",
  "salud, amor y muchos sueños cumplidos.",
  "",
  "Disfruta cada momento al máximo 🎉",
  "",
  "-Esau",
  
];

const codeMessageDiv = document.getElementById("codeMessage");
let msgIndex = 0;

// Escribir mensaje línea por línea en bucle infinito
function typeMessage() {
  codeMessageDiv.innerHTML = "";
  msgIndex = 0;

  function writeLine() {
    if (msgIndex < messageLines.length) {
      codeMessageDiv.innerHTML += messageLines[msgIndex] + "\n";
      msgIndex++;
      setTimeout(writeLine, 400);
    } else {
      setTimeout(typeMessage, 4000); // reinicia después de unos segundos
    }
  }
  writeLine();
}
typeMessage();


// ==================================================
// ==== Fuegos Artificiales con colores vivos ====
// ==================================================
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function random(min, max) {
  return Math.random() * (max - min) + min;
}

let fireworks = [];

function createFirework() {
  const x = random(0, canvas.width);
  const y = random(canvas.height * 0.2, canvas.height * 0.8);
  const color = `hsl(${random(280, 340)}, 100%, ${random(60, 80)}%)`;

  for (let i = 0; i < 60; i++) {
    fireworks.push({
      x,
      y,
      angle: random(0, Math.PI * 2),
      speed: random(2, 6),
      alpha: 1,
      decay: random(0.015, 0.03),
      color
    });
  }
}

function drawFireworks() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  fireworks.forEach((p, i) => {
    p.x += Math.cos(p.angle) * p.speed;
    p.y += Math.sin(p.angle) * p.speed;
    p.alpha -= p.decay;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = p.color.replace(")", `, ${p.alpha})`).replace("hsl", "hsla");
    ctx.fill();
  });

  fireworks = fireworks.filter(p => p.alpha > 0);
  requestAnimationFrame(drawFireworks);
}

setInterval(createFirework, 800);
drawFireworks();
