import { Console } from "@woowacourse/mission-utils"

class InputView {
    static inputPurchasePrice = async () => {
        const purchasePrice = await Console.readLineAsync('구입금액을 입력해 주세요.');
        return Number(purchasePrice);
    }

    static inputWinningNumbers = async () => {
        const WinningNumbersInput = await Console.readLineAsync('당첨 번호를 입력해 주세요.');
        const parsedWinningNumbers = WinningNumbersInput.split(',').map(x => Number(x.trim()));
        return parsedWinningNumbers;
    }

    static inputBonusNumber = async () => {
        const bonusNumberInput = await Console.readLineAsync('보너스 번호를 입력해 주세요.');
        const parsedBonusNumber = Number(bonusNumberInput);
        return parsedBonusNumber;
    }
}

export default InputView;