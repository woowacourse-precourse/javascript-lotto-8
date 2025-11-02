import { Random } from '@woowacourse/mission-utils';
import { RULES } from '../constants/index.js';
import { Lotto } from '../models/Lotto.js';

const generateSingleTicket = () => {
    const numbers = Random.pickUniqueNumbersInRange(
        RULES.NUMBER_MIN,
        RULES.NUMBER_MAX,
        RULES.NUMBERS_PER_TICKET
    );
    return new Lotto(numbers);
};

export const LottoService = {
    generateTickets(purchaseCount) {
        return Array.from({ length: purchaseCount }, () => generateSingleTicket());
    },
};