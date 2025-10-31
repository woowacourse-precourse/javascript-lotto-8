import { Console } from "@woowacourse/mission-utils";
import { LOTTO_PRICE } from "./data.js";
import InputView from "./InputView.js";
import Lotto from "./Lotto.js";
import LottoMachine from "./LottoMachine.js";
import LottoResult from "./LottoResult.js";
import PrintView from "./PrintView.js";

class LottoController {
    #purchasePrice;
    #lottoCount;
    #lottos;
    #winningLotto;
    #bonusNumber;
    #resultStatistics
    #totalPrize;
    #profitRate;

    constructor() {
        this.#purchasePrice = 0;
        this.#lottoCount = 0;
        this.#lottos = [];
    }

    #calculateLottoCount = (purchasePrice) => {
        return purchasePrice / LOTTO_PRICE;
    }

    #validatePurchasePrice = (price) => {
        if(Number.isNaN(price)){
            throw new Error("[ERROR] 구입 금액을 숫자로 입력해주세요.");
        }

        if(!Number.isInteger(price) || price < 0){
            throw new Error("[ERROR] 구입 금액을 양의 정수로 입력해주세요.");
        }

        if(price % 1000 !== 0){
            throw new Error("[ERROR] 구입 금액을 1,000원 단위로 입력해주세요.");
        }
    }

    run = async () => {
        try{
            this.#purchasePrice = await InputView.inputPurchasePrice();
            this.#validatePurchasePrice(this.#purchasePrice);

            this.#lottoCount = this.#calculateLottoCount(this.#purchasePrice);
            this.#lottos = LottoMachine.generateMultipleLotto(this.#lottoCount);
            PrintView.printLottoCount(this.#lottoCount);
            PrintView.printMultipleLottos(this.#lottos);

            const winningNumbers = await InputView.inputWinningNumbers();
            this.#winningLotto = new Lotto(winningNumbers);
            const bonusNumber = await InputView.inputBonusNumber();
            this.#bonusNumber = bonusNumber;
            Lotto.validateBonusNumber(bonusNumber, winningNumbers);
            this.processResult();
        } catch (error){
            PrintView.printError(error.message);
        }
    }

    processResult = () => {
        const matchResult = LottoResult.calculateMultipleLottosMatchCount(this.#lottos, this.#winningLotto, this.#bonusNumber);
        this.#resultStatistics = LottoResult.calculateStatistics(matchResult);
        this.#totalPrize = LottoResult.calculateTotalPrize(this.#resultStatistics);
        this.#profitRate = LottoResult.calculateProfitRate(this.#totalPrize, this.#purchasePrice);

        PrintView.printLottoStatistics(this.#resultStatistics, this.#profitRate);
    }    
}

export default LottoController;