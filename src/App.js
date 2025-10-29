import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    let lottoPrice = await MissionUtils.Console.readLineAsync(
      "구입금액을 입력해 주세요. \n"
    );

    if (isNaN(lottoPrice)) {
      throw new Error("[ERROR] 숫자를 입력해야 합니다.");
    }
    if (!Number.isInteger(lottoPrice) || lottoPrice <= 0) {
      throw new Error("[ERROR] 구입 금액은 양의 정수여야 합니다.");
    }
    if (lottoPrice % 1000 !== 0) {
      throw new Error("[ERROR] 구입 금액은 1,000원 단위로 입력해야 합니다.");
    }
  }
}

export default App;
