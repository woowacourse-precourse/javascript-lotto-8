import { Console } from "@woowacourse/mission-utils";
import Validator from "../../src/validator/Validator.js";
import { ErrorMessage } from "../../src/error/ErrorMessage.js";

jest.mock("@woowacourse/mission-utils", () => ({
  Console: { print: jest.fn() },
}));

describe("Validator 테스트", () => {
  let validator;

  beforeEach(() => {
    validator = new Validator();
    jest.clearAllMocks();
  });

  describe("validateWinNumbers()", () => {
    test("✅ 유효한 당첨 번호 (1~45, 6개, 중복 없음) → 예외 없음", () => {
      expect(() => validator.validateWinNumbers("1, 2, 3, 4, 5, 6")).not.toThrow();
    });

    test("❌ 숫자가 6개가 아닐 때 → 에러 발생", () => {
      expect(() => validator.validateWinNumbers("1, 2, 3, 4, 5")).toThrow(ErrorMessage.winNumbersInvalidateError);
      expect(Console.print).toHaveBeenCalledWith(ErrorMessage.winNumbersInvalidateError);
    });

    test("❌ 1~45 범위를 벗어난 숫자가 있을 때 → 에러 발생", () => {
      expect(() => validator.validateWinNumbers("1, 2, 3, 4, 5, 99")).toThrow(ErrorMessage.winNumbersInvalidateError);
      expect(Console.print).toHaveBeenCalledWith(ErrorMessage.winNumbersInvalidateError);
    });

    test("❌ 숫자가 아닌 값이 포함될 때 → 에러 발생", () => {
      expect(() => validator.validateWinNumbers("1, 2, a, 4, 5, 6")).toThrow(ErrorMessage.winNumbersInvalidateError);
      expect(Console.print).toHaveBeenCalledWith(ErrorMessage.winNumbersInvalidateError);
    });

    test("❌ 중복된 숫자가 있을 때 → 에러 발생", () => {
      expect(() => validator.validateWinNumbers("1, 2, 3, 3, 4, 5")).toThrow(ErrorMessage.winNumbersInvalidateError);
      expect(Console.print).toHaveBeenCalledWith(ErrorMessage.winNumbersInvalidateError);
    });
  });

  describe("validateBonusNumber()", () => {
    test("✅ 유효한 보너스 번호 (1~45) → 예외 없음", () => {
      const winNumbers = [1, 2, 3, 4, 5, 6];
      expect(() => validator.validateBonusNumber(15, winNumbers)).not.toThrow();
    });

    test("❌ 1 미만일 때 → 에러 발생", () => {
      const winNumbers = [1, 2, 3, 4, 5, 6];
      expect(() => validator.validateBonusNumber(0, winNumbers)).toThrow(ErrorMessage.bonusNumberInvalidateError);
      expect(Console.print).toHaveBeenCalledWith(ErrorMessage.bonusNumberInvalidateError);
    });

    test("❌ 45 초과일 때 → 에러 발생", () => {
      const winNumbers = [1, 2, 3, 4, 5, 6];
      expect(() => validator.validateBonusNumber(46, winNumbers)).toThrow(ErrorMessage.bonusNumberInvalidateError);
      expect(Console.print).toHaveBeenCalledWith(ErrorMessage.bonusNumberInvalidateError);
    });

    test("❌ 중복일때 → 에러 발생", () => {
      const winNumbers = [1, 2, 3, 4, 5, 6];
      expect(() => validator.validateBonusNumber(6, winNumbers)).toThrow(ErrorMessage.bonusNumberInvalidateError);
      expect(Console.print).toHaveBeenCalledWith(ErrorMessage.bonusNumberInvalidateError);
    });
  });
});
