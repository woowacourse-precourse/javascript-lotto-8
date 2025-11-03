import WinningNumberValidator from "../src/WinningNumberValidator.js";

describe("당첨 번호 검증", () => {
  test("정상 입력: 쉼표로 구분된 6개의 숫자", () => {
    expect(WinningNumberValidator.validate("1,2,3,4,5,6")).toEqual([
      1, 2, 3, 4, 5, 6,
    ]);
  });

  test("숫자가 아닌 값이 포함되면 예외 발생", () => {
    expect(() => WinningNumberValidator.validate("1,2,3,4,5,a")).toThrow(
      "[ERROR]"
    );
  });

  test("6개가 아닌 경우 예외 발생", () => {
    expect(() => WinningNumberValidator.validate("1,2,3,4,5")).toThrow(
      "[ERROR]"
    );
  });

  test("중복된 숫자가 있으면 예외 발생", () => {
    expect(() => WinningNumberValidator.validate("1,2,3,4,5,5")).toThrow(
      "[ERROR]"
    );
  });

  test("범위를 벗어난 숫자가 있으면 예외 발생", () => {
    expect(() => WinningNumberValidator.validate("0,2,3,4,5,6")).toThrow(
      "[ERROR]"
    );
    expect(() => WinningNumberValidator.validate("1,2,3,4,5,46")).toThrow(
      "[ERROR]"
    );
  });
});
