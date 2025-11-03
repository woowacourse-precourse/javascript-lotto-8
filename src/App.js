import{Console} from "@woowacourse/mission-utils";

class App {
  async run() {
    const inputPrice = await this.getInputPrice();
    //1.1 구입금액에 맞는 개수만큼 로또 수
    const count = inputPrice/1000;
    Console.print(`${count}개를 구매했습니다.`);

    
  }

  async getInputPrice(){
    //1.구입금액 입력받기
    Console.print("구입금액을 입력해 주세요.");
    const input = await Console.readLineAsync("");
    return Number(input);
  }

}

export default App;
