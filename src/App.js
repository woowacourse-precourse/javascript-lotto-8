import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    const amount = await this.readAmount();
    this.printBoughtCountPlaceholder();

    const winningNumbers = await this.readWinningNumbers(); 
    const bonusNumber = await this.readBonusNumber(winningNumbers); 

    this.printStatsPlaceholder(); 
  }

  async readAmount() {
    const input = await Console.readLineAsync("구입금액을 입력해 주세요.\n");
    return input; 
  }

  printBoughtCountPlaceholder() {
    Console.print("(발행 결과는 2단계에서 출력됩니다)");
  }

  async readWinningNumbers() {
    const input = await Console.readLineAsync("당첨 번호를 입력해 주세요.\n");
    return input; 
  }

  async readBonusNumber(/* winningNumbers */) {
    const input = await Console.readLineAsync("보너스 번호를 입력해 주세요.\n");
    return input; 
  }

  printStatsPlaceholder() {
    Console.print("(당첨 통계는 4단계에서 출력됩니다)");
  }
}

export default App;