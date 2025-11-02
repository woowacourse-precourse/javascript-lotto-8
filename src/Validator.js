export const Validator = {
    validatePurchaseAmount(amount) {
        const num = Number(amount);

        if (!Number.isInteger(num) || num <= 0) {
            throw new Error("[ERROR] 구입 금액은 1,000원 단위의 양의 정수여야 합니다.");
        }

        if (num % 1000 !== 0) {
            throw new Error("[ERROR] 구입 금액은 1,000원 단위로 입력해야 합니다.");
        }

        return num;
    },

    validateWinningNumbers(numbers) {
        const parsed = numbers.split(",").map((n) => Number(n.trim()));

        if (parsed.length !== 6) {
            throw new Error("[ERROR] 당첨 번호는 6개여야 합니다.");
        }

        const unique = new Set(parsed);
        if (unique.size !== 6) {
            throw new Error("[ERROR] 당첨 번호는 중복될 수 없습니다.");
        }

        parsed.forEach((num) => {
            if (num < 1 || num > 45) {
                throw new Error("[ERROR] 당첨 번호는 1부터 45 사이의 숫자여야 합니다.");
            }
        });

        return parsed;
    },

    validateBonusNumber(bonus, winningNumbers) {
        const num = Number(bonus);

        if (!Number.isInteger(num)) {
            throw new Error("[ERROR] 보너스 번호는 정수여야 합니다.");
        }

        if (num < 1 || num > 45) {
            throw new Error("[ERROR] 보너스 번호는 1부터 45 사이의 숫자여야 합니다.");
        }

        if (winningNumbers.includes(num)) {
            throw new Error("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
        }

        return num;
    },
};