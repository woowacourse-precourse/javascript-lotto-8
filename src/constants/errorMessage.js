const PREFIX = Object.freeze('[ERROR]');

const ERROR_MESSAGE = Object.freeze({
  // 로또 구입 금액 관련
  PURCHASE_AMOUNT_NOT_NUMBER: `${PREFIX} 로또 구입 금액은 숫자여야 합니다.`,
  PURCHASE_AMOUNT_NOT_UNIT: `${PREFIX} 로또 구입 금액은 1,000원 단위로 입력해야 합니다.`,
  PURCHASE_AMOUNT_POSITIVE: `${PREFIX} 로또 구입 금액은 0보다 커야 합니다.`,

  // 로또 번호 관련
  LOTTO_NUMBER_RANGE: `${PREFIX} 로또 번호는 1부터 45 사이의 숫자여야 합니다.`,
  LOTTO_NUMBER_DUPLICATE: `${PREFIX} 로또 번호에는 중복된 숫자가 있을 수 없습니다.`,
  LOTTO_NUMBER_COUNT: `${PREFIX} 로또 번호는 6개여야 합니다.`,
  LOTTO_NUMBER_NOT_NUMBER: `${PREFIX} 로또 번호는 숫자여야 합니다.`,

  // 당첨 번호 관련
  WINNING_NUMBER_FORMAT: `${PREFIX} 당첨 번호는 쉼표(,)를 기준으로 구분해야 합니다.`,
  WINNING_NUMBER_RANGE: `${PREFIX} 당첨 번호는 1부터 45 사이의 숫자여야 합니다.`,
  WINNING_NUMBER_DUPLICATE: `${PREFIX} 당첨 번호에는 중복된 숫자가 있을 수 없습니다.`,
  WINNING_NUMBER_COUNT: `${PREFIX} 당첨 번호는 6개여야 합니다.`,
  WINNING_NUMBER_NOT_NUMBER: `${PREFIX} 당첨 번호는 숫자여야 합니다.`,

  // 보너스 번호 관련
  BONUS_NUMBER_NOT_NUMBER: `${PREFIX} 보너스 번호는 숫자여야 합니다.`,
  BONUS_NUMBER_RANGE: `${PREFIX} 보너스 번호는 1부터 45 사이의 숫자여야 합니다.`,
  BONUS_NUMBER_DUPLICATE: `${PREFIX} 보너스 번호는 당첨 번호와 중복될 수 없습니다.`,
});

export { ERROR_MESSAGE, PREFIX };
