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

    /* 
    문자열 변환은 Controller의 역할
    const returnString = [];
    if (ballCnt > 0) returnString.push(`${ballCnt}볼`);
    if (strikeCnt > 0) returnString.push(`${strikeCnt}스트라이크`);
    if (returnString.length === 0) {
      return "낫싱";
    } else {
      return returnString.join(" ");
    } */

    // js에서는 return A,B 형태 사용 불가 - , 마지막 값만 평가 -> 객체로 묶어줘야 함.
    return { strike: strikeCnt, ball: ballCnt };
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

  // 3. 유효값 판별
  this.isVaild = function (userInputNumbers) {
    // 1) 길이 검사
    if (userInputNumbers.length !== DIGIT_COUNT) {
      return false;
    }

    // 2) 중복 검사
    if (new Set(userInputNumbers).size !== DIGIT_COUNT) {
      return false;
    }

    // 3) 숫자 범위 검사
    for (let i = 0; i < userInputNumbers.length; i++) {
      if (
        userInputNumbers[i] < MIN_NUM ||
        userInputNumbers[i] > MAX_NUM ||
        isNaN(userInputNumbers[i])
      ) {
        return false;
      }
    }
    return true;
  };
}
