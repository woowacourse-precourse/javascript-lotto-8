import { Random } from "@woowacourse/mission-utils";
import Lotto from "../Lotto.js";
import { LOTTO } from "../utils/Constants.js";

export default class LottoMachine {
    constructor(numberPicker = Random.pickUniqueNumbersInRange) {
        this._pick = numberPicker;
    }

    buy(count) {
        return Array.from({length: count}, () => this.issue());
    }

    issue() {
        const nums = this._pick(LOTTO.MIN, LOTTO.MAX, LOTTO.PICK);
        return new Lotto(nums);
    }
}