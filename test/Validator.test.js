import Validator from "../src/Validator";

describe('Validator 테스트', () => {
    describe('구입 금액 검증', () => {
        test('숫자가 아니면 예외 발생', () => {
            expect(() => Validator.validatePurchaseAmount('1000j')).toThrow('[ERROR]');
        });
        test('1000원 미만이면 예외 발생', () => {
            expect(() => Validator.validatePurchaseAmount(500)).toThrow('[ERROR]');
        });
        test('1000원 단위가 아니면 예외 발생', () => {
            expect(() => Validator.validatePurchaseAmount(1500)).toThrow('[ERROR]');
        });
        test('유효한 금액', () => {
            expect(() => Validator.validatePurchaseAmount(2000)).not.toThrow();
        });
    });

    describe('보너스 번호 검증', () => {
        const winningNumbers = [1, 2, 3, 4, 5, 6];
        test('숫자가 아니면 예외 발생', () => {
            expect(() => Validator.validateBonusNumber('a', winningNumbers)).toThrow('[ERROR]');
        });
        test('범위를 벗어나면 예외 발생', () => {
            expect(() => Validator.validateBonusNumber(46, winningNumbers)).toThrow('[ERROR]');
        });
        test('당첨 번호와 중복되면 예외 발생', () => {
            expect(() => Validator.validateBonusNumber(6, winningNumbers)).toThrow('[ERROR]');
        });
        test('유효한 보너스 번호', () => {
            expect(() => Validator.validateBonusNumber(7, winningNumbers)).not.toThrow();
        });
    });
});