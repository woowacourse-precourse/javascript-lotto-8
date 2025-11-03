export const LOTTO_RULES = Object.freeze({
    NUMBER_COUNT: 6,
    MIN_NUMBER: 1,
    MAX_NUMBER: 45,
    PRICE: 1000,
});

export const ERROR_MESSAGES = Object.freeze({
    PREFIX: '[ERROR]',
    NOT_A_NUMBER: '숫자를 입력해야 합니다.',
    INVALID_AMOUNT_UNIT: `구입 금액은 ${LOTTO_RULES.PRICE}원 단위여야 합니다.`,
    AMOUNT_LESS_THAN_PRICE: `구입 금액은 ${LOTTO_RULES.PRICE}원 이상이어야 합니다.`,
    INVALID_NUMBER_COUNT: `로또 번호는 ${LOTTO_RULES.NUMBER_COUNT}개여야 합니다.`,
    DUPLICATE_NUMBERS: '로또 번호에 중복된 숫자가 있습니다.',
    OUT_OF_RANGE: `로또 번호는 ${LOTTO_RULES.MIN_NUMBER}부터 ${LOTTO_RULES.MAX_NUMBER} 사이의 숫자여야 합니다.`,
    DUPLICATE_WITH_WINNING_NUMBERS: '보너스 번호가 당첨 번호와 중복됩니다.',
});

export const WINNING_RANKS = Object.freeze({
    FIRST: { match: 6, prize: 2_000_000_000, name: 'FIRST' },
    SECOND: { match: 5, prize: 30_000_000, name: 'SECOND' },
    THIRD: { match: 5, prize: 1_500_000, name: 'THIRD' },
    FOURTH: { match: 4, prize: 50_000, name: 'FOURTH' },
    FIFTH: { match: 3, prize: 5_000, name: 'FIFTH' },
    NONE: { match: 0, prize: 0, name: 'NONE' },
});
