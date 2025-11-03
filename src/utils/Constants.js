export const ERRORS = {
    PREFIXL: "[ERROR] ",
    LOTTO_SIZE: "로또 번호는 6개여야 합니다.",
    LOTTO_RANGE: "로또 번호는 1부터 45 사이의 숫자여야 합니다.",
    LOTTO_DUP: "로또 번호는 중복될 수 없습니다.",
    MONEY_INVALID: "구입 금액은 1000원 단위의 양의 정수여야 합니다.",
    WINNING_DUP: "보너스 번호는 당첨 번호와 중복될 수 없습니다.",
    MONEY_NOT_NUMBER: "구입 금액은 숫자여야 합니다.",
    WINNIG_NOT_NUMBER: "당첨 번호는 숫자여야 합니다.",
    BONUS_NOT_NUMBER: "보너스 번호는 숫자여야 합니다.",
    NOT_NUMBER: "숫자만 입력 가능합니다.",
}

export const LOTTO = {
    MIN: 1,
    MAX: 45,
    PICK: 6,
    PRICE: 1000,
}

export const PRIZE_TABLE = {
    3: {label: "3개 일치 (5,000원)", amount: 5000},
    4: {label: "4개 일치 (50,000원)", amount: 50000},
    5: {label: "5개 일치 (1,500,000원)", amount: 1500000},
    5.5: {label: "5개 일치, 보너스 볼 일치 (30,000,000원)", amount: 30000000},
    6: {label: "6개 일치 (2,000,000,000원)", amount: 2000000000},
}

export const MESSAGE = {
    ASK_MONEY: "구입금액을 입력해 주세요.\n",
    ASK_WINNIG: "당첨 번호를 입력해 주세요.\n",
    ASK_BONUS: "보너스 번호를 입력해 주세요.\n",
    BOUGHT_PREFIX: "개를 구매했습니다.",
    STATS_TITLE: "당첨 통계",
    DIVDER: "---",
    ROI_PREFIX: "총 수익률은 ",
    ROT_SUFFIX: "%입니다.",
}

export const PRIZE_KEYS = [3, 4, 5, 5.5, 6];
