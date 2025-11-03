import Validator from "../src/util/Validator";

describe("구입 금액 검증 테스트", () => {
  test("숫자가 아니면 예외가 발생한다.", () => {
    expect(() => Validator.validatePurchaseAmount("abc")).toThrow("[ERROR]");
  });

  test("0 이하면 예외가 발생한다.", () => {
    expect(() => Validator.validatePurchaseAmount("0")).toThrow("[ERROR]");
    expect(() => Validator.validatePurchaseAmount("-1000")).toThrow("[ERROR]");
  });

  test("1000 단위가 아니면 예외가 발생한다.", () => {
    expect(() => Validator.validatePurchaseAmount("1500")).toThrow("[ERROR]");
    expect(() => Validator.validatePurchaseAmount("2999")).toThrow("[ERROR]");
  });
});
