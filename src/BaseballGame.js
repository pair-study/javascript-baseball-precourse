const DIGIT_COUNT = 3;
const MIN_NUMBER = 1;
const MAX_NUMBER = 9;
export const ERROR_MESSAGE = "1~9 사이 서로 다른 숫자 3개를 입력하세요.";

export default class BaseballGame {
  constructor() {
    this.computerNumbers = this.generateComputerNumbers();
  }

  // 컴퓨터 숫자 3개 생성
  generateComputerNumbers() {
    const numbers = [];
    while (numbers.length < DIGIT_COUNT) {
      const num = MissionUtils.Random.pickNumberInRange(MIN_NUMBER, MAX_NUMBER);
      if (!numbers.includes(num)) numbers.push(num);
    }
    return numbers;
  }

  // 입력값 검증
  isValidInput(input) {
    if (input.length !== DIGIT_COUNT) return false;
    if (!/^[1-9]+$/.test(input)) return false;
    return new Set(input.split("")).size === DIGIT_COUNT;
  }

  // 입력값 가공
  parseInput(input) {
    return input.split("").map(Number);
  }

  // 게임 결과 계산
  play(input) {
    const userNumbers = this.parseInput(input);
    const strikes = this.countStrikes(this.computerNumbers, userNumbers);
    const balls = this.countBalls(this.computerNumbers, userNumbers);
    return this.formatResult(strikes, balls);
  }

  // 스트라이크 계산
  countStrikes(computerNumbers, userNumbers) {
    return computerNumbers.filter((num, index) => num === userNumbers[index])
      .length;
  }

  // 볼 계산
  countBalls(computerNumbers, userNumbers) {
    return computerNumbers.filter(
      (num, index) => num !== userNumbers[index] && userNumbers.includes(num),
    ).length;
  }

  // 결과 포맷
  formatResult(strikes, balls) {
    if (strikes === 0 && balls === 0) return "낫싱";
    if (strikes > 0 && balls > 0) return `${balls}볼 ${strikes}스트라이크`;
    if (strikes > 0) return `${strikes}스트라이크`;
    if (balls > 0) return `${balls}볼`;
  }

  // 게임 종료 판단
  isFinished(result) {
    return result === `${DIGIT_COUNT}스트라이크`;
  }

  // 게임 재시작
  reset() {
    this.computerNumbers = this.generateComputerNumbers();
  }
}
