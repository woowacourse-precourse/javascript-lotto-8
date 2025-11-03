import {validatePurchaseAmount, parseWinningNumbers, validateBonusNumber} from '../src/utils/validators.js';
import {ERROR_MESSAGES} from '../src/constants/index.js';

describe('validatePurchaseAmount', () => {
    test('정상적인 구입 금액을 검증한다.', () => {
        expect(validatePurchaseAmount('1000')).toBe(1000);
        expect(validatePurchaseAmount('5000')).toBe(5000);
        expect(validatePurchaseAmount('10000')).toBe(10000);
    });

    test.each([
        ['', ERROR_MESSAGES.AMOUNT_NOT_NUMBER],
        ['abc', ERROR_MESSAGES.AMOUNT_NOT_NUMBER],
        ['1000.5', ERROR_MESSAGES.AMOUNT_NOT_INTEGER],
        ['0', ERROR_MESSAGES.AMOUNT_NOT_POSITIVE],
        ['-1000', ERROR_MESSAGES.AMOUNT_NOT_POSITIVE],
        ['1500', ERROR_MESSAGES.AMOUNT_NOT_THOUSANDS],
        ['999', ERROR_MESSAGES.AMOUNT_NOT_THOUSANDS],
    ])('잘못된 구입 금액 "%s"에 대해 예외를 발생시킨다.', (input, expectedMessage) => {
        expect(() => validatePurchaseAmount(input)).toThrow(expectedMessage);
    });
});

describe('parseWinningNumbers', () => {
    test('정상적인 당첨 번호를 파싱한다.', () => {
        expect(parseWinningNumbers('1,2,3,4,5,6')).toEqual([1, 2, 3, 4, 5, 6]);
        expect(parseWinningNumbers('10, 20, 30, 40, 41, 42')).toEqual([10, 20, 30, 40, 41, 42]);
    });

    test('당첨 번호가 6개가 아니면 예외를 발생시킨다.', () => {
        expect(() => parseWinningNumbers('1,2,3,4,5')).toThrow(ERROR_MESSAGES.WINNING_COUNT_INVALID);
        expect(() => parseWinningNumbers('1,2,3,4,5,6,7')).toThrow(ERROR_MESSAGES.WINNING_COUNT_INVALID);
    });

    test('빈 토큰이 있으면 예외를 발생시킨다.', () => {
        expect(() => parseWinningNumbers('1,2,3,4,5,')).toThrow(ERROR_MESSAGES.NUMBER_EMPTY_TOKEN);
        expect(() => parseWinningNumbers('1,2,,4,5,6')).toThrow(ERROR_MESSAGES.NUMBER_EMPTY_TOKEN);
    });

    test('숫자가 아닌 값이 있으면 예외를 발생시킨다.', () => {
        expect(() => parseWinningNumbers('1,2,3,4,5,a')).toThrow(ERROR_MESSAGES.NUMBER_NOT_NUMBER);
        expect(() => parseWinningNumbers('1,2,3,4,5,6.5')).toThrow(ERROR_MESSAGES.NUMBER_NOT_NUMBER);
    });

    test('범위를 벗어난 숫자가 있으면 예외를 발생시킨다.', () => {
        expect(() => parseWinningNumbers('0,2,3,4,5,6')).toThrow(ERROR_MESSAGES.NUMBER_OUT_OF_RANGE);
        expect(() => parseWinningNumbers('1,2,3,4,5,46')).toThrow(ERROR_MESSAGES.NUMBER_OUT_OF_RANGE);
    });

    test('중복된 숫자가 있으면 예외를 발생시킨다.', () => {
        expect(() => parseWinningNumbers('1,2,3,4,5,5')).toThrow(ERROR_MESSAGES.NUMBER_DUPLICATED);
        expect(() => parseWinningNumbers('1,1,2,3,4,5')).toThrow(ERROR_MESSAGES.NUMBER_DUPLICATED);
    });
});

describe('validateBonusNumber', () => {
    const winningNumbers = [1, 2, 3, 4, 5, 6];

    test('정상적인 보너스 번호를 검증한다.', () => {
        expect(validateBonusNumber('7', winningNumbers)).toBe(7);
        expect(validateBonusNumber('45', winningNumbers)).toBe(45);
    });

    test('빈 값이면 예외를 발생시킨다.', () => {
        expect(() => validateBonusNumber('', winningNumbers)).toThrow(ERROR_MESSAGES.BONUS_NOT_NUMBER);
    });

    test('숫자가 아니면 예외를 발생시킨다.', () => {
        expect(() => validateBonusNumber('abc', winningNumbers)).toThrow(ERROR_MESSAGES.BONUS_NOT_NUMBER);
        expect(() => validateBonusNumber('7.5', winningNumbers)).toThrow(ERROR_MESSAGES.BONUS_NOT_NUMBER);
    });

    test('범위를 벗어나면 예외를 발생시킨다.', () => {
        expect(() => validateBonusNumber('0', winningNumbers)).toThrow(ERROR_MESSAGES.BONUS_OUT_OF_RANGE);
        expect(() => validateBonusNumber('46', winningNumbers)).toThrow(ERROR_MESSAGES.BONUS_OUT_OF_RANGE);
    });

    test('당첨 번호와 중복되면 예외를 발생시킨다.', () => {
        expect(() => validateBonusNumber('1', winningNumbers)).toThrow(ERROR_MESSAGES.BONUS_DUPLICATED_WITH_WINNING);
        expect(() => validateBonusNumber('6', winningNumbers)).toThrow(ERROR_MESSAGES.BONUS_DUPLICATED_WITH_WINNING);
    });
});
