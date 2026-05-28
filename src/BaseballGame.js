export default class BaseballGame {
  // 컴퓨터 숫자 3개 생성
  generateComputerNumbers() {
    const numbers = [];
    while (numbers.length < 3) {
      const num = MissionUtils.Random.pickNumberInRange(1, 9);
      if (!numbers.includes(num)) numbers.push(num);
    }
    return numbers;
  }

  // 입력값 검증
  isValidInput(input) {
    if (input.length !== 3) return false;
    if (!/^[1-9]+$/.test(input)) return false;
    return new Set(input.split("")).size === 3;
  }

  // 게임 결과 계산
  play(computerNumbers, userNumbers) {
    const strikes = this.countStrikes(computerNumbers, userNumbers);
    const balls = this.countBalls(computerNumbers, userNumbers);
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
    return result === "3스트라이크";
  }
}
