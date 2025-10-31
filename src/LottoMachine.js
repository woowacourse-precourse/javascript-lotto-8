import { Random } from "@woowacourse/mission-utils"
import Lotto from "./Lotto.js";

class LottoMachine {
    static generateLotto = () => {
        const numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
        numbers.sort((a, b) => a - b);
        const generatedLotto = new Lotto(numbers);
        return generatedLotto;
    }
}

export default LottoMachine;