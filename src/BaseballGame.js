// 매직넘버 상수화
const DIGIT_COUNT = 3;
const MIN_NUM = 1;
const MAX_NUM = 9;
export const ERROR_MESSAGE = "1~9 사이 서로 다른 숫자 3개를 입력하세요.";

export default function BaseballGame() {
  // 1. 스트라이크, 볼, 낫싱 판별
  this.play = function (computerInputNumbers, userInputNumbers) {
    let strikeCnt = 0;
    let ballCnt = 0;

    for (let i = 0; i < DIGIT_COUNT; i++) {
      if (userInputNumbers[i] === computerInputNumbers[i]) {
        strikeCnt++;
      } else if (computerInputNumbers.includes(userInputNumbers[i])) {
        ballCnt++;
      }
    }

    // 문자열로 반환
    const resultString = [];
    if (ballCnt > 0) resultString.push(`${ballCnt}볼`);
    if (strikeCnt > 0) resultString.push(`${strikeCnt}스트라이크`);
    if (resultString.length === 0) {
      return "낫싱";
    } else {
      return resultString.join(" ");
    }
  };

  // 2. 정답값 생성 (랜덤)
  this.getResultNum = function () {
    const resultNumArr = [];

    while (resultNumArr.length < DIGIT_COUNT) {
      const randomNum = MissionUtils.Random.pickNumberInRange(MIN_NUM, MAX_NUM);
      if (resultNumArr.includes(randomNum) === false) {
        resultNumArr.push(randomNum);
      }
    }
    return resultNumArr;
  };

  // 3. 유효값 판별 (userInputValue 타입: 문자열)
  this.isVaild = function (userInputValue) {
    // 1) 길이 검사
    if (userInputValue.length !== DIGIT_COUNT) {
      return false;
    }

    // 2. 숫자 범위 검사 (정규식)
    if (!/^[1-9]+$/.test(userInputValue)) return false;

    // if (!/^[1-9]{3}$/.test(input)) return false;처럼
    // 아예 정규식으로 길이와 숫자 범위를 한 번에 검사가 가능하긴 한데, 이렇게 되면 매직넘버가 돼서 DIGIT_COUNT를 상수화한 이유가 사라짐

    // 3) 중복 제거 (Set)
    return new Set(userInputValue.split("")).size === DIGIT_COUNT;
  };

  // 4. 게임 종료 판단
  this.isFinished = function (computerInputNumbers, userInputNumbers) {
    // 두 배열의 모든 요소와 인덱스가 일치하는지 데이터로만 판별
    return computerInputNumbers.every(
      (num, index) => num === userInputNumbers[index],
    );
  };
}
