import Game from './Game.js';
import InputView from './InputView.js';
import OutputView from './OutputView.js';
import Validator from './Validator.js';

class GameController {
    #game;

    async play() {
        const investmentInput = await InputView.readInvestment();
        Validator.validateInvestment(investmentInput);
        this.#game = new Game(investmentInput);
        const lottoes = this.#game.getLottoes();
        const lottoList = lottoes.map(lotto => lotto.getNumbers());
        OutputView.printGame(lottoList);
        const mainNumbersInput = await InputView.readMainGame();
        const mainNumbers = Validator.validateMainNumbers(mainNumbersInput);
        const bonusNumberInput = await InputView.readBonusGame();
        Validator.validateBonusNumber(bonusNumberInput, mainNumbers);
        const result = this.#game.getResult(mainNumbersInput, bonusNumberInput);
        const percent = this.#game.getPercent(result);
        OutputView.printResult(result, percent);
    }
}

export default GameController;