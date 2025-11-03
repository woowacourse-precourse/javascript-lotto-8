import {Lotto} from '../src/models/Lotto.js';
import {ERROR_MESSAGES} from '../src/constants/errors.js';

describe('로또 클래스 테스트', () => {
    test('로또 번호의 개수가 6개가 넘어가면 예외가 발생한다.', () => {
        expect(() => {
            new Lotto([1, 2, 3, 4, 5, 6, 7]);
        }).toThrow(ERROR_MESSAGES.LOTTO_COUNT_INVALID);
    });

    test('로또 번호에 중복된 숫자가 있으면 예외가 발생한다.', () => {
        expect(() => {
            new Lotto([1, 2, 3, 4, 5, 5]);
        }).toThrow(ERROR_MESSAGES.NUMBER_DUPLICATED);
    });

    test('로또 번호에 숫자가 아닌 값이 포함되면 예외가 발생한다.', () => {
        expect(() => {
            new Lotto([1, 'a', 3, 4, 5, 6]);
        }).toThrow(ERROR_MESSAGES.NUMBER_NOT_NUMBER);
    });

    test('로또 번호가 1 미만이거나 45 초과일 경우 예외가 발생한다.', () => {
        expect(() => {
            new Lotto([0, 2, 3, 4, 5, 6]);
        }).toThrow(ERROR_MESSAGES.NUMBER_OUT_OF_RANGE);

        expect(() => {
            new Lotto([1, 2, 3, 4, 5, 46]);
        }).toThrow(ERROR_MESSAGES.NUMBER_OUT_OF_RANGE);
    });

    test('유효한 로또 번호 배열이면 정상적으로 생성된다.', () => {
        const lotto = new Lotto([8, 21, 23, 41, 42, 43]);
        expect(lotto.getNumbers()).toEqual([8, 21, 23, 41, 42, 43]);
    });

    test('입력 순서대로 저장된다. (정렬하지 않음)', () => {
        const lotto = new Lotto([45, 1, 30, 10, 5, 25]);
        expect(lotto.getNumbers()).toEqual([45, 1, 30, 10, 5, 25]);
    });

    test('당첨 번호와의 일치 개수를 계산한다.', () => {
        const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
        expect(lotto.countMatches([1, 2, 3, 7, 8, 9])).toBe(3);
        expect(lotto.countMatches([1, 2, 3, 4, 5, 6])).toBe(6);
        expect(lotto.countMatches([7, 8, 9, 10, 11, 12])).toBe(0);
    });

    test('특정 번호 포함 여부를 확인한다.', () => {
        const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
        expect(lotto.hasNumber(1)).toBe(true);
        expect(lotto.hasNumber(7)).toBe(false);
    });
});