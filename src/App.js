import{Console,MissionUtils} from "@woowacourse/mission-utils";

class App {
  async run() {
    const inputPrice = await this.getInputPrice();
    //1.1 구입금액에 맞는 개수만큼 로또 수
    const count = inputPrice/1000;
    Console.print(`${count}개를 구매했습니다.`);

    //2.구입 금액에 맞는 로또 수량 및 번호 출력
    const lottos = this.lottoNum(count);  
    lottos.forEach((lotto) => Console.print(`[${lotto.join(", ")}]`));

    //3.당첨 번호와 보너스 번호 입력
    const prizeNum = await this.getPrizeNum();
    const bonusNum = await this.getBonusNum();
  }

  async getInputPrice(){
    //1.구입금액 입력받기
    Console.print("구입금액을 입력해 주세요.");
    const input = await Console.readLineAsync("");
    return Number(input);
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
    const prizeNumbers = input.split(",").map(Number);
    return prizeNumbers;
  }

  async getBonusNum(){
    //3.2 보너스 번호 입력받기
    Console.print("보너스 번호를 입력해 주세요.");
    const input = await Console.readLineAsync("");
    const bonusNumber = Number(input); 
    return bonusNumber;
  }
}

export default App;
