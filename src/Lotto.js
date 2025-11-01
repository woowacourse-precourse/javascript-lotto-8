import { MissionUtils } from "@woowacourse/mission-utils";

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 로또 번호는 6개여야 합니다.");
    }
  }

  // TODO: 추가 기능 구현
  static createLottoNumber(lottoCount) {
    const ISSUED_LOTTOS = [];
    for (let i = 0; i < lottoCount; i++) {
      const RANDOM_LOTTO = MissionUtils.Random.pickUniqueNumbersInRange(
        1,
        45,
        6
      );
      ISSUED_LOTTOS.push(RANDOM_LOTTO);
    }
    return ISSUED_LOTTOS;
  }

  
}

export default Lotto;
