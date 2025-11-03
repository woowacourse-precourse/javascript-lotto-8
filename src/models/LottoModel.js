import { ERROR_MESSAGES } from "../constants/message.js"
import Lotto from "../Lotto.js";
import { Random } from "@woowacourse/mission-utils";
import { NUM } from "../constants/message.js";

export default class LottoModel{
    static isValidAmount(amount){
        if(amount%1000 != 0){
            throw new Error(`[Error]:${ERROR_MESSAGES.ERROR_INVALID_AMOUNT_UNIT}`)
        }
        return amount/1000;
    }

    static generateLottoNumbers(num_of_lotto){
        const LOTTOS = [];
        for(let i=0;i<num_of_lotto;i++){
            const LOTTO_NUMBERS = Random.pickUniqueNumbersInRange(NUM.MIN, NUM.MAX, NUM.LENGTH).sort((a,b)=>a-b);
            LOTTOS.push(new Lotto(LOTTO_NUMBERS));
        }
        return LOTTOS;
    }
}