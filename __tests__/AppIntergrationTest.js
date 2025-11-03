import App from "../src/App.js";
import LottoView from "../src/view/LottoView.js";
import { jest } from '@jest/globals';

jest.mock("../src/view/LottoView.js");

describe("로또 통합 테스트", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("정상 흐름 테스트", async () => {
    LottoView.readPurchaseAmount.mockResolvedValue("3000"); 
    LottoView.readWinningNumbers.mockResolvedValue("1,2,3,4,5,6");
    LottoView.readBonusNumber.mockResolvedValue("7");

    const app = new App();
    await app.run();

    expect(LottoView.printLottos).toHaveBeenCalledTimes(1);
    expect(LottoView.printLottos).toHaveBeenCalledWith(
      expect.any(Array),
      3
    );

    expect(LottoView.printStatistics).toHaveBeenCalledTimes(1);

    expect(LottoView.printProfit).toHaveBeenCalledTimes(1);
  });

  test("잘못된 구매 금액 입력 시 재입력 요청", async () => {
    LottoView.readPurchaseAmount
      .mockResolvedValueOnce("2500") 
      .mockResolvedValueOnce("3000"); 
    LottoView.readWinningNumbers.mockResolvedValue("1,2,3,4,5,6");
    LottoView.readBonusNumber.mockResolvedValue("7");

    const app = new App();
    await app.run();

    // 예외 발생 후 재입력 로직 확인
    expect(LottoView.readPurchaseAmount).toHaveBeenCalledTimes(2);
    expect(LottoView.printError).toHaveBeenCalledWith(expect.any(Error));
  });
});
