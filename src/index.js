// 게임 객체 import
import BaseballGame from "./BaseballGame.js";

// 이벤트가 필요한 HTML 요소(DOM)들을 미리 정의
// 입력창, 확인 버튼, 결과를 보여줄 공간
const userInputNum = document.querySelector("#user-input");
const submitButton = document.querySelector("#submit");
const resultDiv = document.querySelector("#result");
const reStartButton = document.querySelector("#game-restart-button");

// 게임 객체 생성
const game = new BaseballGame();

// 정답 데이터 저장할 공간 생성
let computerNumbers = [];

// 초기화 함수
function initGame() {
  // 1. 정답 교체
  computerNumbers = game.getResultNum();
  // 2. 입력창에 적힌 숫자 지우기
  userInputNum.value = "";
  // 3. 결과창 텍스트 비우기
  resultDiv.innerHTML = "";
  // 4. 재시작 버튼 숨기기
  reStartButton.hidden = true;
}

// 처음 시작 할 때 한 번 실행
initGame();

// 재시작 버튼 클릭 이벤트 리스너
reStartButton.addEventListener("click", () => {
  // 이미 확인 버튼 이벤트 리스너에서 정답일 경우 반환 결과를 처리했음
  // 그러니까 여기서는 그냥 초기화 함수만 실행해주면 됨
  initGame();
});

// 확인 버튼 클릭 이벤트 리스너
submitButton.addEventListener("click", (event) => {
  event.preventDefault(); // 폼 제출 시 새로고침 막기

  // 1) 유저가 입력한 글자 가져오기
  // split으로 문자열 배열로 바꿔주고, map(Number)로 숫자 배열로 변환
  const userInputValue = userInputNum.value.split("").map(Number);

  // 2) game.isVaild()로 중복없는 1~9 세자리 숫자인지 검사
  // 3) 검사 통과 못하면 alert()로 경고창 띄우고 다시 입력
  if (game.isVaild(userInputValue) === false) {
    alert("1~9까지의 수를 중복없이 3개 입력해주세요.");
    userInputNum.value = ""; // 입력창 비우기
    userInputNum.focus(); // 커서 깜빡임
    return;
  }
  // 4) 통과하면 game.play(정답값, 입력값) 실행
  // 배열로 처리하기로 했으니까 사용자 입력값도 문자열에서 배열로 변환 필요
  const resultString = game.play(computerNumbers, userInputValue);

  // 5) 반환된 결과를 출력
  // 정답일 경우 / 아닌 경우 분기
  if (resultString === "3스트라이크") {
    resultDiv.innerHTML = `
      <h3>정답!</h3>
      <p>게임을 새로 시작하시겠어요?</p>
    `;
    reStartButton.hidden = false;
  } else {
    resultDiv.innerHTML = resultString;
  }
});
