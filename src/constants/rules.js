export const RULES = Object.freeze({
    PRICE_PER_TICKET: 1000,
    NUMBER_MIN: 1,
    NUMBER_MAX: 45,
    NUMBERS_PER_TICKET: 6,
});

export const RANKS = Object.freeze([
    {id: 'FIRST', match: 6, bonus: false, prize: 2000000000},
    {id: 'SECOND', match: 5, bonus: true, prize: 30000000},
    {id: 'THIRD', match: 5, bonus: false, prize: 1500000},
    {id: 'FOURTH', match: 4, bonus: false, prize: 50000},
    {id: 'FIFTH', match: 3, bonus: false, prize: 5000},
]);
