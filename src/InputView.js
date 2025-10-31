import { Console } from "@woowacourse/mission-utils"

class InputView {
    constructor() {}

    static inputPurchasePrice = async () => {
        const purchasePrice = await Console.readLineAsync('구입금액을 입력해 주세요.');
        return Number(purchasePrice);
    }
}

export default InputView;