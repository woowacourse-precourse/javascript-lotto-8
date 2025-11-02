export const RANK = {
    FIRST:  { match: 6, prize: 2000000000, label: "6개 일치 (2,000,000,000원)" },
    SECOND: { match: 5, bonus: true,  prize: 30000000,   label: "5개 일치, 보너스 볼 일치 (30,000,000원)" },
    THIRD:  { match: 5, prize: 1500000,      label: "5개 일치 (1,500,000원)" },
    FOURTH: { match: 4, prize: 50000,        label: "4개 일치 (50,000원)" },
    FIFTH:  { match: 3, prize: 5000,         label: "3개 일치 (5,000원)" },
};

export const PRICE = 1000;

export const RANGE = {
    MIN: 1,
    MAX: 45,
    PICK: 6,
};

export const PROMPT = {
    PURCHASE: "구입금액을 입력해 주세요.\n",
    WINNING:  "당첨 번호를 입력해 주세요.\n",
    BONUS:    "보너스 번호를 입력해 주세요.\n",
};

export const TEXT = {
    PURCHASED: (n) => `${n}개를 구매했습니다.`,
    LOTTO_LINE: (arr) => `[${arr.join(", ")}]`,
    STAT_HEADER: "\n당첨 통계\n---",
    PROFIT: (rate) => `총 수익률은 ${rate}%입니다.`,
};

export const ERROR = {
    PREFIX: "[ERROR]",
    PURCHASE_UNIT: "[ERROR] 구입 금액은 1,000원 단위로 입력해야 합니다.",
    PURCHASE_POSITIVE: "[ERROR] 구입 금액은 1,000원 단위의 양의 정수여야 합니다.",
    WINNING_COUNT: "[ERROR] 당첨 번호는 6개여야 합니다.",
    WINNING_DUP:   "[ERROR] 당첨 번호는 중복될 수 없습니다.",
    NUMBER_RANGE:  "[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.",
    BONUS_INT:     "[ERROR] 보너스 번호는 정수여야 합니다.",
    BONUS_RANGE:   "[ERROR] 보너스 번호는 1부터 45 사이의 숫자여야 합니다.",
    BONUS_DUP:     "[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.",
    LOTTO_COUNT:   "[ERROR] 로또 번호는 6개여야 합니다.",
    LOTTO_DUP:     "[ERROR] 로또 번호는 중복될 수 없습니다.",
};