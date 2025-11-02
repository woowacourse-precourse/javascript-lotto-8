import {WinningNumbersService} from '../src/services/WinningNumbersService.js';
import {ERROR_MESSAGES} from '../src/constants/errors.js';

describe('당첨 번호 입력 및 검증', () => {
    test.each([
        ['1,2,3,4,5,6', [1, 2, 3, 4, 5, 6]],
        ['1, 2, 3, 4, 5, 6', [1, 2, 3, 4, 5, 6]],
        [' 1 , 2 , 3 , 4 , 5 , 6 ', [1, 2, 3, 4, 5, 6]],
    ])('입력값이 "%s"이면 유효한 6개 숫자 배열을 반환한다.', (input, expected) => {
        expect(WinningNumbersService.parse(input)).toEqual(expected);
    });

    test.each([
        ['1,2,3,4,5', ERROR_MESSAGES.WINNING_COUNT_INVALID],
        ['1,2,3,4,5,6,7', ERROR_MESSAGES.WINNING_COUNT_INVALID],
    ])('개수가 6개가 아니면 에러가 발생한다: "%s"', (input, expectedError) => {
        expect(() => WinningNumbersService.parse(input)).toThrow(expectedError);
    });

    test.each([
        ['1,,3,4,5,6', ERROR_MESSAGES.NUMBER_EMPTY_TOKEN],
    ])('빈 값이 포함되면 에러가 발생한다: "%s"', (input, expectedError) => {
        expect(() => WinningNumbersService.parse(input)).toThrow(expectedError);
    });

    test.each([
        ['1,a,3,4,5,6', ERROR_MESSAGES.NUMBER_NOT_NUMBER],
        ['1,2,3,4,5,6.5', ERROR_MESSAGES.NUMBER_NOT_NUMBER],
    ])('숫자가 아닌 토큰이 있으면 에러가 발생한다: "%s"', (input, expectedError) => {
        expect(() => WinningNumbersService.parse(input)).toThrow(expectedError);
    });

    test.each([
        ['0,1,2,3,4,45', ERROR_MESSAGES.NUMBER_OUT_OF_RANGE],
        ['1,2,3,4,5,46', ERROR_MESSAGES.NUMBER_OUT_OF_RANGE],
    ])('범위를 벗어나면 에러가 발생한다: "%s"', (input, expectedError) => {
        expect(() => WinningNumbersService.parse(input)).toThrow(expectedError);
    });

    test.each([
        ['1,2,3,4,5,5', ERROR_MESSAGES.NUMBER_DUPLICATED],
    ])('중복 값이 있으면 에러가 발생한다: "%s"', (input, expectedError) => {
        expect(() => WinningNumbersService.parse(input)).toThrow(expectedError);
    });
});
