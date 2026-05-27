export function getRandomNumbers() {
  const randomNumArr = [];

  while (randomNumArr.length < 3) {
    const randomNum = Random.pickNumberInRange(1, 9);
    if (randomNumArr.includes(randomNum) === false) {
      randomNumArr.push(randomNum);
    }
  }

  return randomNumArr;
}

export function isVaild(userInputNumbers) {
  // 1. 길이 검사
  if (userInputNumbers.length !== 3) {
    return false;
  }

  // 2. 중복 검사
  if (new Set(userInputNumbers).size !== 3) {
    return false;
  }

  // 3. 숫자 범위 검사
  for (let i = 0; i < userInputNumbers.length; i++) {
    if (userInputNumbers[i] > 0 && userInputNumbers[i] < 10) {
      return false;
    }
  }

  return true;
}
