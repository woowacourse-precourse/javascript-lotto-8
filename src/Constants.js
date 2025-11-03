export const LOTTO_RULES = Object.freeze({
    NUMBER_COUNT: 6,
    MIN_NUMBER: 1,
    MAX_NUMBER: 45,
    PRICE: 1000,
});

export const ERROR_MESSAGES = Object.freeze({
    INVALID_COUNT: `로또 번호는 ${LOTTO_RULES.NUMBER_COUNT}개여야 합니다.`,
    DUPLICATE_NUMBERS: '로또 번호에 중복된 숫자가 있습니다.',
    OUT_OF_RANGE: `로또 번호는 ${LOTTO_RULES.MIN_NUMBER}부터 ${LOTTO_RULES.MAX_NUMBER} 사이여야 합니다.`,
});
