const PREFIX = '[ERROR]';

export const ERROR_MESSAGES = Object.freeze({
    AMOUNT_NOT_NUMBER: `${PREFIX} 구입 금액은 숫자여야 합니다.`,
    AMOUNT_NOT_INTEGER: `${PREFIX} 구입 금액은 정수여야 합니다.`,
    AMOUNT_NOT_POSITIVE: `${PREFIX} 구입 금액은 양수여야 합니다.`,
    AMOUNT_NOT_THOUSANDS: `${PREFIX} 구입 금액은 1,000원 단위여야 합니다.`,

    WINNING_COUNT_INVALID: `${PREFIX} 당첨 번호는 6개여야 합니다.`,
    NUMBER_NOT_NUMBER: `${PREFIX} 로또 번호는 숫자여야 합니다.`,
    NUMBER_OUT_OF_RANGE: `${PREFIX} 로또 번호는 1부터 45 사이여야 합니다.`,
    NUMBER_DUPLICATED: `${PREFIX} 로또 번호에 중복이 존재합니다.`,
    NUMBER_EMPTY_TOKEN: `${PREFIX} 로또 번호에 빈 값이 있습니다.`,
    LOTTO_COUNT_INVALID: `${PREFIX} 로또 번호는 6개여야 합니다.`,

    BONUS_NOT_NUMBER: `${PREFIX} 보너스 번호는 숫자여야 합니다.`,
    BONUS_OUT_OF_RANGE: `${PREFIX} 보너스 번호는 1부터 45 사이여야 합니다.`,
    BONUS_DUPLICATED_WITH_WINNING: `${PREFIX} 보너스 번호는 당첨 번호와 중복될 수 없습니다.`,
});
