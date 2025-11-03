import{Console} from "@woowacourse/mission-utils";

class App {
  async run() {
    const inputPrice = await this.getInputPrice();
    const count = inputPrice/1000;
    Console.print(`${count}개를 구매했습니다.`);
    
  }

  async getInputPrice(){
    Console.print("구입금액을 입력해 주세요.");
    const input = await Console.readLineAsync("");
    return Number(input);
  }

}

export default App;
