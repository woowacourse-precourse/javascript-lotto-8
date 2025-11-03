import Validator from "../src/Validator.js";

describe("Validator - winningNumbersInput 테스트", () => {
  test("빈 항목 포함 예외", () => {
    expect(() => Validator.validWinningNumbersInput("1,2,,4,5,6")).toThrow(
      "[ERROR]"
    );
  });

  test("개수 6개 제외 예외", () => {
    expect(() => Validator.validWinningNumbersInput("1,2,3,4,5")).toThrow(
      "[ERROR]"
    );
    expect(() => Validator.validWinningNumbersInput("1,2,3,4,5,6,7")).toThrow(
      "[ERROR]"
    );
  });

  test("정수 외의 다른값 / 범위 벗어남 예외", () => {
    expect(() => Validator.validWinningNumbersInput("1,2,3,4,5,6.7")).toThrow(
      "[ERROR]"
    );
    expect(() => Validator.validWinningNumbersInput("0,2,3,4,5,6")).toThrow(
      "[ERROR]"
    );
    expect(() => Validator.validWinningNumbersInput("1,2,3,4,5,46")).toThrow(
      "[ERROR]"
    );
  });

  test("중복 제외 예외", () => {
    expect(() => Validator.validWinningNumbersInput("1,2,3,4,5,5")).toThrow(
      "[ERROR]"
    );
  });

  test("정상 입력 배열 반환", () => {
    expect(Validator.validWinningNumbersInput("1,2,3,4,5,6")).toEqual([
      1, 2, 3, 4, 5, 6,
    ]);
  });
});
