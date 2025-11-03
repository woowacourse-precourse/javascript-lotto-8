import PurchaseValidator from "../src/PurchaseValidator.js";

describe("구입 금액 검증", () => {
  test("정상 입력: 1000 단위", () => {
    expect(PurchaseValidator.validate("3000")).toBe(3000);
  });

  test("숫자가 아닌 입력", () => {
    expect(() => PurchaseValidator.validate("abc")).toThrow(
      "[ERROR] 구입 금액은 숫자여야 합니다."
    );
  });

  test("0 이하 입력", () => {
    expect(() => PurchaseValidator.validate("0")).toThrow(
      "[ERROR] 구입 금액은 0보다 커야 합니다."
    );
  });

  test("1000원 단위가 아닌 입력", () => {
    expect(() => PurchaseValidator.validate("1500")).toThrow(
      "[ERROR] 구입 금액은 1,000원 단위여야 합니다."
    );
  });
});
