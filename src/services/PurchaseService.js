import {validatePurchaseAmount} from '../utils/validators.js';
import {RULES} from '../constants/index.js';

export class PurchaseService {
    static calculateTicketCount(input) {
        const amount = validatePurchaseAmount(input);
        return amount / RULES.PRICE_PER_TICKET;
    }
}
