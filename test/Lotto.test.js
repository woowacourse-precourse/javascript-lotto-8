import Lotto from "../src/Lotto";

describe('Lotto 클래스 테스트', () => {
    test('로또 번호가 6개가 아니면 예외가 발생한다', () => {
        expect(() => new Lotto([1, 2, 3, 4, 5])).toThrow('[ERROR]');
    });

    test('로또 번호에 중복된 숫자가 있으면 예외가 발생한다', () => {
        expect(() => new Lotto([1, 2, 3, 4, 5, 5])).toThrow('[ERROR]');
    });

    test('로또 번호가 1~45 범위를 벗어나면 예외가 발생한다.', () => {
        expect(() => new Lotto([1, 2, 3, 4, 5, 46])).toThrow('[ERROR]');
    });

    test('로또 번호가 1보다 작은 숫자가 있으면 예외가 발생한다.', () => {
        expect(() => new Lotto([0, 1, 2, 3, 4, 5])).toThrow('[ERROR]');
    });

    test('유효한 로또 번호가 주어지면 인스턴스를 생성한다.', () => {
        const numbers = [1, 2, 3, 4, 5, 6];
        const lotto = new Lotto(numbers);
        expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
    });

    test('로또 번호는 생성 시 오름차순으로 정렬된다.', () => {
        const numbers = [6, 5, 4, 3, 2, 1];
        const lotto = new Lotto(numbers);
        expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
    });
});