export default class BaseballGameView {
  constructor() {
    this.$userInput = document.querySelector("#user-input");
    this.$result = document.querySelector("#result");
    this.$confirmButton = document.querySelector("#confirm-button");
    this.$restartButton = document.querySelector("#game-restart-button");
  }

  // 사용자 입력값 읽기
  getUserInputString() {
    return this.$userInput.value;
  }

  // 입력창 초기화
  clearInputString() {
    this.$userInput.value = "";
  }

  // 결과 표시
  showResult(result) {
    this.$result.textContent = result;
  }

  // 에러 표시
  showError(message) {
    alert(message);
    this.clearInputString();
  }

  // 재시작 버튼 표시
  showRestartButton() {
    this.$restartButton.style.display = "block";
  }

  // 재시작 버튼 숨기기
  hideRestartButton() {
    this.$restartButton.style.display = "none";
  }

  // 확인 버튼 이벤트 바인딩
  bindConfirmButton(handler) {
    this.$confirmButton.addEventListener("click", handler);
  }

  // 재시작 버튼 이벤트 바인딩
  bindRestartButton(handler) {
    this.$restartButton.addEventListener("click", handler);
  }
}
