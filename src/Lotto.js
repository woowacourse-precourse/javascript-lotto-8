import { Console, MissionUtils } from "@woowacourse/mission-utils";
import { getLottoNumbers } from "./lotto/getLottoNumbers.js";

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
  // 클래스를 잘 몰라 미리 작성 후 하려다  실패했습니다.
  // 먼저 작성한 함수는 활용하여 클래스 메서드 명이 비슷합니다.

  static getRandomNumbers() {
    return getLottoNumbers();
  }

  static getSet() {
    const numbers = Lotto.getRandomNumbers();

    const lotto = new Lotto(numbers);
    return lotto;
  }
  getNumbers() {
    return this.#numbers;
  }

  static getNumbersSets(count) {
    const numbersSets = Array(count)
      .fill(0)
      .map(() => Lotto.getSet());

    numbersSets.forEach((set) => {
      Console.print(`[${set.getNumbers().join(",")}]`);
    });

    return numbersSets;
  }

  compare(winningNumbers, bonusNumber) {
    const count = this.#numbers.filter((num) =>
      winningNumbers.includes(num)
    ).length;
    const hasBonus = this.#numbers.includes(bonusNumber);
    return { count, hasBonus };
  }

  static getLottoResult(numbersSets, winningNumbers, bonusNumber) {
    //객체 선언
    const resultCounts = { 3: 0, 4: 0, 5: 0, "5+bonus": 0, 6: 0 };

    numbersSets.forEach((lotto) => {
      const { count, hasBonus } = lotto.compare(winningNumbers, bonusNumber);
      if (count === 3) resultCounts[3]++;
      if (count === 4) resultCounts[4]++;

      if (count === 5 && hasBonus) resultCounts["5+bonus"]++;
      else if (count === 5) resultCounts[5]++;
      if (count === 6) resultCounts[6]++;
    });

    Console.print("\n당첨 통계\n---");
    Console.print(`3개 일치 (5,000원) - ${resultCounts[3]}개`);
    Console.print(`4개 일치 (50,000원) - ${resultCounts[4]}개`);
    Console.print(`5개 일치 (1,500,000원) - ${resultCounts[5]}개`);
    Console.print(
      `5개 일치, 보너스 볼 일치 (30,000,000원) - ${resultCounts["5+bonus"]}개`
    );
    Console.print(`6개 일치 (2,000,000,000원) - ${resultCounts[6]}개`);
  }
}

export default Lotto;
