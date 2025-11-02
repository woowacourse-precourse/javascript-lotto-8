import {
  BONUS_ERRORS,
  LOTTO_ERRORS,
  PRICE_ERRORS,
  WIN_NUMS_ERRORS,
} from "../src/errorMessages.js";
import { parseBonusNum, parsePrice, parseWinNums } from "../src/InputValidator.js";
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
