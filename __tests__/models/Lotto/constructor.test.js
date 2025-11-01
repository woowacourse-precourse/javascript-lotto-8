import Lotto from '../../../src/Lotto';

describe('Lotto 클래스 - 생성자', () => {
  test('생성시 전달된 번호를 오름차순으로 정렬해 저장해야한다.', () => {
    // given
    // when
    const lotto = new Lotto([6, 1, 3, 2, 5, 4]);

    // then
    expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test('생성 후 반환받은 배열을 수정해도 내부 상태는 변하지 않아야 한다.(방어적 복사).', () => {
    const lotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const copy = lotto.getNumbers();

    copy.push(99); // 외부 배열 조작

    expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test('생성 시 전달된 원본 배열을 나중에 수정해도 내부 상태는 변하지 않아야 한다.(입력 방어적 복사).', () => {
    const original = [6, 1, 3, 2, 5, 4];
    const lotto = new Lotto(original);

    original.sort((a, b) => b - a); // 외부 원본 배열을 뒤늦게 변경

    expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]); // 내부는 영향 없음
  });

  test('로또 번호의 개수가 6개가 아니면 예외가 발생해야 한다.', () => {
    expect(() => new Lotto([1, 2, 3, 4, 5])).toThrow('[ERROR]');
  });
});
