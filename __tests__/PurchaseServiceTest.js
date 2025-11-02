import {PurchaseService} from "../src/services/PurchaseService.js";
import {ERROR_MESSAGES} from "../src/constants/index.js";

describe('구입 금액 입력 및 검증', () => {
    test.each([
        ['8000', 8],
        ['  3000  ', 3],
        ['1000000', 1000],
    ])('입력값이 "%s"이면 구매 가능한 로또 개수가 %d장이다.', (input, expectedCount) => {
        const count = PurchaseService.calculateTicketCount(input);
        expect(count).toBe(expectedCount);
    });

    test.each([
        ['abc', ERROR_MESSAGES.AMOUNT_NOT_NUMBER],
        ['   ', ERROR_MESSAGES.AMOUNT_NOT_NUMBER],
        ['1000.5', ERROR_MESSAGES.AMOUNT_NOT_INTEGER],
        ['-1000', ERROR_MESSAGES.AMOUNT_NOT_POSITIVE],
        ['0', ERROR_MESSAGES.AMOUNT_NOT_POSITIVE],
        ['8500', ERROR_MESSAGES.AMOUNT_NOT_THOUSANDS],
    ])('입력값이 "%s"이면 "%s" 에러가 발생한다.', (input, expectedError) => {
        expect(() => PurchaseService.calculateTicketCount(input)).toThrow(expectedError);
    });
});
