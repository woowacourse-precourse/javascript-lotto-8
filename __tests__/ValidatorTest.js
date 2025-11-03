import {
  PurchaseAmountValidator,
  LottoNumbersValidator,
  BonusNumberValidator,
} from "../src/utils/index.js";
import { ERRORS } from "../src/constants/errors.js";

describe("Validator 테스트", () => {
  describe("PurchaseAmountValidator", () => {
    test("공백인 경우 예외가 발생한다", () => {
      const validator = new PurchaseAmountValidator();
      expect(() => {
        validator.validatePurchaseAmount("");
      }).toThrow(ERRORS.PURCHASE_AMOUNT_FORMAT);
    });

    test("숫자가 아닌 경우 예외가 발생한다", () => {
      const validator = new PurchaseAmountValidator();
      expect(() => {
        validator.validatePurchaseAmount("abc");
      }).toThrow(ERRORS.PURCHASE_AMOUNT_FORMAT);
    });

    test("음수인 경우 예외가 발생한다", () => {
      const validator = new PurchaseAmountValidator();
      expect(() => {
        validator.validatePurchaseAmount("-1000");
      }).toThrow(ERRORS.PURCHASE_AMOUNT_FORMAT);
    });

    test("0인 경우 예외가 발생한다", () => {
      const validator = new PurchaseAmountValidator();
      expect(() => {
        validator.validatePurchaseAmount("0");
      }).toThrow(ERRORS.PURCHASE_AMOUNT_FORMAT);
    });

    test("1000원 단위로 나누어떨어지지 않으면 예외가 발생한다", () => {
      const validator = new PurchaseAmountValidator();
      expect(() => {
        validator.validatePurchaseAmount("1500");
      }).toThrow(ERRORS.PURCHASE_AMOUNT_UNIT);
    });
  });

  describe("LottoNumbersValidator", () => {
    test("로또 번호의 개수가 6개가 아니면 예외가 발생한다", () => {
      const validator = new LottoNumbersValidator();
      expect(() => {
        validator.validateLottoNumbers([1, 2, 3, 4, 5]);
      }).toThrow(ERRORS.WINNING_NUMBER_COUNT);
    });

    test("로또 번호에 중복된 숫자가 있으면 예외가 발생한다", () => {
      const validator = new LottoNumbersValidator();
      expect(() => {
        validator.validateLottoNumbers([1, 2, 3, 4, 5, 5]);
      }).toThrow(ERRORS.WINNING_NUMBER_DUPLICATE);
    });

    test("로또 번호가 범위를 벗어나면 예외가 발생한다", () => {
      const validator = new LottoNumbersValidator();
      expect(() => {
        validator.validateLottoNumbers([0, 1, 2, 3, 4, 5]);
      }).toThrow(ERRORS.WINNING_NUMBER_RANGE);

      expect(() => {
        validator.validateLottoNumbers([1, 2, 3, 4, 5, 46]);
      }).toThrow(ERRORS.WINNING_NUMBER_RANGE);
    });
  });

  describe("BonusNumberValidator", () => {
    test("공백인 경우 예외가 발생한다", () => {
      const validator = new BonusNumberValidator();
      expect(() => {
        validator.validateBonusNumber("", [1, 2, 3, 4, 5, 6]);
      }).toThrow(ERRORS.BONUS_NUMBER_FORMAT);
    });

    test("숫자가 아닌 경우 예외가 발생한다", () => {
      const validator = new BonusNumberValidator();
      expect(() => {
        validator.validateBonusNumber("abc", [1, 2, 3, 4, 5, 6]);
      }).toThrow(ERRORS.BONUS_NUMBER_FORMAT);
    });

    test("양수가 아닌 경우 예외가 발생한다", () => {
      const validator = new BonusNumberValidator();
      expect(() => {
        validator.validateBonusNumber("7.5", [1, 2, 3, 4, 5, 6]);
      }).toThrow(ERRORS.BONUS_NUMBER_FORMAT);
    });

    test("범위를 벗어나면 예외가 발생한다", () => {
      const validator = new BonusNumberValidator();
      expect(() => {
        validator.validateBonusNumber("0", [1, 2, 3, 4, 5, 6]);
      }).toThrow(ERRORS.BONUS_NUMBER_RANGE);

      expect(() => {
        validator.validateBonusNumber("46", [1, 2, 3, 4, 5, 6]);
      }).toThrow(ERRORS.BONUS_NUMBER_RANGE);
    });

    test("당첨 번호와 중복되면 예외가 발생한다", () => {
      const validator = new BonusNumberValidator();
      expect(() => {
        validator.validateBonusNumber("6", [1, 2, 3, 4, 5, 6]);
      }).toThrow(ERRORS.BONUS_NUMBER_DUPLICATE);
    });
  });
});
