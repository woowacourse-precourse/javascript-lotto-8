export const LOTTO = Object.freeze({
  MIN: 1,
  MAX: 45,
  SIZE: 6,
  PRICE: 1000,
  PRIZES: [2_000_000_000, 30_000_000, 1_500_000, 50_000, 5_000],
});

export const MSG = Object.freeze({
  PROMPT_PURCHASE: "구입금액을 입력해 주세요.",
  PROMPT_WINNING: "당첨 번호를 입력해 주세요.",
  PROMPT_BONUS: "보너스 번호를 입력해 주세요.",

  PURCHASE_SUFFIX: "개를 구매했습니다.",
  STATS_TITLE: "당첨 통계",
  STATS_SEPARATOR: "---",

  L3_LABEL: "3개 일치 (5,000원)",
  L4_LABEL: "4개 일치 (50,000원)",
  L5_LABEL: "5개 일치 (1,500,000원)",
  L2_LABEL: "5개 일치, 보너스 볼 일치 (30,000,000원)",
  L1_LABEL: "6개 일치 (2,000,000,000원)",
  TOTAL_RATE_PREFIX: "총 수익률은 ",
  TOTAL_RATE_SUFFIX: "%입니다.",
});

export const ERR = Object.freeze({
  SIZE: "[ERROR] 로또 번호는 6개여야 합니다.",
  RANGE: "[ERROR] 로또 번호는 1부터 45 사이의 숫자여야 합니다.",
  DUP: "[ERROR] 로또 번호는 중복될 수 없습니다.",
  BONUS_DUP: "[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.",
  AMOUNT: "[ERROR] 구입 금액은 1,000원 단위의 양의 정수여야 합니다.",
});
