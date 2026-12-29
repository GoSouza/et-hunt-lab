// Integração entre estado, interface e eventos
const ui = new window.GameUI();
const state = new window.GameState(
  (currentState) => ui.update(currentState),
  (currentState) => ui.finish(currentState)
);

function startGame() {
  state.start();
  ui.reset(state);
  ui.moveTarget();
}

ui.targetEt.addEventListener("click", () => {
  if (!ui.isPlaying()) return;
  state.capture();
  ui.update(state);
  ui.moveTarget();
});

ui.startButton.addEventListener("click", startGame);
