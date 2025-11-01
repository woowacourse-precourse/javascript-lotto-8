import { MissionUtils } from "@woowacourse/mission-utils";

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
  }

  #validate(numbers) {
    const DUPLICATE_EXAMINATION = new Set(numbers);
    if (numbers.length !== 6) {
      throw new Error("[ERROR] 로또 번호는 6개여야 합니다.");
    }
    if (DUPLICATE_EXAMINATION.size != 6) {
      throw new Error("[ERROR] 중복된 번호가 없어야 합니다.");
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

    this.printCreatedLottoNumber(ISSUED_LOTTOS);

    return ISSUED_LOTTOS;
  }

  static printCreatedLottoNumber(ISSUED_LOTTOS) {
    ISSUED_LOTTOS.forEach((LOTTO) => {
      MissionUtils.Console.print(`[${LOTTO.join(", ")}]`);
    });
  }

  checkLottoResult(ISSUED_LOTTOS, BONUS_NUMBER) {
    const COMPARE_RESULT = ISSUED_LOTTOS.map((LOTTO) => {
      let compareLotto = this.compareLotto(LOTTO);
      if ((compareLotto == 5) && this.compareBonus(LOTTO, BONUS_NUMBER)) {
        compareLotto = "bonus";
      }
      return compareLotto;
    });
    return COMPARE_RESULT;
  }

  compareLotto(LOTTO) {
    const numberSet = new Set(this.#numbers);
    return LOTTO.filter((num) => numberSet.has(num)).length;
  }

  compareBonus(LOTTO, BONUS_NUMBER) {
    return LOTTO.includes(BONUS_NUMBER);
  }

  printResult(COMPARE_RESULT, PURCHASE_AMOUNT) {
    const LOTTO_PRIZES = [
      { match: 3, prize: 5000 },
      { match: 4, prize: 50000 },
      { match: 5, prize: 1500000 },
      { match: "bonus", prize: 30000000 },
      { match: 6, prize: 2000000000 },
    ];

    const COUNTS = {};
    let calculatedReturnRate = 0;
    COMPARE_RESULT.forEach(
      (value) => (COUNTS[value] = (COUNTS[value] || 0) + 1)
    );

    LOTTO_PRIZES.forEach(({ match, prize }, i) => {
      calculatedReturnRate += (COUNTS[match] || 0) * prize;
    });

    LOTTO_PRIZES.forEach(({ match, prize }, i) => {
      if (i == 3) {
        return MissionUtils.Console.print(
          `5개 일치, 보너스 볼 일치 (${prize.toLocaleString()}원) - ${
            COUNTS[match] || 0
          }개`
        );
      }

      MissionUtils.Console.print(
        `${match}개 일치 (${prize.toLocaleString()}원) - ${
          COUNTS[match] || 0
        }개`
      );
    });

    MissionUtils.Console.print(
      `총 수익률은 ${((calculatedReturnRate / PURCHASE_AMOUNT) * 100).toFixed(
        1
      )}%입니다.`
    );
  }
}

export default Lotto;
