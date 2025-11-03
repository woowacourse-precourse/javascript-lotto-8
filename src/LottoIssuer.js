import { Random } from "@woowacourse/mission-utils";
import { LOTTO_RULES } from "./Constants";
import Lotto from "./Lotto";

const LottoIssuer = {
    issueLottos(purchaseAmount) {
        const count = purchaseAmount / LOTTO_RULES.PRICE;
        const lottos = [];

        for (let i = 0; i < count; i += 1) {
            const numbers = Random.pickUniqueNumbersInRange(
                LOTTO_RULES.MIN_NUMBER,
                LOTTO_RULES.MAX_NUMBER,
                LOTTO_RULES.NUMBER_COUNT
            );
            lottos.push(new Lotto(numbers));
        }
        return lottos;
    },
};

export default LottoIssuer;
