// __tests__/BonusNumberTest.js
import BonusNumber from "../src/domain/BonusNumber.js";
import { ERROR } from "../src/constants/error.js";

describe("BonusNumber 도메인 테스트", () => {
  const winningNumbers = [1,2,3,4,5,6];

  test("당첨 번호와 중복 시 예외 발생", () => {
    expect(() => new BonusNumber(3, winningNumbers)).toThrow(ERROR.DUPLICATED_BONUS);
  });

  test("1~45 범위 벗어난 번호 예외 발생", () => {
    expect(() => new BonusNumber(0, winningNumbers)).toThrow(ERROR.INVALID_NUMBER_RANGE);
    expect(() => new BonusNumber(46, winningNumbers)).toThrow(ERROR.INVALID_NUMBER_RANGE);
  });

  test("숫자가 아닌 값 입력 시 예외 발생", () => {
    expect(() => new BonusNumber("a", winningNumbers)).toThrow(ERROR.NOT_A_NUMBER);
  });

  test("정상 입력 시 올바르게 저장", () => {
    const bn = new BonusNumber(7, winningNumbers);
    expect(bn.value).toBe(7);
  });
});
