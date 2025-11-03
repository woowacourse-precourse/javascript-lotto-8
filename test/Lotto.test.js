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
})