import { Console } from "@woowacourse/mission-utils";
import { MissionUtils } from '@woowacourse/mission-utils';
import Lotto from "./Lotto.js";

class App {
  async run() {
    try{
      // 구입 금액 입력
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

      // 발행한 로또 수량 및 번호 출력
      const lottoBasket = [];
    
      for(let i = 0; i<lottoCount; i++){
        const randomLotto =  MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);
        const lotto = new Lotto(randomLotto);
        lottoBasket.push(lotto);
        Console.print(lotto.toString());
      }
    
      Console.print(``);
      
      // 당첨번호 입력 / 출력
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


      // 당첨 통계 출력
      const results = {3:0,4:0,5:0,'5b':0,6:0};

      for( let lotto of lottoBasket){
        const matchCount = lotto.countMatches(winningLotto.getNumbers());
        const hasBonus = lotto.contains(bonusNumber);

        if(matchCount === 3) results[3] += 1;
        else if(matchCount === 4) results[4] += 1;
        else if(matchCount === 5 && hasBonus) results['5b'] += 1;
        else if(matchCount === 5) results[5] += 1;
        else if(matchCount === 6) results[6] += 1;
      }

      Console.print('\n당첨 통계');
      Console.print('---');
      Console.print(`3개 일치 (5,000원) - ${results[3]}개`);
      Console.print(`4개 일치 (50,000원) - ${results[4]}개`);
      Console.print(`5개 일치 (1,500,000원) - ${results[5]}개`);
      Console.print(`5개 일치, 보너스 볼 일치 (30,000,000원) - ${results['5b']}개`);
      Console.print(`6개 일치 (2,000,000,000원) - ${results[6]}개`);
      
      // 수익률 계산 및 출력
      const totalPrize = results[3]*5000 + results[4]*50000 + results[5]*1500000 + results['5b']*30000000 + results[6]*2000000000;
      const profitRate = ((totalPrize / lottoInput) * 100).toFixed(1);
      Console.print(`\n총 수익률은 ${profitRate}%입니다.`);
    }
    catch (error) {
      Console.print(error.message);
    }
  }
}
export default App;
