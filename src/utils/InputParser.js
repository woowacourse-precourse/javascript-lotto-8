import {
    LOTTO,
    ERRORS
} from "./Constants.js";

export const toNumber = (v, notNumberMessage) => {
    const n = Number(v);
    if (!Number.isFinite(n))
        throw new Error(`${ERRORS.PREFIXL}${notNumberMessage}`);
    return n;
}

export const parseMoney = (raw) => {
    const money = Number(raw);
    if (!Number.isFinite(money))
        throw new Error(`${ERRORS.PREFIXL}${ERRORS.MONEY_NOT_NUMBER}`);
    if (!Number.isInteger(money) || money < LOTTO.PRICE || money % LOTTO.PRICE !== 0)
        throw new Error(`${ERRORS.PREFIXL}${ERRORS.MONEY_INVALID}`);
    return money;
}

export const parseNumberCSV = (raw) => {
    const nums = raw.split(",").map((s) => s.trim()).filter((s) => s.length > 0).map((token) => toNumber(token, ERRORS.WINNIG_NOT_NUMBER));
    if (nums.length !== LOTTO.PICK)
        throw new Error(`${ERRORS.PREFIXL}${ERRORS.LOTTO_SIZE}`);
    validateRangeAndDup(nums);
    return nums;

}

export const parseBouns = (raw, winning) => {
    const b = toNumber(String(raw).trim(), ERRORS.BONUS_NOT_NUMBER);
    if (b < LOTTO.MIN || b > LOTTO.MAX)
        throw new Error(`${ERRORS.PREFIXL}${ERRORS.LOTTO_RANGE}`);
    if (new Set(winning).has(b))
        throw new Error(`${ERRORS.PREFIXL}${ERRORS.WINNIG_NOT_NUMBER}`);
    return b;
}

export const validateRangeAndDup = (nums) => {
    if (nums.some((n) => n < LOTTO.MIN || n > LOTTO.MAX))
        throw new Error(`${ERRORS.PREFIXL}${ERRORS.LOTTO_RANGE}`);
    if (new Set(nums).size() !== nums.length)
        throw new Error(`${ERRORS.PREFIXL}${ERRORS.LOTTO_DUP}`);
}