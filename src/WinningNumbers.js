import { Console } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

// 당첨 번호 입력 / 출력
class WinningNumbers {
    static async getWinningNumbers() {
        const inputWinning =  await Console.readLineAsync('당첨 번호를 입력해주세요. \n');
        if(!inputWinning) {
            throw new Error('[ERROR] 당첨 번호를 입력해주세요.')
        }

        const winningArray = inputWinning.split(',');
        if(winningArray.length !== 6){
            throw new Error('[ERROR] 당첨 번호는 6개여야 합니다.')
        }

        for(let num of winningArray) {
            if(isNaN(num.trim())){
            throw new Error('[ERROR] 당첨 번호는 숫자만 입력해야 합니다.')
            }
        }
        
        const winningNumbers = winningArray.map(num => Number(num.trim()));
        const winningLotto = new Lotto(winningNumbers); 

        Console.print(``);

        // 보너스 번호 입력 / 출력
        const bonusInput = await Console.readLineAsync('보너스 번호를 입력해주세요. \n');
        if(!bonusInput) {
            throw new Error('[ERROR] 보너스 번호를 입력해주세요.')
        }

        const bonusNumber = Number(bonusInput);
        if(bonusNumber < 1 || bonusNumber > 45){
            throw new Error('[ERROR] 보너스 번호의 숫자 범위는 1~45까지입니다.')
        }
        Console.print(``);
        return { winningLotto, bonusNumber };
    }
}

export default WinningNumbers;