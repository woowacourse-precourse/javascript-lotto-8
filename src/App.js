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
}

export default App;
