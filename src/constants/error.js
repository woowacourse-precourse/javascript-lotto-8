export const ERROR = Object.freeze({
  PREFIX: '[ERROR]',
  INVALID_AMOUNT: '[ERROR] 구입 금액은 1,000원 단위의 양수여야 합니다.',
  INVALID_NUMBER_RANGE: '[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.',
  INVALID_WINNING_COUNT: '[ERROR] 당첨 번호는 6개여야 합니다.',
  INVALID_NUMBER_COUNT: '[ERROR] 로또 번호는 6개여야 합니다.',
  DUPLICATED_NUMBER: '[ERROR] 중복된 번호는 허용되지 않습니다.',
  NOT_A_NUMBER: '[ERROR] 숫자를 입력해야 합니다.',
  DUPLICATED_BONUS: '[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.',
  INVALID_TYPE: '[ERROR] 로또 번호는 배열이어야 합니다.',
});

export default { ERROR };
