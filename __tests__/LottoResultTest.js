import LottoResult from "../src/LottoResult.js";
import Lotto from "../src/Lotto.js";
import WinningNum from "../src/WinningNum.js";

describe("로또 결과 클래스 테스트", () => {
  let winningNum;
  beforeEach(() => {
    winningNum = new WinningNum([1, 2, 3, 4, 5, 6]);
    winningNum.setBonusNum(7);
  });

  test("모든 로또가 꽝일 경우, 당첨 개수는 모두 0이고 총상금도 0임.", () => {
    const lottos = [
      new Lotto([10, 11, 12, 13, 14, 15]),
      new Lotto([16, 17, 18, 19, 20, 21]),
    ];

    const result = new LottoResult(lottos, winningNum);

    expect(result.getWinningCnt()).toEqual([0, 0, 0, 0, 0]);
    expect(result.getTotalPrice()).toBe(0);
  });

  test("다양한 등수가 1개씩 섞여있는 경우를 정확히 계산", () => {
    const lottos = [
      new Lotto([1, 2, 3, 10, 11, 12]),
      new Lotto([1, 2, 3, 4, 10, 11]),
      new Lotto([1, 2, 3, 4, 5, 10]),
      new Lotto([1, 2, 3, 4, 5, 7]),
      new Lotto([1, 2, 3, 4, 5, 6]),
      new Lotto([30, 31, 32, 33, 34, 35]),
    ];

    const result = new LottoResult(lottos, winningNum);

    expect(result.getWinningCnt()).toEqual([1, 1, 1, 1, 1]);
    expect(result.getTotalPrice()).toBe(2031555000);
  });
});
