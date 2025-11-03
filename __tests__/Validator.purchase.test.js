import Validator from "../src/Validator.js";

describe("Validator - purchaseInput 테스트", () => {
  test("비어있으면 예외", () => {
    expect(() => Validator.validPurchaseInput(" ")).toThrow("[ERROR]");
  });

  test("숫자 제외 예외", () => {
    expect(() => Validator.validPurchaseInput("abc")).toThrow("[ERROR]");
  });

  test("정수 제외 예외", () => {
    expect(() => Validator.validPurchaseInput("1000.1")).toThrow("[ERROR]");
  });

  test("양수 제외 예외", () => {
    expect(() => Validator.validPurchaseInput("0")).toThrow("[ERROR]");
    expect(() => Validator.validPurchaseInput("-1000")).toThrow("[ERROR]");
  });

  test("1000원 단위 제외 예외", () => {
    expect(() => Validator.validPurchaseInput("1500")).toThrow("[ERROR]");
  });

  test("최소 금액(1000 미만) 예외", () => {
    expect(() => Validator.validPurchaseInput("900")).toThrow("[ERROR]");
  });

  test("정상 입력은 그대로 반환", () => {
    expect(Validator.validPurchaseInput("1000")).toBe(1000);
  });
});
