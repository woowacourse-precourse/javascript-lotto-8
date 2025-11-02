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
};