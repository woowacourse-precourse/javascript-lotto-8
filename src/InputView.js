import { Console } from '@woowacourse/mission-utils';

class InputView {
    static async readInvestment() {
        const investment = await Console.readLineAsync('구입금액을 입력해 주세요.\n');

        return investment
    }

    static async readMainGame() {
        const mainGame = await Console.readLineAsync('\n당첨 번호를 입력해 주세요.\n');

        return mainGame;
    }

    static async readBonusGame() {
        const bonusGame = await Console.readLineAsync('\n보너스 번호를 입력해 주세요.\n');
        
        return bonusGame;
    }
}

export default InputView;