import Validator from "../src/util/Validator";

describe("validateBonusNumber", () => {
  test("숫자가 아니면 예외가 발생한다.", () => {
    expect(() => Validator.validateBonusNumber("abc")).toThrow("[ERROR]");
  });

  test("1 ~ 45 범위를 벗어나면 예외가 발생한다.", () => {
    expect(() => Validator.validateBonusNumber("0")).toThrow("[ERROR]");
    expect(() => Validator.validateBonusNumber("46")).toThrow("[ERROR]");
  });
});
