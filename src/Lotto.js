import { Random } from "@woowacourse/mission-utils";

class Lotto {
  #numbers;

  constructor() {
    this.#numbers = this.generateLottoNumArr();
  }
  // 조건 처리 1 - 로또 번호 발생
  generateLottoNumArr() {
    let lottoNumArr = Random.pickUniqueNumbersInRange(1, 45, 6);
    lottoNumArr = lottoNumArr.sort((a, b) => a - b);
    return lottoNumArr;
  }

  #validate(numbers) {
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 로또 번호는 6개여야 합니다.");
    }
  }
}

export default Lotto;
