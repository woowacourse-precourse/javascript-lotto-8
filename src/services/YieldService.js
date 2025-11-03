export const YieldService = {
    calculate(totalPrize, purchaseAmount) {
        if (purchaseAmount === 0) {
            return '0.0%';
        }

        const rate = (totalPrize / purchaseAmount) * 100;
        const rounded = Math.round(rate * 10) / 10;

        const formatted = Number(rounded).toLocaleString(undefined, {
            minimumFractionDigits: 1, maximumFractionDigits: 1,
        });

        return `${formatted}%`;
    },
};