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
            const MY_LOTTOS_NUMBERS = MY_LOTTOS.map(n => n.numbers);
            const WINNING_NUMBERS = await InputView.readWinningNumbers();
            const WINNING_NUMBER = new Lotto(LottoModel.parseWinningNumbers(WINNING_NUMBERS));
            const BONUS_NUMBER = await InputView.readBonusNumber();
            LottoModel.isValidBonusNumber(WINNING_NUMBERS,BONUS_NUMBER);
            const WINNING_TICKETS=LottoModel.countWinningTickets(MY_LOTTOS_NUMBERS,WINNING_NUMBER.numbers,BONUS_NUMBER,NUMOFLOTTO);
            const ROI = LottoModel.calROI(WINNING_TICKETS,AMOUNT);
        }catch(error){
            Console.print(error.message);
        }
    }
}