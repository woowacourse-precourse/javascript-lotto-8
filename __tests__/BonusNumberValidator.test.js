import BonusNumberValidator from "../src/BonusNumberValidator.js";

describe("보너스 번호 검증", () => {
  const winningNumbers = [1, 2, 3, 4, 5, 6];

  test("정상 입력", () => {
    expect(BonusNumberValidator.validate("7", winningNumbers)).toBe(7);
  });

  test("숫자가 아닌 입력", () => {
    expect(() => BonusNumberValidator.validate("a", winningNumbers)).toThrow(
      "[ERROR]"
    );
  });

  test("범위를 벗어난 입력", () => {
    expect(() => BonusNumberValidator.validate("0", winningNumbers)).toThrow(
      "[ERROR]"
    );
    expect(() => BonusNumberValidator.validate("46", winningNumbers)).toThrow(
      "[ERROR]"
    );
  });

  test("당첨 번호와 중복되면 예외 발생", () => {
    expect(() => BonusNumberValidator.validate("3", winningNumbers)).toThrow(
      "[ERROR]"
    );
  });
});
