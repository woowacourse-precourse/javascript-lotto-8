import { LOTTO, IO_MESSAGES } from "./index.js";
import { formatAmount } from "../utils/index.js";

const ERRORS_PURCHASE_AMOUNT = {
  PURCHASE_AMOUNT_FORMAT: "[ERROR] 구입 금액은 양수의 숫자로만 입력해주세요.",
  PURCHASE_AMOUNT_UNIT: `[ERROR] 구입 금액은 ${formatAmount(
    LOTTO.PRICE
  )}원 단위로 입력해야 합니다.`,
};

const ERRORS_WINNING_NUMBER = {
  WINNING_NUMBER_FORMAT: "[ERROR] 당첨 번호는 양수의 숫자들로만 입력해주세요.",
  WINNING_NUMBER_COUNT: `[ERROR] 당첨 번호는 ${LOTTO.NUMBERS_COUNT}개여야 합니다. (${IO_MESSAGES.DELIMITER_WINNING_NUMBERS}로 구분)`,
  WINNING_NUMBER_RANGE: `[ERROR] 당첨 번호는 ${LOTTO.MIN_NUMBER}부터 ${LOTTO.MAX_NUMBER} 사이의 숫자여야 합니다.`,
  WINNING_NUMBER_DUPLICATE:
    "[ERROR] 당첨 번호에는 중복된 숫자가 있을 수 없습니다.",
};

const ERRORS_BONUS_NUMBER = {
  BONUS_NUMBER_FORMAT: "[ERROR] 보너스 번호는 양수의 숫자로만 입력해주세요.",
  BONUS_NUMBER_RANGE: `[ERROR] 보너스 번호는 ${LOTTO.MIN_NUMBER}부터 ${LOTTO.MAX_NUMBER} 사이의 숫자여야 합니다.`,
  BONUS_NUMBER_DUPLICATE:
    "[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.",
};

export const ERRORS = Object.freeze({
  ...ERRORS_PURCHASE_AMOUNT,
  ...ERRORS_WINNING_NUMBER,
  ...ERRORS_BONUS_NUMBER,
});
