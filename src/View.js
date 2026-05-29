export default function View() {
  // 이벤트가 필요한 HTML 요소(DOM) 정의
  // 입력창, 확인 버튼, 결과를 보여줄 공간
  this.$userInputNum = document.querySelector("#user-input");
  this.$submitButton = document.querySelector("#submit");
  this.$resultDiv = document.querySelector("#result");
  this.$restartButton = document.querySelector("#game-restart-button");

  // 유저 입력값 전달
  this.getInputValue = function () {
    // 데이터 가공은 컨트롤러가 함.
    // 내부 변수가 아니기 때문에 여기서도 this. 필요
    return this.$userInputNum.value;
  };

  // 에러 처리 - alert()
  this.renderError = function (errMessage) {
    alert(errMessage);
    this.$userInputNum.value = ""; // 입력창 비우기
    this.$userInputNum.focus(); // 커서 깜빡임
  };

  // 컨트롤러가 넘겨준 결과(3스트라이크)를 화면에 그리기
  this.renderResult = function (resultString) {
    if (resultString === "3스트라이크") {
      this.$resultDiv.innerHTML = `
      <h3>정답!</h3>
      <p>게임을 새로 시작하시겠어요?</p>
    `;
      this.$restartButton.hidden = false;
    } else {
      this.$resultDiv.innerHTML = resultString;
    }
  };

  // 초기화 화면 세팅 (정답값 받아오는 건 컨트롤러 역할)
  this.resetGame = function () {
    this.$userInputNum.value = "";
    this.$resultDiv.innerHTML = "";
    this.$restartButton.hidden = true;
  };

  // 이벤트 연결 (확인, 재시작 버튼)
  // 콜백 함수
  this.bindSubmitEvent = function (handler) {
    this.$submitButton.addEventListener("click", (event) => {
      event.preventDefault();
      handler();
    });
  };

  this.bindResetEvent = function (handler) {
    this.$restartButton.addEventListener("click", () => {
      handler();
    });
  };
}
