import {RULES} from '../constants/index.js';
import {validatePurchaseAmount} from '../utils/validators.js';

export const PurchaseService = {
    calculateTicketCount(input) {
        const amount = validatePurchaseAmount(input);
        return Math.floor(amount / RULES.PRICE_PER_TICKET);
    },
};