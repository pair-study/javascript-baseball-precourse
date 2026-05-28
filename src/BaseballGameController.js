import BaseballGame, { ERROR_MESSAGE } from "./BaseballGame.js";
import BaseballGameView from "./BaseballGameView.js";

export default class BaseballGameController {
  constructor() {
    this.game = new BaseballGame();
    this.view = new BaseballGameView();
  }

  // 이벤트 리스너 등록
  init() {
    document.querySelector("#submit").addEventListener("click", () => {
      this.onSubmit();
    });
    document
      .querySelector("#game-restart-button")
      .addEventListener("click", () => {
        this.onRestart();
      });
  }

  // 확인 버튼 클릭 시
  onSubmit() {
    const input = this.view.getUserInput();

    if (!this.game.isValidInput(input)) {
      this.view.showError(ERROR_MESSAGE);
      return;
    }

    const result = this.game.play(input.split("").map(Number));

    this.view.showResult(result);

    if (this.game.isFinished(result)) {
      this.view.showRestartButton();
    }
  }

  // 재시작 버튼 클릭 시
  onRestart() {
    this.game.reset();
    this.view.reset();
  }
}
