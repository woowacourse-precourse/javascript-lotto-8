import { Console } from '@woowacourse/mission-utils';

class InputView {
    static async readInvestment() {
        const investment = await Console.readLineAsync('구입금액을 입력해 주세요.');

        return investment
    }

    static async readMainGame() {
        const mainGame = await Console.readLineAsync('당첨 번호를 입력해 주세요.');

        return mainGame;
    }

    static async readBonusGame() {
        const bonusGame = await Console.readLineAsync('보너스 번호를 입력해 주세요.');
        
        return bonusGame;
    }
}

export default InputView;