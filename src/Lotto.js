import { Random } from "@woowacourse/mission-utils";

class Lotto {
  #numbers;

  constructor(numbers) {
    if (numbers) {
      this.#validate(numbers);
      this.#numbers = numbers;
    } else {
      this.#numbers = this.generateLottoNumArr();
    }
  }

  // 조건 처리 1 - 로또 번호 발생
  generateLottoNumArr() {
    let lottoNumArr = Random.pickUniqueNumbersInRange(1, 45, 6);
    lottoNumArr = lottoNumArr.sort((a, b) => a - b);
    return lottoNumArr;
  }

  getNumbers() {
    return this.#numbers;
  }

  #validate(numbers) {
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 로또 번호는 6개여야 합니다.");
    }
    numbers.forEach((num) => {
      if (num < 1 || num > 45)
        throw new Error("[ERROR]로또 번호는 1~45 사이의 숫자여야 합니다.");
      if (isNaN(num)) throw new Error("[ERROR]로또 번호는 숫자여야 합니다.");
      const hasDuplicate = new Set(numbers).size !== numbers.length;
      if (hasDuplicate)
        throw new Error("[ERROR]로또 번호는 서로 다른 숫자여야 합니다.");
    });
  }

  // 조건 처리 2 - 당첨 번호 비교 (한 장과만 비교)
  compareLottoNum(winningNumArr, bonusNum) {
    const matchWinNumCount = this.#numbers.filter((num) =>
      winningNumArr.includes(num)
    ).length;
    const matchBonusNum = this.#numbers.includes(Number(bonusNum)); // T/F

    if (matchWinNumCount === 3) return "5등";
    if (matchWinNumCount === 4) return "4등";
    if (matchWinNumCount === 5) return "3등";
    if (matchWinNumCount === 5 && matchBonusNum) return "2등";
    if (matchWinNumCount === 6) return "1등";
    return "꽝";
  }
}

export default Lotto;
