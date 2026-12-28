// Referências e atualizações da interface
class GameUI {
  constructor() {
    this.board = document.querySelector("#game-board");
    this.targetEt = document.querySelector("#target-et");
    this.scoreDisplay = document.querySelector("#score-value");
    this.timeDisplay = document.querySelector("#time-value");
    this.message = document.querySelector("#game-status");
    this.startButton = document.querySelector("#btn-start");
  }

  reset(state) {
    this.scoreDisplay.textContent = state.score;
    this.timeDisplay.textContent = state.timeLeft;
    this.message.textContent = "Vai! Capture o ET!";
    this.startButton.textContent = "Recomeçar";
    this.board.classList.add("is-active");
  }

  update(state) {
    this.scoreDisplay.textContent = state.score;
    this.timeDisplay.textContent = state.timeLeft;
  }

  finish(state) {
    this.board.classList.remove("is-active");
    this.message.textContent =
      `Missão encerrada! Você capturou ${state.score} ${state.score === 1 ? "ET" : "ETs"}!`;
    this.startButton.textContent = "Jogar de novo";
  }

  moveTarget() {
    const padding = 42;
    const x = padding + Math.random() * (100 - padding * 2);
    const y = padding + Math.random() * (100 - padding * 2);
    this.targetEt.style.left = `${x}%`;
    this.targetEt.style.top = `${y}%`;
  }

  isPlaying() {
    return this.board.classList.contains("is-active");
  }
}

window.GameUI = GameUI;
