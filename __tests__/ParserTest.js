import Parser from "../src/Parser.js";

describe("Parser 클래스 테스트", () => {
  describe("parsePurchaseAmount 정적 메서드 테스트", () => {
    test("구매 금액을 나타내는 숫자형 문자열을 입력받아, 숫자로 반환한다.", () => {
      const input = "5000";
      const expectedOutput = 5000;

      const result = Parser.parsePurchaseAmount(input);

      expect(result).toBe(expectedOutput);
    });

    test("숫자가 아닌 문자를 입력받은 경우 에러를 던진다.", () => {
      const input = "오천원";

      expect(() => {
        Parser.parsePurchaseAmount(input);
      }).toThrow("[ERROR] 구매 금액은 숫자형 문자열이어야 합니다.");
    });

    describe("1000원 단위가 아닌 금액을 입력받은 경우 에러를 던진다.", () => {
      const cases = ["5500", "1234", "999"];

      test.each(cases)("입력이 %s인 경우 에러를 던진다.", (input) => {
        expect(() => {
          Parser.parsePurchaseAmount(input);
        }).toThrow("[ERROR] 구매 금액은 1000원 단위여야 합니다.");
      });
    });
  });

  describe("parseWinningNumbers 정적 메서드 테스트", () => {
    test("숫자와 쉼표로 이루어진 문자열을 입력받아, 숫자 배열로 반환한다.", () => {
      const input = "1,2,3,4,5,6";
      const expectedOutput = [1, 2, 3, 4, 5, 6];

      const result = Parser.parseWinningNumbers(input);

      expect(result).toEqual(expectedOutput);
    });

    describe("숫자와 쉼표가 아닌 다른 문자가 들어간 경우 에러를 던진다.", () => {
      const cases = [
        "1,2,삼,4,5,6",
        "1,2,:3,4,5,@6",
        "one,two,three,four,five,six",
        "하나,둘,삼,넷,오,여섯",
      ];
      test.each(cases)("입력이 %s인 경우 에러를 던진다.", (input) => {
        expect(() => {
          Parser.parseWinningNumbers(input);
        }).toThrow(
          "[ERROR] 당첨 번호는 숫자와 쉼표(,)로만 이루어진 문자열이어야 합니다.",
        );
      });
    });

    describe("받은 숫자의 크기가 1~45 범위를 벗어나는 경우 에러를 던진다.", () => {
      const cases = ["0,2,3,4,5,6", "1,2,3,4,5,46", "-1,2,3,4,5,6"];

      test.each(cases)("입력이 %s인 경우 에러를 던진다.", (input) => {
        expect(() => {
          Parser.parseWinningNumbers(input);
        }).toThrow("[ERROR] 당첨 번호는 1~45 범위 내의 숫자여야 합니다.");
      });
    });

    describe("받은 숫자가 6개가 아닌 경우 에러를 던진다.", () => {
      const cases = ["1,2,3,4,5", ",1,2,3,4,5,6,7"];

      test.each(cases)(
        "받은 숫자가 6개가 아닌 경우 에러를 던진다.",
        (input) => {
          expect(() => {
            Parser.parseWinningNumbers(input);
          }).toThrow("[ERROR] 당첨 번호는 6개의 숫자여야 합니다.");
        },
      );
    });
  });

  describe("parseBonusNumber 정적 메서드 테스트", () => {
    test("숫자형 문자를 입력받아 숫자로 반환한다.", () => {
      const input = "7";
      const expectedOutput = 7;

      const result = Parser.parseBonusNumber(input);

      expect(result).toBe(expectedOutput);
    });
    test("숫자가 아닌 문자를 입력받은 경우 에러를 던진다.", () => {
      const input = "하나";

      expect(() => {
        Parser.parseBonusNumber(input);
      }).toThrow("[ERROR] 보너스 번호는 숫자형 문자열이어야 합니다.");
    });
    describe("1~45 범위를 벗어나는 숫자를 입력받은 경우 에러를 던진다.", () => {
      const cases = ["0", "46", "-5"];

      test.each(cases)("입력이 %s인 경우 에러를 던진다.", (input) => {
        expect(() => {
          Parser.parseBonusNumber(input);
        }).toThrow("[ERROR] 보너스 번호는 1~45 범위 내의 숫자여야 합니다.");
      });
    });
  });
});
