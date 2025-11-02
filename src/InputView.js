import {Console} from "@woowacourse/mission-utils";

const InputView = {
    async readPurchaseAmount(prompt) {
        const input = await Console.readLineAsync(prompt);
        return input.trim();
    },
    async readWinningNumbers(prompt) {
        const input = await Console.readLineAsync(prompt);
        return input.trim();
    },
    async readBonusNumber(prompt) {
        const input = await Console.readLineAsync(prompt);
        return input.trim();
    },
};

export default InputView;