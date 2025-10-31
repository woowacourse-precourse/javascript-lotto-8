import { Random } from "@woowacourse/mission-utils"
import Lotto from "./Lotto.js";

class LottoMachine {
    static generateLotto = () => {
        const numbers = Random.pickUniqueNumbersInRange(1, 45, 6);
        numbers.sort((a, b) => a - b);
        const generatedLotto = new Lotto(numbers);
        return generatedLotto;
    }

    static generateMultipleLotto = (count) => {
        const generatedLottoList = [];
        for(let cnt = 0; cnt < count; cnt ++){
            generatedLottoList.push(this.generateLotto());
        }
        return generatedLottoList;
    }
}

export default LottoMachine;