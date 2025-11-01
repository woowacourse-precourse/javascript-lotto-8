import Lotto from './Lotto.js';

class Game {
    #lottoes = []

    constructor(money) {
        const gameCount = money / 1000;

        for (let i = 0; i < gameCount; i += 1) {
            const lotto = new Lotto();
            this.#lottoes.push(lotto);
        }
    }

    getLottoes() {
        return this.#lottoes;
    }
}

export default Game;