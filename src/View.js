export default function View() {
  // 이벤트가 필요한 HTML 요소(DOM) 정의
  // 입력창, 확인 버튼, 결과를 보여줄 공간
  const userInputNum = document.querySelector("#user-input");
  const submitButton = document.querySelector("#submit");
  const resultDiv = document.querySelector("#result");
  const reStartButton = document.querySelector("#game-restart-button");

  // 유저 입력값 전달
  this.getInputValue = function () {
    // 데이터 가공은 컨트롤러가 함.
    return userInputNum.value;
  };

  // 에러 처리 - alert()
  this.renderError = function (errMessage) {
    alert(errMessage);
    userInputNum.value = ""; // 입력창 비우기
    userInputNum.focus(); // 커서 깜빡임
  };

  // 컨트롤러가 넘겨준 결과(3스트라이크)를 화면에 그리기
  this.renderResult = function (resultString) {
    if (resultString === "3스트라이크") {
      resultDiv.innerHTML = `
      <h3>정답!</h3>
      <p>게임을 새로 시작하시겠어요?</p>
    `;
      reStartButton.hidden = false;
    } else {
      resultDiv.innerHTML = resultString;
    }
  };

  // 초기화 화면 세팅 (정답값 받아오는 건 컨트롤러 역할)
  this.resetGame = function () {
    userInputNum.value = "";
    resultDiv.innerHTML = "";
    reStartButton.hidden = true;
  };

  // 이벤트 연결 (확인, 재시작 버튼)
  // 콜백 함수
  this.bindSubmitEvent = function (handler) {
    this.submitButton.addEventListener("click", (event) => {
      event.preventDefault();
      handler();
    });
  };

  this.bindResetEvent = function (handler) {
    this.reStartButton.addEventListener("click", () => {
      handler();
    });
  };
}
