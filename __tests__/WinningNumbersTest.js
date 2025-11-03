import Validator from "../src/util/Validator";

describe("당첨 번호 검증 테스트", () => {
  test("개수가 6개가 아니면 예외가 발생한다.", () => {
    expect(() =>
      Validator.validateWinningNumbers([1, 2, 3, 4, 5, 6, 7])
    ).toThrow("[ERROR]");
    expect(() => Validator.validateWinningNumbers([1, 2, 3, 4, 5])).toThrow(
      "[ERROR]"
    );
  });

  test("중복이 있으면 예외가 발생한다.", () => {
    expect(() => Validator.validateWinningNumbers([1, 2, 3, 4, 5, 5])).toThrow(
      "[ERROR]"
    );
  });

  test("숫자가 아니면 예외가 발생한다.", () => {
    // 문자열 'a' 포함
    expect(() =>
      Validator.validateWinningNumbers(["a", 2, 3, 4, 5, 6])
    ).toThrow("[ERROR]");
    // NaN 직접 포함
    expect(() =>
      Validator.validateWinningNumbers([NaN, 2, 3, 4, 5, 6])
    ).toThrow("[ERROR]");
  });

  test("1 ~ 45 범위를 벗어나면 예외가 발생한다.", () => {
    expect(() => Validator.validateWinningNumbers([0, 2, 3, 4, 5, 6])).toThrow(
      "[ERROR]"
    );
    expect(() => Validator.validateWinningNumbers([1, 2, 3, 4, 5, 46])).toThrow(
      "[ERROR]"
    );
  });
});
