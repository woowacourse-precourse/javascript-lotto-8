import { ERROR_MESSAGES } from "../constants/message.js"

export default class LottoModel{
    static isValidAmount(amount){
        if(amount%1000 != 0){
            throw new Error(`[Error]:${ERROR_MESSAGES.ERROR_INVALID_AMOUNT_UNIT}`)
        }
        return amount/1000;
    }
}