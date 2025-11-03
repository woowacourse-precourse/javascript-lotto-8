import Validator from '../src/utils/Validator';

describe('로또 구매 비용의 입력이 특이한 경우', () => {
    test('로또 구매 비용이 숫자가 아닌 경우 예외를 발생시킨다.', () => {
        const input = '';
        expect(() => Validator.validateInvestment(input))
            .toThrow('[ERROR]');
    }),
    test('로또 구매 비용이 0원 경우 예외를 발생시킨다.', () => {
        const input = '0';
        expect(() => Validator.validateInvestment(input))
            .toThrow('[ERROR]');
    }),
    test('로또 구매 비용이 0원 미만인 경우 예외를 발생시킨다.', () => {
        const input = '-3000';
        expect(() => Validator.validateInvestment(input))
            .toThrow('[ERROR]');
    }),
    test('로또 구매 비용이 1000원 단위가 아닌 경우 예외를 발생시킨다.', () => {
        const input = '8341';
        expect(() => Validator.validateInvestment(input))
            .toThrow('[ERROR]');
    }),
    test('로또 구매 비용이 정수가 아닌 경우 예외를 발생시킨다.', () => {
        const input = '8000.3';
        expect(() => Validator.validateInvestment(input))
            .toThrow('[ERROR]');
    })
})

describe('당첨 번호나 보너스 번호의 입력이 특이한 경우', () => {
    test('당첨 번호에 입력이 없는 경우 예외를 발생시킨다.', () => {
        const input = '';
        expect(() => Validator.validateMainNumbers(input))
            .toThrow('[ERROR]');
    }),
    test('보너스 번호에 입력이 없는 경우 예외를 발생시킨다.', () => {
        const input = '';
        expect(() => Validator.validateBonusNumber(input))
            .toThrow('[ERROR]');
    }),
    test('당첨 번호가 6개가 아닌 경우 예외를 발생시킨다.', () => {
        const input = '1,2,3,4,5';
        expect(() => Validator.validateMainNumbers(input))
            .toThrow('[ERROR]');
    }),
    test('보너스 번호가 1개가 아닌 경우 예외를 발생시킨다.', () => {
        const input = '1,2';
        expect(() => Validator.validateBonusNumber(input))
            .toThrow('[ERROR]');
    }),
    test('당첨 번호에 숫자가 아닌 값이 있는 경우 예외를 발생시킨다.', () => {
        const input = '1,2,3,a,5,6';
        expect(() => Validator.validateMainNumbers(input))
            .toThrow('[ERROR]');
    }),
    test('당첨 번호에 숫자가 아닌 값이 있는 경우 예외를 발생시킨다.', () => {
        const input = '1,2,3,,5,6';
        expect(() => Validator.validateMainNumbers(input))
            .toThrow('[ERROR]');
    }),
    test('보너스 번호가 숫자가 아닌 경우 예외를 발생시킨다.', () => {
        const input = 'a';
        expect(() => Validator.validateBonusNumber(input))
            .toThrow('[ERROR]');
    }),
    test('당첨 번호에 숫자가 범위 값이 아닌 경우 예외를 발생시킨다.', () => {
        const input = '1,2,3,400,5,6';
        expect(() => Validator.validateMainNumbers(input))
            .toThrow('[ERROR]');
    }),
    test('보너스 번호가 범위 값이 아닌 경우 예외를 발생시킨다.', () => {
        const input = '400';
        expect(() => Validator.validateBonusNumber(input))
            .toThrow('[ERROR]');
    }),
    test('당첨 번호 내부에서 중복이 있는 경우 예외를 발생시킨다.', () => {
        const input = '1,2,3,3,4,5';
        expect(() => Validator.validateMainNumbers(input))
            .toThrow('[ERROR]');
    }),
    test('보너스 번호가 당첨 번호에 있는 경우 예외를 발생시킨다.', () => {
        const mainInput = new Set([1, 2, 3, 4, 5, 6]);
        const input = '3';
        expect(() => Validator.validateBonusNumber(input, mainInput))
            .toThrow('[ERROR]');
    }),
    test('구분자 등의 입력 형식이 올바르지 않은 경우 예외를 발생시킨다.', () => {
        const input = '1/2/3/4/5/6';
        expect(() => Validator.validateMainNumbers(input))
            .toThrow('[ERROR]');
    })
})