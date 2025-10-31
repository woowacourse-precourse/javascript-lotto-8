export function parsePrice(inputPrice) {
    const lottoPrice = Number(inputPrice);

    if (isNaN(lottoPrice)) {
      throw new Error("[ERROR] 숫자를 입력해야 합니다.");
    }
    if (!Number.isInteger(lottoPrice) || lottoPrice <= 0) {
      throw new Error("[ERROR] 구입 금액은 양의 정수여야 합니다.");
    }
    if (lottoPrice % 1000 !== 0) {
      throw new Error("[ERROR] 구입 금액은 1,000원 단위로 입력해야 합니다.");
    }
    
    return lottoPrice;
}

export function parseWinNums(inputWinNum) {
    const rawNums = inputWinNum.split(",").map((num) => num.trim());

    if (rawNums.length === 1) {
      throw new Error("[ERROR] 쉼표로 구분해주세요.");
    }

    if (rawNums.some((num) => num === "")) {
      throw new Error("[ERROR] 빈 값이 있습니다.");
    }

    const winNums = rawNums.map(Number);

    if (winNums.length !== 6) {
      throw new Error("[ERROR] 당첨 번호는 6개여야 합니다.");
    }

    if (winNums.some(isNaN)) {
      throw new Error("[ERROR] 숫자로 입력해야 합니다.");
    }

    if (winNums.some((num) => num < 1 || num > 45)) {
      throw new Error("[ERROR] 번호는 1~45 범위여야 합니다.");
    }

    if (new Set(winNums).size !== winNums.length) {
      throw new Error("[ERROR] 중복된 번호가 있습니다.");
    }

    return winNums;
}

export function parseBonusNum(inputBonus, winNums) {
    const bonusNumber = Number(inputBonus);

    if (isNaN(bonusNumber)) {
      throw new Error("[ERROR] 숫자를 입력해야 합니다.");
    }

    if (bonusNumber < 1 || bonusNumber > 45) {
      throw new Error("[ERROR] 번호는 1~45 범위여야 합니다.");
    }

    if (winNums.includes(bonusNumber)) {
      throw new Error("[ERROR] 보너스는 당첨 번호와 중복되면 안됩니다.");
    }

    return bonusNumber;
}