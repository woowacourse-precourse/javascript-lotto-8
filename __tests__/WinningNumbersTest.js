import WinningNumbers from "../src/domain/WinningNumbers.js";
import { ERROR } from "../src/constants/error.js";

describe("WinningNumbers 도메인 테스트", () => {
  test("6개 미만/초과 입력 시 예외 발생", () => {
    expect(() => new WinningNumbers([1, 2, 3])).toThrow(ERROR.INVALID_WINNING_COUNT);
    expect(() => new WinningNumbers([1,2,3,4,5,6,7])).toThrow(ERROR.INVALID_WINNING_COUNT);
  });

  test("중복 번호 입력 시 예외 발생", () => {
    expect(() => new WinningNumbers([1,1,2,3,4,5])).toThrow(ERROR.DUPLICATED_NUMBER);
  });

  test("1~45 범위 벗어난 번호 입력 시 예외 발생", () => {
    expect(() => new WinningNumbers([0,2,3,4,5,6])).toThrow(ERROR.INVALID_NUMBER_RANGE);
    expect(() => new WinningNumbers([1,2,3,4,5,46])).toThrow(ERROR.INVALID_NUMBER_RANGE);
  });

  test("숫자가 아닌 값 입력 시 예외 발생", () => {
    expect(() => new WinningNumbers([1,2,3,4,5,"a"])).toThrow(ERROR.NOT_A_NUMBER);
  });

  test("정상 입력 시 올바르게 저장", () => {
    const wn = new WinningNumbers([1,2,3,4,5,6]);
    expect(wn.getNumbers()).toEqual([1,2,3,4,5,6]);
  });
});
