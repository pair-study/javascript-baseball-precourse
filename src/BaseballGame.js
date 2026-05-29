const DIGIT_COUNT = 3;
const MIN_NUMBER = 1;
const MAX_NUMBER = 9;
export const ERROR_MESSAGE = "1~9 사이 서로 다른 숫자 3개를 입력하세요.";

export default class BaseballGame {
  // 컴퓨터 숫자 배열 생성
  generateComputerInputNumbers() {
    const numbers = [];
    while (numbers.length < DIGIT_COUNT) {
      const num = MissionUtils.Random.pickNumberInRange(MIN_NUMBER, MAX_NUMBER);
      if (!numbers.includes(num)) numbers.push(num);
    }
    return numbers;
  }

  // 입력값(문자열) 검증
  isValidUserInputString(input) {
    if (input.length !== DIGIT_COUNT) return false;
    if (!/^[1-9]+$/.test(input)) return false;
    return new Set(input.split("")).size === DIGIT_COUNT;
  }

  // 게임 결과 계산 - 컴퓨터 숫자 배열, 입력 숫자 배열에 게임 규칙 적용
  play(computerInputNumbers, userInputNumbers) {
    const strikes = computerInputNumbers.filter(
      (num, index) => num === userInputNumbers[index],
    ).length;

    const balls = computerInputNumbers.filter(
      (num, index) =>
        num !== userInputNumbers[index] && userInputNumbers.includes(num),
    ).length;

    if (strikes === 0 && balls === 0) return "낫싱";
    if (strikes > 0 && balls > 0) return `${balls}볼 ${strikes}스트라이크`;
    if (strikes > 0) return `${strikes}스트라이크`;
    if (balls > 0) return `${balls}볼`;
  }

  // 게임 종료 판단
  isFinished(result) {
    return result === `${DIGIT_COUNT}스트라이크`;
  }
}
