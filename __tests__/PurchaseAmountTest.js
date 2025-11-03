import PurchaseAmount from "../src/domain/PurchaseAmount.js";
import { ERROR } from "../src/constants/error.js";

describe("PurchaseAmount 도메인 테스트", () => {
  test("1000원 단위가 아니면 예외 발생", () => {
    expect(() => new PurchaseAmount(2500)).toThrow(ERROR.INVALID_AMOUNT);
  });

  test("숫자가 아니면 예외 발생", () => {
    expect(() => new PurchaseAmount("abc")).toThrow(ERROR.NOT_A_NUMBER);
  });

  test("음수 입력 시 예외 발생", () => {
    expect(() => new PurchaseAmount(-1000)).toThrow(ERROR.INVALID_AMOUNT);
  });

  test("정상 금액 입력 시 로또 개수 계산 정상", () => {
    const pa = new PurchaseAmount(8000);
    expect(pa.getLottoCount()).toBe(8);
  });
});
