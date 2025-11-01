import { Console, Random } from "@woowacourse/mission-utils";

class App {
  async run() {
    // 사용자 입력 1
    const buyPrice = await Console.readLineAsync("구입금액을 입력해 주세요.");
    if (buyPrice % 1000 !== 0)
      throw new Error("[ERROR] 구입금액은 1,000원 단위로 작성해주세요");
  }
}

export default App;
