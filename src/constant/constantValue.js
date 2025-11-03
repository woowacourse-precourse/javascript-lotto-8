// 입력할 수 있는 최대 금액
// (MAX_MONEY / 1000) * (1등 상금) < Number.MAX_SAFE_INTEGER
export const MAX_MONEY = 4_503_599_627_000;

// 로또 발행 금액 단위
export const MONEY_UNIT = 1000;

// 순서대로 5등부터 -> 1등까지
export const PRICE = [
    5000,
    50000,
    1500000,
    30000000,
    2000000000
];

// 순위
export const RANK = {
    NONE: 0,
    FIRST: 1,
    SECOND: 2,
    THIRD: 3,
    FOURTH: 4,
    FIFTH: 5
}
