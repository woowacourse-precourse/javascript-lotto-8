import Game from '../model/Game.js';
import InputView from '../view/InputView.js';
import OutputView from '../view/OutputView.js';
import Validator from '../utils/Validator.js';

class GameController {
    #game;

    async play() {
        await this.#purchaseLotto();
        const { mainNumbers, mainNumbersInput } = await this.#getMainNumbers();
        const bonusNumberInput = await this.#getBonusNumber(mainNumbers);

        this.#getGameResults(mainNumbersInput, bonusNumberInput);
    }

    async #purchaseLotto() {
        const investmentInput = await InputView.readInvestment();
        Validator.validateInvestment(investmentInput);

        this.#game = new Game(investmentInput);

        const lottoes = this.#game.getLottoes();
        const lottoList = lottoes.map(lotto => lotto.getNumbers());
        OutputView.printGame(lottoList);
    }

    async #getMainNumbers() {
        const mainNumbersInput = await InputView.readMainGame();
        const mainNumbers = Validator.validateMainNumbers(mainNumbersInput);

        return { mainNumbers, mainNumbersInput };
    }

    async #getBonusNumber(mainNumbers) {
        const bonusNumberInput = await InputView.readBonusGame();
        Validator.validateBonusNumber(bonusNumberInput, mainNumbers);

        return bonusNumberInput;
    }

    #getGameResults(mainNumbersInput, bonusNumberInput) {
        const result = this.#game.getResult(mainNumbersInput, bonusNumberInput);
        const percent = this.#game.getPercent(result);
        OutputView.printResult(result, percent);
    }
}

export default GameController;