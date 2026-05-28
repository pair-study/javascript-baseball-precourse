export default class BaseballGameView {
  // 사용자 입력값 읽기
  getUserInput() {
    return document.querySelector("#user-input").value;
  }

  // 입력창 초기화
  clearInput() {
    document.querySelector("#user-input").value = "";
  }

  // 결과 표시
  showResult(result) {
    document.querySelector("#result").textContent = result;
  }

  // 에러 표시
  showError(message) {
    alert(message);
  }

  // 재시작 버튼 표시
  showRestartButton() {
    document.querySelector("#game-restart-button").style.display = "block";
  }

  // 재시작 버튼 숨기기
  hideRestartButton() {
    document.querySelector("#game-restart-button").style.display = "none";
  }

  // 화면 전체 초기화
  reset() {
    this.clearInput();
    this.showResult("");
    this.hideRestartButton();
  }
}
