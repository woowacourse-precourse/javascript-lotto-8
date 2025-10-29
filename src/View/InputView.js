import { MissionUtils } from "@woowacourse/mission-utils"
import { validatePurchaseAmount } from "../utils/validator.js";

export const InputView = {
    async readPurchaseAmount() {
        const PURCHASE_AMOUNT = await MissionUtils.Console.readLineAsync("구입금액을 입력해 주세요.\n");

        validatePurchaseAmount(PURCHASE_AMOUNT);

        return PURCHASE_AMOUNT;
    }

    
}