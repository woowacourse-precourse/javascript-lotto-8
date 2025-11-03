import { Console } from "@woowacourse/mission-utils";
import { MissionUtils } from "@woowacourse/mission-utils"; 
import Lotto from "./Lotto.js";

// 로또 생성
class LottoGenerator {
    static generateLottos(count) {
        const lottoBasket = [];

        for(let i = 0; i<count; i++){
            const randomLotto =  MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);
            const lotto = new Lotto(randomLotto);
            lottoBasket.push(lotto);
            Console.print(lotto.toString());
        }      
        return lottoBasket;
    }
}

export default LottoGenerator;