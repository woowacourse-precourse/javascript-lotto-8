import Validator from "../src/Validator.js";

describe("Validator 단위 테스트", () => {
  describe("validateNumberFormat", () => {
    test("숫자가 아닌 값이면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateNumberFormat(NaN, "[ERROR] 숫자가 아닙니다.");
      }).toThrow("[ERROR]");
    });
  });

  describe("validateLottoNumberRange", () => {
    test("1보다 작으면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateLottoNumberRange(0, "[ERROR] 범위를 벗어났습니다.");
      }).toThrow("[ERROR]");
    });

    test("45보다 크면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateLottoNumberRange(46, "[ERROR] 범위를 벗어났습니다.");
      }).toThrow("[ERROR]");
    });
  });

  describe("validatePurchaseAmount", () => {
    test("1,000원 미만이면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validatePurchaseAmount(999);
      }).toThrow("[ERROR]");
    });

    test("1,000원 단위가 아니면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validatePurchaseAmount(1500);
      }).toThrow("[ERROR]");
    });
  });

  describe("validateWinningNumbersCount", () => {
    test("6개가 아니면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateWinningNumbersCount([1, 2, 3, 4, 5]);
      }).toThrow("[ERROR]");
    });
  });

  describe("validateWinningNumbersRange", () => {
    test("범위를 벗어난 번호가 있으면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateWinningNumbersRange([0, 1, 2, 3, 4, 5]);
      }).toThrow("[ERROR]");
    });

    test("46 이상의 번호가 있으면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateWinningNumbersRange([1, 2, 3, 4, 5, 46]);
      }).toThrow("[ERROR]");
    });
  });

  describe("validateWinningNumbersDuplicate", () => {
    test("중복된 번호가 있으면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateWinningNumbersDuplicate([1, 2, 3, 4, 5, 5]);
      }).toThrow("[ERROR]");
    });
  });

  describe("validateWinningNumbers", () => {
    test("6개가 아니면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateWinningNumbers([1, 2, 3, 4, 5]);
      }).toThrow("[ERROR]");
    });

    test("범위를 벗어난 번호가 있으면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateWinningNumbers([0, 1, 2, 3, 4, 5]);
      }).toThrow("[ERROR]");
    });

    test("중복된 번호가 있으면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateWinningNumbers([1, 2, 3, 4, 5, 5]);
      }).toThrow("[ERROR]");
    });
  });

  describe("validateBonusNumberRange", () => {
    test("1부터 45 범위를 벗어나면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateBonusNumberRange(0);
      }).toThrow("[ERROR]");
    });

    test("46 이상이면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateBonusNumberRange(46);
      }).toThrow("[ERROR]");
    });
  });

  describe("validateBonusNumberDuplicate", () => {
    test("당첨 번호와 중복되면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateBonusNumberDuplicate(6, [1, 2, 3, 4, 5, 6]);
      }).toThrow("[ERROR]");
    });
  });

  describe("validateBonusNumber", () => {
    test("범위를 벗어나면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateBonusNumber(0, [1, 2, 3, 4, 5, 6]);
      }).toThrow("[ERROR]");
    });

    test("당첨 번호와 중복되면 예외가 발생한다.", () => {
      expect(() => {
        Validator.validateBonusNumber(6, [1, 2, 3, 4, 5, 6]);
      }).toThrow("[ERROR]");
    });
  });
});

