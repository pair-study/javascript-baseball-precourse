// 게임 객체 import
import BaseballGame, { ERROR_MESSAGE } from "./BaseballGame.js";
import View from "./View.js";

// 게임 객체 생성 및 뷰 인스턴스 생성
const game = new BaseballGame();
const view = new View();

// 정답 데이터 저장할 공간 생성
let computerNumbers = [];

// 초기화 함수
function startGame() {
  // 정답 교체
  computerNumbers = game.getResultNum();
  view.resetGame();
}

// 처음 시작 할 때 한 번 실행
startGame();

// 재시작 버튼 클릭 이벤트 리스너
view.bindResetEvent(startGame);

// 확인 버튼 클릭 이벤트 리스너
view.bindSubmitEvent(() => {
  // 입력값 받아오기 (타입: 문자열)
  const userInputValue = view.getInputValue();

  // 유효값 검사 후 에러처리
  if (game.isValid(userInputValue) === false) {
    view.renderError(ERROR_MESSAGE);
    return;
  }

  // 숫자 배열로 바꿔주기 (입력값 형식 가공)
  const userNumbers = userInputValue.split("").map(Number);

  // 통과 시 게임 실행 -> 결과값 받아오기
  const resultString = game.play(computerNumbers, userNumbers);

  // 결과 출력
  if (game.isFinished(computerNumbers, userNumbers)) {
    view.renderSuccess();
  } else {
    view.renderResult(resultString);
  }
});
