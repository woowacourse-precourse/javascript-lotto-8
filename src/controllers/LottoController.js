import InputView from "../views/InputView.js";
import LottoModel from "../models/LottoModel.js";
import { Console } from "@woowacourse/mission-utils";
import { NUM } from "../constants/message.js";
import Lotto from "../Lotto.js";

export default class LottoController{
    static async run(){
        try{
            const AMOUNT = await InputView.readPurchaseAmount();
            const NUMOFLOTTO = LottoModel.isValidAmount(AMOUNT);
            const MY_LOTTOS = LottoModel.generateLottoNumbers(NUMOFLOTTO);
            const WINNING_NUMBERS = await InputView.readWinningNumbers();
            const WINNING_NUMBER = new Lotto(LottoModel.parseWinningNumbers(WINNING_NUMBERS));
            const BONUS_NUMBER = await InputView.readBonusNumber();
            LottoModel.isValidBonusNumber(WINNING_NUMBERS,BONUS_NUMBER);
        }catch(error){
            Console.print(error.message);
        }
    }
}