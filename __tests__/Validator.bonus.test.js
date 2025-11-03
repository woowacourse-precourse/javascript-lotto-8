import Validator from "../src/Validator.js";

describe("Validator - BonusNumberInput 테스트", () => {
  const winning = [1, 2, 3, 4, 5, 6];

  test("비어있음 예외", () => {
    expect(() => Validator.validBonusNumberInput(" ", winning)).toThrow(
      "[ERROR]"
    );
  });

  test("쉼표 포함 예외", () => {
    expect(() => Validator.validBonusNumberInput("7,8", winning)).toThrow(
      "[ERROR]"
    );
  });

  test("숫자/정수/범위 예외", () => {
    expect(() => Validator.validBonusNumberInput("abc", winning)).toThrow(
      "[ERROR]"
    );
    expect(() => Validator.validBonusNumberInput("7.8", winning)).toThrow(
      "[ERROR]"
    );
    expect(() => Validator.validBonusNumberInput("0", winning)).toThrow(
      "[ERROR]"
    );
    expect(() => Validator.validBonusNumberInput("46", winning)).toThrow(
      "[ERROR]"
    );
  });

  test("당첨번호와 중복 예외", () => {
    expect(() => Validator.validBonusNumberInput("6", winning)).toThrow(
      "[ERROR]"
    );
  });

  test("정상 입력 -> number 반환", () => {
    expect(Validator.validBonusNumberInput("7", winning)).toBe(7);
  });
});
