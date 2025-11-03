import InputView from "../views/InputView.js";
import LottoModel from "../models/LottoModel.js";
import { Console } from "@woowacourse/mission-utils";
import { NUM } from "../constants/message.js";

export default class LottoController{
    static async run(){
        try{
            const AMOUNT = await InputView.readPurchaseAmount();
            const NUMOFLOTTO = LottoModel.isValidAmount(AMOUNT);
            const MY_LOTTOS = LottoModel.generateLottoNumbers(NUMOFLOTTO);
        }catch(error){
            Console.print(error.message);
        }
    }
}