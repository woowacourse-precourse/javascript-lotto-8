import Input from './Input.js';
import LottoManager from './LottoManager.js';

class App {
  async run() {
    // 금액 입력 받기
    const amount = await Input.readPurchaseAmount();

    // 로또 매니저 생성 후 로또 구매하기
    const lottos = new LottoManager();

    lottos.buyLottos(amount);

    // 구매한 로또 출력

    // 당첨 번호 입력 받기
    const winningNumbers = await Input.readWinningNumbers();

    // 보너스 번호 입력 받기
    const bonusNumber = await Input.readBonusNumber(winningNumbers);

    // 결과 계산하기
    const result = lottos.calculateWinningStatistics(winningNumbers, bonusNumber);

    console.log(result);

    // 결과 출력
  }
}

export default App;
