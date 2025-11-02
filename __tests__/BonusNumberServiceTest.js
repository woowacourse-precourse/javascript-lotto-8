import {BonusNumberService} from '../src/services/BonusNumberService.js';
import {ERROR_MESSAGES} from '../src/constants/errors.js';

describe('보너스 번호 입력 및 검증', () => {
    test.each([
        ['7', [1, 2, 3, 4, 5, 6], 7],
        [' 45 ', [1, 10, 20, 30, 35, 40], 45],
    ])('입력값이 "%s"이고 당첨 번호가 %j이면 보너스 번호 %d를 반환한다.', (input, winning, expected) => {
        expect(BonusNumberService.parse(input, winning)).toBe(expected);
    });

    test.each([
        ['a', [1, 2, 3, 4, 5, 6], ERROR_MESSAGES.BONUS_NOT_NUMBER],
        ['  ', [1, 2, 3, 4, 5, 6], ERROR_MESSAGES.BONUS_NOT_NUMBER],
        ['7.5', [1, 2, 3, 4, 5, 6], ERROR_MESSAGES.BONUS_NOT_NUMBER],
    ])('보너스 번호가 숫자가 아니면 에러가 발생한다: "%s"', (input, winning, err) => {
        expect(() => BonusNumberService.parse(input, winning)).toThrow(err);
    });

    test.each([
        ['0', [1, 2, 3, 4, 5, 6], ERROR_MESSAGES.BONUS_OUT_OF_RANGE],
        ['46', [1, 2, 3, 4, 5, 6], ERROR_MESSAGES.BONUS_OUT_OF_RANGE],
    ])('보너스 번호가 범위를 벗어나면 에러가 발생한다: "%s"', (input, winning, err) => {
        expect(() => BonusNumberService.parse(input, winning)).toThrow(err);
    });

    test.each([
        ['1', [1, 2, 3, 4, 5, 6], ERROR_MESSAGES.BONUS_DUPLICATED_WITH_WINNING],
        ['45', [10, 20, 30, 35, 40, 45], ERROR_MESSAGES.BONUS_DUPLICATED_WITH_WINNING],
    ])('보너스 번호가 당첨 번호와 중복되면 에러가 발생한다: "%s"', (input, winning, err) => {
        expect(() => BonusNumberService.parse(input, winning)).toThrow(err);
    });
});
