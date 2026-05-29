import BaseballGame, { ERROR_MESSAGE } from "./BaseballGame.js";
import BaseballGameView from "./BaseballGameView.js";

export default class BaseballGameController {
  constructor() {
    this.game = new BaseballGame();
    this.view = new BaseballGameView();
    this.computerInputNumbers = this.game.generateComputerInputNumbers();
  }

  // 이벤트 리스너 등록
  init() {
    this.view.bindConfirmButton(() => this.onConfirm());
    this.view.bindRestartButton(() => this.onRestart());
  }

  // 확인 버튼 클릭 시
  onConfirm() {
    const inputString = this.view.getUserInputString();

    if (!this.game.isValidUserInputString(inputString)) {
      this.view.showError(ERROR_MESSAGE);
      return;
    }

    const userInputNumbers = inputString.split("").map(Number);
    const result = this.game.play(this.computerInputNumbers, userInputNumbers);

    this.view.showResult(result);

    if (this.game.isFinished(result)) {
      this.view.showRestartButton();
    }
  }

  // 재시작 버튼 클릭 시
  onRestart() {
    this.computerInputNumbers = this.game.generateComputerInputNumbers();
    this.view.clearInputString();
    this.view.showResult("");
    this.view.hideRestartButton();
  }
}
