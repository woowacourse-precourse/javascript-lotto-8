import { Console } from '@woowacourse/mission-utils';
import { INPUT_MESSAGES } from '../constants/Constants.js';

class InputView {
    static async readInvestment() {
        const investment = await Console.readLineAsync(INPUT_MESSAGES.INPUT_INVESTMENT);

        return investment
    }

    static async readMainGame() {
        const mainGame = await Console.readLineAsync(INPUT_MESSAGES.INPUT_MAIN_GAME);

        return mainGame;
    }

    static async readBonusGame() {
        const bonusGame = await Console.readLineAsync(INPUT_MESSAGES.INPUT_BONUS_GAME);
        
        return bonusGame;
    }
}

export default InputView;