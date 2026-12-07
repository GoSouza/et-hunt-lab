// Guarda referências aos elementos da página
const arena = document.querySelector("#arena");
const target = document.querySelector("#target");
const scoreDisplay = document.querySelector("#score");
const timeDisplay = document.querySelector("#time");
const message = document.querySelector("#message");
const startButton = document.querySelector("#start");

// Estado atual do jogo
let score = 0;
let timeLeft = 20;
let timerId;

// Escolhe uma posição aleatória para o ET
function moveTarget() {
  const padding = 42;
  const x = padding + Math.random() * (100 - padding * 2);
  const y = padding + Math.random() * (100 - padding * 2);
  target.style.left = `${x}%`;
  target.style.top = `${y}%`;
}

// Encerra a partida e mostra o resultado
function finishGame() {
  clearInterval(timerId);
  arena.classList.remove("playing");
  message.textContent = `Missão encerrada! Você capturou ${score} ${score === 1 ? "ET" : "ETs"}!`;
  startButton.textContent = "Jogar de novo";
}

// Reinicia o placar e começa a contagem regressiva
function startGame() {
  clearInterval(timerId);
  score = 0;
  timeLeft = 20;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;
  message.textContent = "Vai! Capture o ET!";
  startButton.textContent = "Recomeçar";
  arena.classList.add("playing");
  moveTarget();

  timerId = setInterval(() => {
    timeLeft -= 1;
    timeDisplay.textContent = timeLeft;
    if (timeLeft <= 0) finishGame();
  }, 1000);
}

// Cada clique no ET soma um ponto e o move de lugar
target.addEventListener("click", () => {
  if (!arena.classList.contains("playing")) return;
  score += 1;
  scoreDisplay.textContent = score;
  moveTarget();
});

startButton.addEventListener("click", startGame);
