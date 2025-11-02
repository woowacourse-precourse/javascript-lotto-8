import { BONUS_ERRORS, PRICE_ERRORS, WIN_NUMS_ERRORS } from "./errorMessages";

export function parsePrice(inputPrice) {
    const lottoPrice = Number(inputPrice);

    if (isNaN(lottoPrice)) {
      throw new Error("[ERROR] " + PRICE_ERRORS.NUMBER);
    }
    if (!Number.isInteger(lottoPrice) || lottoPrice <= 0) {
      throw new Error("[ERROR] " + PRICE_ERRORS.POSITIVE);
    }
    if (lottoPrice % 1000 !== 0) {
      throw new Error("[ERROR] " + PRICE_ERRORS.DIVIDE);
    }
    
    return lottoPrice;
}

export function parseWinNums(inputWinNum) {
    const rawNums = inputWinNum.split(",").map((num) => num.trim());

    if (rawNums.length === 1) {
      throw new Error("[ERROR] " + WIN_NUMS_ERRORS.SPLIT);
    }

    if (rawNums.some((num) => num === "")) {
      throw new Error("[ERROR] " + WIN_NUMS_ERRORS.EMPTY);
    }

    const winNums = rawNums.map(Number);

    if (winNums.length !== 6) {
      throw new Error("[ERROR] " + WIN_NUMS_ERRORS.LENGTH);
    }

    if (winNums.some(isNaN)) {
      throw new Error("[ERROR] " + WIN_NUMS_ERRORS.NUMBER);
    }

    if (winNums.some((num) => num < 1 || num > 45)) {
      throw new Error("[ERROR] " + WIN_NUMS_ERRORS.RANGE);
    }

    if (new Set(winNums).size !== winNums.length) {
      throw new Error("[ERROR] " + WIN_NUMS_ERRORS.DUPLICATE);
    }

    return winNums;
}

export function parseBonusNum(inputBonus, winNums) {
    const bonusNumber = Number(inputBonus);

    if (isNaN(bonusNumber)) {
      throw new Error("[ERROR] " + BONUS_ERRORS.NUMBER);
    }

    if (bonusNumber < 1 || bonusNumber > 45) {
      throw new Error("[ERROR] " + BONUS_ERRORS.RANGE);
    }

    if (winNums.includes(bonusNumber)) {
      throw new Error("[ERROR] " + BONUS_ERRORS.DUPLICATE);
    }

    return bonusNumber;
}