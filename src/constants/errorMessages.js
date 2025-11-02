const ERROR_MESSAGE = {
  // 구입 금액 관련
  INVALID_PURCHASE_AMOUNT_UNIT: "[ERROR] 구입 금액은 1,000원 단위여야 합니다.",
  INVALID_PURCHASE_AMOUNT_TYPE: "[ERROR] 구입 금액은 숫자여야 합니다.",
  EMPTY_PURCHASE_AMOUNT: "[ERROR] 구입 금액을 입력해주세요.",

  // 당첨 번호 관련
  INVALID_WINNING_NUMBERS_LENGTH: "[ERROR] 당첨 번호는 6개여야 합니다.",
  INVALID_WINNING_NUMBERS_RANGE:
    "[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.",
  DUPLICATE_WINNING_NUMBERS: "[ERROR] 당첨 번호에 중복된 숫자가 있습니다.",
  INVALID_WINNING_NUMBERS_TYPE: "[ERROR] 당첨 번호는 숫자여야 합니다.",
  EMPTY_WINNING_NUMBERS: "[ERROR] 당첨 번호를 입력해주세요.",

  // 보너스 번호 관련
  INVALID_BONUS_NUMBER_RANGE:
    "[ERROR] 보너스 번호는 1부터 45 사이의 숫자여야 합니다.",
  DUPLICATE_BONUS_NUMBER:
    "[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.",
  INVALID_BONUS_NUMBER_TYPE: "[ERROR] 보너스 번호는 숫자여야 합니다.",
  ORDER_WINNING_BEFORE_BONUS:
    "[ERROR] 보너스 번호는 당첨 번호 입력 후에만 입력할 수 있습니다.",
  EMPTY_BONUS_NUMBER: "[ERROR] 보너스 번호를 입력해주세요.",

  // 로또 번호 관련
  INVALID_LOTTO_NUMBERS_LENGTH: "[ERROR] 로또 번호는 6개여야 합니다.",
  INVALID_LOTTO_NUMBERS_RANGE:
    "[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.",
  DUPLICATE_LOTTO_NUMBERS: "[ERROR] 로또 번호에 중복된 숫자가 있습니다.",
};

export default ERROR_MESSAGE;
