import {Random} from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

class LottoStore {
    constructor(purchaseAmount) {
        this.purchaseAmount = purchaseAmount;
        this.lottos = [];
    }

    issueLottos() {
        const count = this.purchaseAmount / 1000;

        for (let i = 0; i < count; i += 1) {
            const numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
            const lotto = new Lotto(numbers);
            this.lottos.push(lotto);
        }

        return this.lottos;
    }
}

export default LottoStore;