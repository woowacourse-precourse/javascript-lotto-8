import { Console } from "@woowacourse/mission-utils";
import InputView from "../src/view/InputView.js";

describe("InputView 재시도", () => {
  afterEach(() => jest.restoreAllMocks());

  test("구입 금액: 에러 후 재입력", async () => {
    const seq = ["999", "abc", "2000"];
    let i = 0;
    jest.spyOn(Console, "print").mockImplementation(() => {});
    jest
      .spyOn(Console, "readLineAsync")
      .mockImplementation(() => Promise.resolve(seq[i++]));
    const n = await InputView.readPurchaseAmount();
    expect(n).toBe(2000);
  });

  test("보너스 번호: 에러 후 재입력", async () => {
    const seq = ["0", "1"];
    let i = 0;
    jest.spyOn(Console, "print").mockImplementation(() => {});
    jest
      .spyOn(Console, "readLineAsync")
      .mockImplementation(() => Promise.resolve(seq[i++]));
    const b = await InputView.readBonusNumber(new Set([2, 3, 4, 5, 6, 7]));
    expect(b).toBe(1);
  });
});
