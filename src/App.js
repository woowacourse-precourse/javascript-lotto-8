import { Console } from "@woowacourse/mission-utils";
import { MissionUtils } from '@woowacourse/mission-utils';

class App {
  async run() {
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
    const lottoBasket = []
   
    for(let i = 0; i<=lottoCount; i++){
      const randomLotto =  MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);
      const sortedLotto = randomLotto.sort((a,b)=>a-b);
      lottoBasket.push(sortedLotto)
      Console.print(`[${sortedLotto.join(', ')}]`);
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
    
    const numbers = winningArray.map(num => Number(num.trim()))
    const uniqueNumbers = [...new Set(numbers)]
    if(uniqueNumbers.length!==6){
      throw new Error('[ERROR] 당첨 번호에 중복된 숫자가 있습니다. ')
    }

    for(let num of numbers){
      if(num < 1 || num > 45){
        throw new Error('[ERROR] 로또 번호의 숫자 범위는 1~45까지입니다.')
      }
    }
    Console.print(``);

    // 보너스 번호 입력 / 출력
    const bonusWinnig = await Console.readLineAsync('보너스 번호를 입력해주세요. \n');
    if(!bonusWinnig) {
      throw new Error('[ERROR] 보너스 번호를 입력해주세요.')
    }
    if(bonusWinnig > 45){
      throw new Error('[ERROR] 보너스 번호의 숫자 범위는 1~45까지입니다.')
    }
    Console.print(``);

    Console.print(`당첨 통계`);
    Console.print(`---`);
  }
}

export default App;
