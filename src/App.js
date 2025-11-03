import { Console, Random } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";
const LOTTO_PRICE = 1000;
class App {
  async run() {
    const payAmount = await this.readPayAmount();
    const numberOfLottos = this.calculateNumberOfLottos(payAmount);
    const lottos = this.generateLottos(numberOfLottos);
    const winningNumbers = await this.readWinningNumbers();
    const bonusNumber = await this.readBonusNumber();
    Console.print(winningNumbers);
    Console.print(bonusNumber);
  }
  async readPayAmount() {
    const userInput = await Console.readLineAsync(
      "구입금액을 입력해 주세요.\n"
    );
    return this.validatePayAmount(userInput);
  }

  validatePayAmount(userInput) {
    const payAmount = Number(userInput);
    if (isNaN(payAmount) || payAmount <= 0) {
      throw new Error("[ERROR] 유효한 금액을 입력해 주세요.");
    }
    if (payAmount % LOTTO_PRICE !== 0) {
      throw new Error(
        `[ERROR] 구입 금액은 ${LOTTO_PRICE}원으로 나눠떨어지게 입력해 주세요.`
      );
    }
    return payAmount;
  }

  calculateNumberOfLottos(payAmount) {
    return payAmount / LOTTO_PRICE;
  }

  generateLottos(count) {
    Console.print(`\n${count}개를 구매했습니다.`);
    const lottos = [];
    for (let i = 0; i < count; i++) {
      const numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
      const lotto = new Lotto(numbers);
      lottos.push(lotto);
      Console.print(lotto.toString());
    }
    return lottos;
  }

  async readWinningNumbers() {
    const userInput = await Console.readLineAsync(
      "\n당첨 번호를 입력해 주세요.\n"
    );
    if (!userInput.includes(",")) {
      throw new Error("[ERROR] 당첨 번호는 쉼표로 구분하여 입력해 주세요.");
    }
    const numberStrings = userInput.split(",").map((num) => num.trim());
    return this.validateWinningNumbersInput(numberStrings);
  }

  validateWinningNumbersInput(numberStrings) {
    if (numberStrings.length !== 6) {
      throw new Error("[ERROR] 당첨 번호는 6개여야 합니다.");
    }

    const numbers = numberStrings.map(Number);
    if (numbers.some((num) => isNaN(num))) {
      throw new Error("[ERROR] 당첨 번호는 숫자여야 합니다.");
    }

    if (new Set(numbers).size !== 6) {
      throw new Error("[ERROR] 당첨 번호는 중복될 수 없습니다.");
    }

    return this.validateNumberRange(numbers, "당첨 번호");
  }

  async readBonusNumber() {
    const userInput = await Console.readLineAsync(
      "\n보너스 번호를 입력해 주세요.\n"
    );
    return this.validateBonusNumberInput(userInput.trim())[0];
  }

  validateBonusNumberInput(numberString) {
    const number = Number(numberString);
    if (isNaN(number)) {
      throw new Error("[ERROR] 보너스 번호는 숫자여야 합니다.");
    }
    return this.validateNumberRange([number], "보너스 번호");
  }

  validateNumberRange(numbers, fieldName) {
    if (numbers.some((num) => num < 1 || num > 45)) {
      throw new Error(
        `[ERROR] ${fieldName}는 1부터 45 사이의 숫자여야 합니다.`
      );
    }
    return numbers;
  }
}

export default App;
