import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    try {
      const amountInput = await this.#askAmount();
      Console.print('\n(발행 결과는 다음 단계에서 출력됩니다)');

      const winningInput = await this.#askWinning();
      const bonusInput = await this.#askBonus();

      Console.print('\n당첨 통계');
      Console.print('---');
      Console.print('(통계는 다음 단계에서 계산/출력됩니다)');

      Console.print(`\n[DEBUG] 입력 확인 - 금액: ${amountInput}`);
      Console.print(`[DEBUG] 입력 확인 - 당첨 번호: ${winningInput}`);
      Console.print(`[DEBUG] 입력 확인 - 보너스 번호: ${bonusInput}`);
    } catch (e) {
      if (e?.message) Console.print(e.message);
    }
  }

  async #askAmount() {
    return Console.readLineAsync('구입금액을 입력해 주세요.\n');
  }

  async #askWinning() {
    return Console.readLineAsync('\n당첨 번호를 입력해 주세요.\n');
  }

  async #askBonus() {
    return Console.readLineAsync('\n보너스 번호를 입력해 주세요.\n');
  }
}

export default App;