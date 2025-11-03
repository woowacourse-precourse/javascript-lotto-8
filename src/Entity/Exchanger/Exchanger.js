import { MissionUtils } from "@woowacourse/mission-utils";
import ERROR from "../../Constant/Error.js";

class Exchanger {
    constructor(money) {
        this.money = money;
        this.#vaildate(money); 
    }

    #vaildate() {
        if (this.money % 1000 !== 0) throw new Error(ERROR.NOT_BUY_LOTTO)
    }

    exchangeCount() {
        return this.money /= 1000  
    }

    makeLotto() {
        let lottoNumbers = MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);
        return lottoNumbers = lottoNumbers.sort((a, b) => a - b);
    }
}

export default Exchanger;