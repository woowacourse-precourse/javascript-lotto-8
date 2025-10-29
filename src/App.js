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
      const numbers = MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6).sort((a,b) => a-b);
      lottos.push(new Lotto(numbers));
    }

    MissionUtils.Console.print(`\n${lottoCount}개를 구매했습니다.`);
    for(let i = 0; i < lottoCount; i++) {
      MissionUtils.Console.print(lottos[i].getNumbers());
    }
  }
}

export default App;
