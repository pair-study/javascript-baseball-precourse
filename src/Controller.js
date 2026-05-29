// 게임 객체 import
import BaseballGame, { ERROR_MESSAGE } from "./BaseballGame.js";
import View from "./View.js";

// 게임 객체 생성 및 뷰 인스턴스 생성
const game = new BaseballGame();
const view = new View();

// 정답 데이터 저장할 공간 생성
let computerNumbers = [];

// 초기화 함수
function initGame() {
  // 정답 교체
  computerNumbers = game.getResultNum();
  view.resetGame();
}

// 처음 시작 할 때 한 번 실행
initGame();

// 재시작 버튼 클릭 이벤트 리스너
view.bindResetEvent(initGame);

// 확인 버튼 클릭 이벤트 리스너
view.bindSubmitEvent(() => {
  // 입력값 받아오기 (타입: 문자열)
  const userInputValue = view.getInputValue();

  // 유효값 검사 후 에러처리
  if (game.isVaild(userInputValue) === false) {
    view.renderError(ERROR_MESSAGE);
    return;
  }

  // 숫자 배열로 바꿔주기 (입력값 형식 가공)
  const userNumbers = userInputValue.split("").map(Number);

  // 통과 시 게임 실행
  // 객체로 결과 받아옴
  const { strike, ball } = game.play(computerNumbers, userNumbers);

  // 받아온 숫자 데이터 기반 텍스트 조립
  const returnStringArr = [];
  if (ball > 0) returnStringArr.push(`${ball}볼`);
  if (strike > 0) returnStringArr.push(`${strike}스트라이크`);

  // 최종 문자열
  // 값을 변경해야하므로 let으로 선언해야 함
  let finalResultString = "";
  if (returnStringArr.length === 0) {
    finalResultString = "낫싱";
  } else {
    finalResultString = returnStringArr.join(" ");
  }

  // 반환 결과 출력
  view.renderResult(finalResultString);
});
