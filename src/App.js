import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    // 사용자 입력 1
    const buyPrice = await Console.readLineAsync("구입금액을 입력해 주세요.");
    if (buyPrice % 1000 !== 0)
      throw new Error("[ERROR] 구입금액은 1,000원 단위로 작성해주세요");

    // 조건 처리 1
    const lottoPaper = buyPrice / 1000;
    await Console.print(`${lottoPaper}개를 구매했습니다.`);
    for (let i = 0; i < lottoPaper; i++) {
      let lottoNumArr = Random.pickUniqueNumbersInRange(1, 45, 6);
      lottoNumArr = lottoNumArr.sort((a, b) => a - b);
      await Console.print(`[${lottoNumArr}]`);
    }
  }
}

export default App;
