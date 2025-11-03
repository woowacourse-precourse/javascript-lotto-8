export const MIN_LOTTO_NUM = 1;
export const MAX_LOTTO_NUM = 45;
export const COST_PER_LOTTO = 1000;
export const PRIZE_BY_MATCH_COUNT = new Map([
  ["3", { prize: 5000, label: "3개 일치" }],
  ["4", { prize: 50000, label: "4개 일치" }],
  ["5", { prize: 1500000, label: "5개 일치" }],
  ["5+bonus", { prize: 30000000, label: "5개 일치, 보너스 볼 일치" }],
  ["6", { prize: 2000000000, label: "6개 일치" }],
]);
export const MIN_WINNING_MATCH = 3;
