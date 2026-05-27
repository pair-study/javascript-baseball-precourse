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
