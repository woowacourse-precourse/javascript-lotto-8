class App {
  async run() {
    const PURCHASE_AMOUNT = await MissionUtils.Console.readLineAsync(
      "구입금액을 입력해 주세요."
    );
    if (PURCHASE_AMOUNT % 1000 != 0) {
      throw new Error("[ERROR] : 금액을 정확히 입력해야 합니다.");
    }
    }
}

export default App;
