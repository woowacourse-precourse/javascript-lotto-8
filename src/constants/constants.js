export const LOTTO_PRICE = 1000;
export const LOTTO_MIN = 1;
export const LOTTO_MAX = 45;
export const LOTTO_COUNT = 6;

export const NUMBER_REGEX = /^\d+$/;

export const PRIZE_TABLE = {
  three: { match: 3, money: 5000, label: "3개 일치 (5,000원) - " },
  four: { match: 4, money: 50000, label: "4개 일치 (50,000원) - " },
  five: { match: 5, money: 1500000, label: "5개 일치 (1,500,000원) - " },
  fiveBonus: {
    match: 5,
    money: 30000000,
    label: "5개 일치, 보너스 볼 일치 (30,000,000원) - ",
  },
  six: { match: 6, money: 2000000000, label: "6개 일치 (2,000,000,000원) - " },
};
