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

    static parseWinningNumbers(winning_nums){
        const REGEX = /^[0-9,\s]+$/;
        if(!REGEX.test(winning_nums)){
            throw new Error(`${ERROR_MESSAGES.ERROR_INVALID_PARSER}`);
        }
        const WINNING_NUMBER = winning_nums.split(',').map(n=>{
            const num = Number(n.trim());
            if (isNaN(num)) {
                throw new Error(`[ERROR] "${n}"은(는) 유효한 숫자가 아닙니다.`);
            }
            if (num < 1 || num > 45) {
                throw new Error(`[ERROR] "${num}"은(는) 1~45 범위를 벗어났습니다.`);
            }
            return num;
        });
        return WINNING_NUMBER;
    }

    static isValidBonusNumber(winning_num,bonus_num){
        if (bonus_num< 1 || bonus_num > 45) {
            throw new Error("[ERROR] 보너스 번호는 1~45 범위여야 합니다.");
        }
        if (winning_num.includes(bonus_num)) {
            throw new Error("[ERROR] 보너스 번호는 로또 번호와 중복될 수 없습니다.");
        }
    }

    static countMatchingNumbers(lotto_num, winning_num){
        return lotto_num.filter(num => winning_num.includes(num)).length;
    }

    static countWinningTickets(lotto_nums,winning_num,bonus_num,ticket_amount){
        const RESULT = Array(5).fill(0);
        for(let i=0;i<ticket_amount;i++){
            const MATCH_NUM = this.countMatchingNumbers(lotto_nums[i],winning_num);
            const hasBonus = lotto_nums[i].includes(bonus_num);
            
            if (MATCH_NUM === 3) RESULT[0]++;
            else if (MATCH_NUM=== 4) RESULT[1]++;
            else if (MATCH_NUM === 5) {
                if (hasBonus) RESULT[3]++;
                else RESULT[2]++;
            } else if (MATCH_NUM === 6) RESULT[4]++;
        }
        return RESULT;
    }

    static calROI(lotto_rank,amount){
        const MONEY = 5000*lotto_rank[0]
                    + 50000*lotto_rank[1]
                    + 1500000*lotto_rank[2]
                    + 30000000*lotto_rank[3]
                    + 2000000000*lotto_rank[4];
        const ROI = MONEY/amount;
        return Number(ROI.toFixed(2));
    }
}