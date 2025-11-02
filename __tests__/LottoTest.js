import App from "../src/App";
import {
  BONUS_ERRORS,
  LOTTO_ERRORS,
  PRICE_ERRORS,
  WIN_NUMS_ERRORS,
} from "../src/errorMessages.js";
import {
  parseBonusNum,
  parsePrice,
  parseWinNums,
} from "../src/InputValidator.js";
import Lotto from "../src/Lotto.js";

describe("로또 클래스 테스트", () => {
  test("로또 번호의 개수가 6개가 넘어가면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 6, 7]);
    }).toThrow("[ERROR] " + LOTTO_ERRORS.LENGTH);
  });

  test("로또 번호에 중복된 숫자가 있으면 예외가 발생한다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 5]);
    }).toThrow("[ERROR] " + LOTTO_ERRORS.DUPLICATE);
  });

  test("로또 번호의 범위는 1~45이다.", () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 46]);
    }).toThrow("[ERROR] " + LOTTO_ERRORS.RANGE);
  });

  test("정상적인 로또 번호를 입력하면 객체가 정상 생성된다.", () => {
    const numbers = [1, 2, 3, 4, 5, 6];
    const lotto = new Lotto(numbers);
    expect(lotto.getNumbers()).toEqual(numbers);
  });
});

describe("구매 금액 테스트", () => {
  test("구매 금액이 1,000원 단위가 아니면 예외가 발생한다.", () => {
    expect(() => {
      parsePrice("12345");
    }).toThrow("[ERROR] " + PRICE_ERRORS.DIVIDE);
  });

  test("구입 금액이 양의 정수가 아니면 예외가 발생한다.", () => {
    expect(() => {
      parsePrice("-15000");
    }).toThrow("[ERROR] " + PRICE_ERRORS.POSITIVE);
  });

  test("구매 금액이 숫자가 아니면 예외가 발생한다.", () => {
    expect(() => {
      parsePrice("1200a");
    }).toThrow("[ERROR] " + PRICE_ERRORS.NUMBER);
  });

  test("정상적인 구매 금액이면 예외가 발생하지 않는다.", () => {
    expect(() => parsePrice("1000")).not.toThrow();
    expect(() => parsePrice("15000")).not.toThrow();
  });
});

describe("당첨 번호 테스트", () => {
  test("당첨 번호에 중복된 숫자가 있으면 예외가 발생한다.", () => {
    expect(() => {
      parseWinNums("1, 2, 3, 4, 5, 5");
    }).toThrow("[ERROR] " + WIN_NUMS_ERRORS.DUPLICATE);
  });

  test("당첨 번호의 범위는 1~45이다.", () => {
    expect(() => {
      parseWinNums("1, 2, 3, 4, 5, 46");
    }).toThrow("[ERROR] " + WIN_NUMS_ERRORS.RANGE);
  });

  test("당첨 번호는 쉼표로 구분하지 않으면 예외가 발생한다.", () => {
    expect(() => {
      parseWinNums("1, 2, 3, 4, 5 6");
    }).toThrow("[ERROR] " + WIN_NUMS_ERRORS.SPLIT);
  });

  test("당첨 번호에 빈 값이 있으면 예외가 발생한다.", () => {
    expect(() => {
      parseWinNums("1, 2, 3, 4, , ");
    }).toThrow("[ERROR] " + WIN_NUMS_ERRORS.EMPTY);
    expect(() => {
      parseWinNums(" ");
    }).toThrow("[ERROR] " + WIN_NUMS_ERRORS.EMPTY);
  });

  test("당첨 번호는 숫자가 아니면 예외를 발생한다.", () => {
    expect(() => {
      parseWinNums("1, 2, 3, 4, a, b");
    }).toThrow("[ERROR] " + WIN_NUMS_ERRORS.NUMBER);
  });

  test("정상적인 당첨 번호를 입력하면 정상으로 작동한다.", () => {
    const input = "1, 2, 3, 4, 5, 6";
    const result = parseWinNums(input);
    expect(result).toEqual([1, 2, 3, 4, 5, 6]);
  });
});

describe("보너스 번호 테스트", () => {
  const winNums = parseWinNums("1, 2, 3, 4, 5, 6");

  test("보너스 번호에 당첨 번호와 중복된 숫자가 있으면 예외가 발생한다.", () => {
    expect(() => parseBonusNum("5", winNums)).toThrow(
      "[ERROR] " + BONUS_ERRORS.DUPLICATE
    );
  });

  test("보너스 번호의 범위는 1~45이다.", () => {
    expect(() => {
      parseBonusNum("46", winNums);
    }).toThrow("[ERROR] " + BONUS_ERRORS.RANGE);
  });

  test("보너스 번호가 숫자가 아니면 예외가 발생한다.", () => {
    expect(() => {
      parseBonusNum("1a", winNums);
    }).toThrow("[ERROR] " + BONUS_ERRORS.NUMBER);
  });

  test("정상적인 보너스 번호면 예외가 발생하지 않는다.", () => {
    expect(() => parseBonusNum("7", winNums)).not.toThrow();
    expect(() => parseBonusNum("45", winNums)).not.toThrow();
  });
});

describe("로또 당첨 결과 계산 테스트", () => {
  let app;

  beforeEach(() => {
    app = new App();
  });

  describe("로또 당첨 결과 계산 테스트", () => {
    let app;
    const winStandardTemplate = [
      { match: 3, bonus: false, prize: 5000, count: 0 },
      { match: 4, bonus: false, prize: 50000, count: 0 },
      { match: 5, bonus: false, prize: 1500000, count: 0 },
      { match: 5, bonus: true, prize: 30000000, count: 0 },
      { match: 6, bonus: false, prize: 2000000000, count: 0 },
    ];

    beforeEach(() => {
      app = new App();
    });

    const testCases = [
      {
        numbers: [1, 2, 3, 7, 8, 9],
        winNums: [10, 11, 13, 14, 15, 16],
        bonus: 13,
        expectedIndex: null,
        expectedPrize: 0,
        desc: "보너스만 일치 시 당첨 안됨",
      },
      {
        numbers: [1, 2, 3, 7, 8, 9],
        winNums: [10, 11, 12, 14, 15, 16],
        bonus: 13,
        expectedIndex: null,
        expectedPrize: 0,
        desc: "0개 일치 시 당첨 안됨",
      },
      {
        numbers: [1, 2, 3, 7, 8, 9],
        winNums: [1, 11, 12, 14, 15, 16],
        bonus: 13,
        expectedIndex: null,
        expectedPrize: 0,
        desc: "1개 일치 시 당첨 안됨",
      },
      {
        numbers: [1, 2, 3, 7, 8, 9],
        winNums: [1, 2, 12, 14, 15, 16],
        bonus: 13,
        expectedIndex: null,
        expectedPrize: 0,
        desc: "2개 일치 시 당첨 안됨",
      },
      {
        numbers: [1, 2, 3, 7, 8, 9],
        winNums: [1, 2, 3, 14, 15, 16],
        bonus: 13,
        expectedIndex: 0,
        expectedPrize: 5000,
        desc: "3개 일치 시 5,000원 당첨",
      },
      {
        numbers: [1, 2, 3, 7, 8, 9],
        winNums: [1, 2, 3, 7, 15, 16],
        bonus: 13,
        expectedIndex: 1,
        expectedPrize: 50000,
        desc: "4개 일치 시 50,000원 당첨",
      },
      {
        numbers: [1, 2, 3, 7, 8, 9],
        winNums: [1, 2, 3, 7, 8, 16],
        bonus: 13,
        expectedIndex: 2,
        expectedPrize: 1500000,
        desc: "5개 일치 시 1,500,000원 당첨",
      },
      {
        numbers: [1, 2, 3, 4, 5, 7],
        winNums: [1, 2, 3, 4, 5, 6],
        bonus: 7,
        expectedIndex: 3,
        expectedPrize: 30000000,
        desc: "5개 + 보너스 일치 시 30,000,000원 당첨",
      },
      {
        numbers: [1, 2, 3, 4, 5, 6],
        winNums: [1, 2, 3, 4, 5, 6],
        bonus: 7,
        expectedIndex: 4,
        expectedPrize: 2000000000,
        desc: "6개 일치 시 2,000,000,000원 당첨",
      },
    ];

    testCases.forEach(
      ({ numbers, winNums, bonus, expectedIndex, expectedPrize, desc }) => {
        test(desc, () => {
          const lottos = [new Lotto(numbers)];
          const winStandard = winStandardTemplate.map((rule) => ({ ...rule })); // 복제
          const result = app.countMatchedNumbers(
            lottos,
            winNums,
            bonus,
            winStandard
          );

          winStandard.forEach((rule, idx) => {
            if (idx === expectedIndex) {
              expect(rule.count).toBe(1);
            } else {
              expect(rule.count).toBe(0);
            }
          });
          expect(result.totalPrize).toBe(expectedPrize);
        });
      }
    );
  });
});