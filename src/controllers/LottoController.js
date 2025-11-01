import InputView from "../views/InputView.js";
import LottoModel from "../models/LottoModel.js";
import { Console } from "@woowacourse/mission-utils";

export default class LottoController{
    static async run(){
        try{
            const AMOUNT = await InputView.readPurchaseAmount();
            const NUMOFLOTTO = LottoModel.isValidAmount(AMOUNT);
        }catch(error){
            Console.print(error.message);
        }
    }
}