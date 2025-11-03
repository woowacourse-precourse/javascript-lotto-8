import LottoController from './controller/LottoController.js';

class App {
  async run() {
    const lottoController = new LottoController();
    // 로또 구매
    await lottoController.purchaseLotto();
    // 당첨 결과 확인
    await lottoController.resultLotto();
  }
}

export default App;
