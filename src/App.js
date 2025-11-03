import{Console,MissionUtils} from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

class App {
  async run() {
    //5.예외처리
    try{
    const inputPrice = await this.getInputPrice();
    //1.1 구입금액에 맞는 개수만큼 로또 수
    const count = inputPrice/1000;
    Console.print(`${count}개를 구매했습니다.`);

    //2.구입 금액에 맞는 로또 수량 및 번호 출력
    const lottos = this.lottoNum(count);  
    lottos.forEach((lotto) => Console.print(`[${lotto.join(", ")}]`));

    //3.당첨 번호와 보너스 번호 입력
    const prizeNum = await this.getPrizeNum();
    const bonusNum = await this.getBonusNum(prizeNum);

    //4.당첨 통계 출력
    const prizeStats = this.printPrizeStats(lottos,prizeNum,bonusNum,inputPrice);
    }catch(error){
      Console.print(error.message);
    }
    
  }

  async getInputPrice(){
    //1.구입금액 입력받기
    Console.print("구입금액을 입력해 주세요.");
    const input = await Console.readLineAsync(""); 
    if(isNaN(input)){
      throw new Error("[ERROR] 구입 금액은 숫자여야 합니다.");
    }
    const inputNumber = Number(input);
    if(inputNumber <= 0){
      throw new Error("[ERROR] 구입 금액은 0원보다 커야 합니다.");
    }
    if(!(inputNumber % 1000 === 0)){
      throw new Error("[ERROR] 구입 금액은 1,000원 단위여야 합니다.");
    }
    return inputNumber;
  }

  lottoNum(count){
    //2.1 금액에 맞는 로또 갯수만큼 로또 생성 후 랜덤값 삽입
    let lottoList = [];
    
    Array.from({length:count}, () => {
      const lotto = MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6);
      lotto.sort((a,b) => a - b);
      lottoList.push(lotto);
    })
    return lottoList;
  }

  async getPrizeNum(){
    //3.1 당첨 번호 입력받기
    Console.print("당첨 번호를 입력해 주세요.");
    const input = await Console.readLineAsync("");

    if(!input.includes(",")){
      throw new Error("[ERROR] 당첨 번호는 쉼표(,)로 구분된 숫자여야 합니다.");
    }

    const prizeNumbers = input.split(",").map(Number);
    return prizeNumbers;
  }

  async getBonusNum(prizeNum){
    //3.2 보너스 번호 입력받기
    Console.print("보너스 번호를 입력해 주세요.");
    const input = await Console.readLineAsync("");
    const bonusNumber = Number(input); 
    if (isNaN(bonusNumber)) {
      throw new Error("[ERROR] 보너스 번호는 숫자여야 합니다.");
    }
    if (bonusNumber < 1 || bonusNumber > 45) {
      throw new Error("[ERROR] 보너스 번호는 1부터 45 사이여야 합니다.");
    }
    if (prizeNum.includes(bonusNumber)) {
      throw new Error("[ERROR] 보너스 번호는 당첨 번호와 중복될 수 없습니다.");
    }
    return bonusNumber;
  }

  printPrizeStats(lottos,prizeNum,bonusNum,inputPrice){
    const PRIZE_MONEY = {
      1:2000000000,
      2:30000000,
      3:1500000,
      4:50000,
      5:5000
    };
    let result = {
      1:0,
      2:0,
      3:0,
      4:0,
      5:0
    };

    lottos.forEach((lotto) => {
      const matchCount = lotto.filter((num) => prizeNum.includes(num)).length;
      const hasBonus = lotto.includes(bonusNum);

      if(matchCount == 6) result[1]++;
      else if(matchCount == 5 && hasBonus) result[2]++;
      else if(matchCount == 5) result[3]++;
      else if(matchCount == 4) result[4]++;
      else if(matchCount == 3) result[5]++;
    });

    Console.print("당첨 통계\n---");
    Console.print(`3개 일치 (5,000원) - ${result[5]}개`);
    Console.print(`4개 일치 (50,000원) - ${result[4]}개`);
    Console.print(`5개 일치 (1,500,000원) - ${result[3]}개`);
    Console.print(`5개 일치, 보너스 볼 일치 (30,000,000원) - ${result[2]}개`);
    Console.print(`6개 일치 (2,000,000,000원) - ${result[1]}개`);

    const totalPrize = 
      PRIZE_MONEY[1] * result[1] +
      PRIZE_MONEY[2] * result[2] +
      PRIZE_MONEY[3] * result[3] +
      PRIZE_MONEY[4] * result[4] +
      PRIZE_MONEY[5] * result[5];

    const rate = (totalPrize / inputPrice * 100).toFixed(1);
    Console.print(`총 수익률은 ${rate}%입니다.`);
    return rate;
  }
}

export default App;
