import { Console } from "@woowacourse/mission-utils";

// 구입 금액 입력 / 출력
class ChaseAmount {
    static async getPurchaseAmount() {
        const lottoInput = await Console.readLineAsync('구입 금액을 입력해주세요. \n');
        if(!lottoInput) {
            throw new Error('[ERROR] 구입 금액을 입력하지 않았습니다.(1,000원 이상으로 입력해주세요.)')
        }
        if(isNaN(lottoInput)){
            throw new Error('[ERROR] 숫자만 입력해주세요.')
        }
        if(lottoInput < 1000){
            throw new Error('[ERROR] 구입 금액은 1,000원 이상이어야 합니다.')
        }
        if(lottoInput % 1000 !== 0){
            throw new Error('[ERROR] 1,000 단위로 입력해주세요.')
        }

        Console.print(``);

        let lottoCount = lottoInput/1000
        Console.print(`${lottoCount}개를 구매했습니다. \n`);
        return lottoCount;
    }
}

export default ChaseAmount;