import Game from './Game.js';
import InputView from './InputView.js';
import OutputView from './OutputView.js';

class GameController {
    #game;

    async play() {
        const investmentInput = await InputView.readInvestment();
        this.#game = new Game(investmentInput);
        const lottoes = this.#game.getLottoes();
        const lottoList = lottoes.map(lotto => lotto.getNumbers());
        OutputView.printGame(lottoList);
        const mainNumbersInput = await InputView.readMainGame();
        const bonusNumberInput = await InputView.readBonusGame();
        const result = this.#game.getResult(mainNumbersInput, bonusNumberInput);
        const percent = this.#game.getPercent(result);
        OutputView.printResult(result, percent);
    }
}

export default GameController;