// Estado e regras do jogo
class GameState {
  constructor(onTick, onFinish) {
    this.score = 0;
    this.timeLeft = 20;
    this.timerId = null;
    this.onTick = onTick;
    this.onFinish = onFinish;
  }

  start() {
    this.stopTimer();
    this.score = 0;
    this.timeLeft = 20;

    this.timerId = setInterval(() => {
      this.timeLeft -= 1;
      this.onTick(this);

      if (this.timeLeft <= 0) {
        this.stopTimer();
        this.onFinish(this);
      }
    }, 1000);
  }

  capture() {
    this.score += 1;
  }

  stopTimer() {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}

window.GameState = GameState;
