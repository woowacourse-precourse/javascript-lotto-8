import InputHandler from "../src/InputHandler.js";

describe("InputHandler 단위 테스트", () => {
  let inputHandler;

  beforeEach(() => {
    inputHandler = new InputHandler();
  });

  describe("parsePurchaseAmount", () => {
    test("숫자 문자열을 숫자로 변환한다.", () => {
      const result = inputHandler.parsePurchaseAmount("1000");
      expect(result).toBe(1000);
    });

    test("숫자가 아닌 값이면 예외가 발생한다.", () => {
      expect(() => {
        inputHandler.parsePurchaseAmount("abc");
      }).toThrow("[ERROR]");
    });
  });

  describe("parseWinningNumbers", () => {
    test("쉼표로 구분된 숫자 문자열을 숫자 배열로 변환한다.", () => {
      const result = inputHandler.parseWinningNumbers("1,2,3,4,5,6");
      expect(result).toEqual([1, 2, 3, 4, 5, 6]);
    });

    test("공백이 포함된 입력도 처리한다.", () => {
      const result = inputHandler.parseWinningNumbers("1, 2, 3, 4, 5, 6");
      expect(result).toEqual([1, 2, 3, 4, 5, 6]);
    });

    test("숫자가 아닌 값이 포함되면 예외가 발생한다.", () => {
      expect(() => {
        inputHandler.parseWinningNumbers("1,2,abc,4,5,6");
      }).toThrow("[ERROR]");
    });
  });

  describe("parseBonusNumber", () => {
    test("숫자 문자열을 숫자로 변환한다.", () => {
      const result = inputHandler.parseBonusNumber("7");
      expect(result).toBe(7);
    });

    test("공백이 포함된 입력도 처리한다.", () => {
      const result = inputHandler.parseBonusNumber(" 7 ");
      expect(result).toBe(7);
    });

    test("숫자가 아닌 값이면 예외가 발생한다.", () => {
      expect(() => {
        inputHandler.parseBonusNumber("abc");
      }).toThrow("[ERROR]");
    });
  });
});

