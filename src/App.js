import { MissionUtils } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

class App {
  async run() {
    let inputPrice = await MissionUtils.Console.readLineAsync(
      "구입금액을 입력해 주세요. \n"
    );

    const lottoPrice = Number(inputPrice);

    if (isNaN(lottoPrice)) {
      throw new Error("[ERROR] 숫자를 입력해야 합니다.");
    }
    if (!Number.isInteger(lottoPrice) || lottoPrice <= 0) {
      throw new Error("[ERROR] 구입 금액은 양의 정수여야 합니다.");
    }
    if (lottoPrice % 1000 !== 0) {
      throw new Error("[ERROR] 구입 금액은 1,000원 단위로 입력해야 합니다.");
    }

    const lottoCount = lottoPrice / 1000;
    const lottos = [];

    for (let i = 0; i < lottoCount; i++) {
      const numbers = MissionUtils.Random.pickUniqueNumbersInRange(
        1,
        45,
        6
      ).sort((a, b) => a - b);
      lottos.push(new Lotto(numbers));
    }

    MissionUtils.Console.print(`\n${lottoCount}개를 구매했습니다.`);
    for (let i = 0; i < lottoCount; i++) {
      MissionUtils.Console.print(lottos[i].getNumbers());
    }

    let inputWinNum = await MissionUtils.Console.readLineAsync(
      "\n당첨 번호를 입력해 주세요. \n"
    );

    const rawNums = inputWinNum.split(",").map((num) => num.trim());

    if (rawNums.length === 1) {
      throw new Error("[ERROR] 쉼표로 구분해주세요.");
    }

    if (rawNums.some((num) => num === "")) {
      throw new Error("[ERROR] 빈 값이 있습니다.");
    }

    const WinNums = rawNums.map(Number);

    if (WinNums.length !== 6) {
      throw new Error("[ERROR] 당첨 번호는 6개여야 합니다.");
    }

    if (WinNums.some(isNaN)) {
      throw new Error("[ERROR] 숫자로 입력해야 합니다.");
    }

    if (WinNums.some((num) => num < 1 || num > 45)) {
      throw new Error("[ERROR] 번호는 1~45 범위여야 합니다.");
    }

    if (new Set(WinNums).size !== WinNums.length) {
      throw new Error("[ERROR] 중복된 번호가 있습니다.");
    }

    let inputBonus = await MissionUtils.Console.readLineAsync(
      "\n보너스 번호를 입력해 주세요. \n"
    );
    const bonusNumber = Number(inputBonus);

    if (isNaN(bonusNumber)) {
      throw new Error("[ERROR] 숫자를 입력해야 합니다.");
    }

    if (bonusNumber < 1 || bonusNumber > 45) {
      throw new Error("[ERROR] 번호는 1~45 범위여야 합니다.");
    }

    if (WinNums.includes(bonusNumber)) {
      throw new Error("[ERROR] 보너스는 당첨 번호와 중복되면 안됩니다.");
    }
  }
}

export default App;
