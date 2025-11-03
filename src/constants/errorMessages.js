const ERROR_PREFIX = '[ERROR]';

const ERROR_MESSAGES = Object.freeze({
  PURCHASE_AMOUNT_INPUT_EMPTY: `${ERROR_PREFIX} 구입 금액을 입력해 주세요.`,
  PURCHASE_AMOUNT_INPUT_NOT_NUMERIC: `${ERROR_PREFIX} 구입 금액은 숫자여야 합니다.`,
  PURCHASE_AMOUNT_TOO_SMALL: `${ERROR_PREFIX} 구입 금액은 1,000원 이상 입력해야 합니다.`,
  PURCHASE_AMOUNT_NOT_DIVISIBLE: `${ERROR_PREFIX} 구입 금액은 1,000원 단위로 입력해야 합니다.`,
  WINNING_LOTTO_NUMBERS_INPUT_EMPTY: `${ERROR_PREFIX} 당첨 번호를 입력해 주세요.`,
  WINNING_LOTTO_NUMBERS_INPUT_INVALID: `${ERROR_PREFIX} 당첨 번호는 숫자와 쉼표로 구분된 올바른 형식으로 입력해야 합니다.`,
  LOTTO_NUMBERS_INVALID_LENGTH: `${ERROR_PREFIX} 로또 번호는 6개여야 합니다.`,
  LOTTO_NUMBERS_DUPLICATED: `${ERROR_PREFIX} 로또 번호는 서로 중복될 수 없습니다.`,
  LOTTO_NUMBERS_OUT_OF_RANGE: `${ERROR_PREFIX} 로또 번호는 1과 45 사이의 정수여야 합니다.`,
  BONUS_NUMBER_INPUT_EMPTY: `${ERROR_PREFIX} 보너스 번호를 입력해 주세요.`,
  BONUS_NUMBER_INPUT_NOT_NUMERIC: `${ERROR_PREFIX} 보너스 번호는 숫자여야 합니다.`,
  BONUS_NUMBER_DUPLICATED: `${ERROR_PREFIX} 보너스 번호는 당첨 번호와 중복될 수 없습니다.`,
  BONUS_NUMBER_OUT_OF_RANGE: `${ERROR_PREFIX} 보너스 번호는 1과 45 사이의 정수여야 합니다.`,
});

export default ERROR_MESSAGES;
