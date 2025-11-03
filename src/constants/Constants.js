export const PRIZE_MONEY = Object.freeze({
    '3개 일치': 5000,
    '4개 일치': 50000,
    '5개 일치': 1500000,
    '5개 일치, 보너스 볼 일치': 30000000,
    '6개 일치': 2000000000,
});

export const RANK_KEYS = Object.freeze([
    '3개 일치',
    '4개 일치',
    '5개 일치',
    '5개 일치, 보너스 볼 일치',
    '6개 일치',
]);

export const CORRECT_COUNT = Object.freeze({
    COUNT_THREE: 3,
    COUNT_FOUR: 4,
    COUNT_FIVE: 5,
    COUNT_SIX: 6,
})

export const GAME_PARAMETER = Object.freeze({
    MIN_INVESTMENT: 1000,
    NUMBERS_DELIMITER: ',',
    REGEX_NUMBER: /^[0-9]+$/,
    REGEX_NUMBER_WITH_COMMA: /^[0-9\,]+$/,
    MIN_LOTTO_RANGE: 1,
    MAX_LOTTO_RANGE: 45,
    LOTTO_NUMBERS_COUNT: 6,
})

export const INPUT_MESSAGES = Object.freeze({
    INPUT_INVESTMENT: '구입금액을 입력해 주세요.\n',
    INPUT_MAIN_GAME: '\n당첨 번호를 입력해 주세요.\n',
    INPUT_BONUS_GAME: '\n보너스 번호를 입력해 주세요.\n',
})

export const OUTPUT_MESSAGES = Object.freeze({
    OUTPUT_PURCHASE: '개를 구매했습니다.',
    ENTER_LINE: '\n',
    NUMBERS_DELIMITER_WITH_SPACE: ', ',
    OUTPUT_STASTICS: '당첨 통계',
    OUTPUT_BOUNDARY: '---',
    OUTPUT_WON: '원',
    OUTPUT_COUNT: '개',
    OUTPUT_DASH: ' - ',
    OUTPUT_PERCENT_START: '총 수익률은 ',
    OUTPUT_PERCENT_END: '%입니다.',
})

export const LOTTO_ERROR_MESSAGES = Object.freeze({
    LOTTO_NUMBERS_COUNT_ERROR: '[ERROR] 로또 번호는 6개여야 합니다.',
    LOTTO_NUMBERS_DUPLICATION_ERROR: '[ERROR] 로또 번호는 중복될 수 없습니다.',
})

export const INVESTMENT_ERROR_MESSAGES = Object.freeze({
    INVESTMENT_NUMBER_ERROR: '[ERROR] 구입 금액은 숫자만 입력 가능합니다.',
    INVESTMENT_INTEGER_ERROR: '[ERROR] 정수의 금액만 입력 가능합니다.',
    MIN_LOTTO_ERROR: '[ERROR] 로또는 1장 이상 구입하셔야 합니다.',
    INVESTMENT_THOUSAND_ERROR: '[ERROR] 구입 금액은 1,000원 단위로 입력해야 합니다.',
})

export const MAIN_NUMBERS_ERROR_MESSAGES = Object.freeze({
    MAIN_NUMBERS_COUNT_ERROR: '[ERROR] 입력 해야할 번호의 개수가 올바르지 않습니다.',
    MAIN_NUMBERS_FORMAT_ERROR: '[ERROR] 공백 없이 올바른 숫자 형식을 쉼표(,)로 구분하여 입력해야 합니다.',
    MAIN_NUMBERS_NUMBER_ERROR: '[ERROR] 당첨 번호는 숫자여야 합니다.',
    MAIN_NUMBERS_RANGE_ERROR: '[ERROR] 로또 번호 범위 내의 번호가 제대로 입력되지 않았습니다.',
    MAIN_NUMBERS_DUPLICATION_ERROR: '[ERROR] 당첨 번호는 중복될 수 없습니다.',
})

export const BONUS_NUMBER_ERROR_MESSAGES = Object.freeze({
    BONUS_NUMBER_COUNT_ERROR: '[ERROR] 입력 해야할 번호의 개수가 올바르지 않습니다.',
    BONUS_NUMBER_FORMAT_ERROR: '[ERROR] 올바른 숫자 형식을 입력해야 합니다.',
    BONUS_NUMBER_RANGE_ERROR: '[ERROR] 로또 번호 범위 내의 번호가 제대로 입력되지 않았습니다.',
    BONUS_NUMBER_DUPLICATION_ERROR: '[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.',
})