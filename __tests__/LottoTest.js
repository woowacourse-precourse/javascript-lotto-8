import Lotto from '../src/Lotto';

describe('로또 클래스 테스트', () => {
  test('로또 번호의 개수가 6개가 넘어가면 예외가 발생한다.', () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 6, 7]);
    }).toThrow('[ERROR]');
  });

  // TODO: 테스트가 통과하도록 프로덕션 코드 구현
  test('로또 번호에 중복된 숫자가 있으면 예외가 발생한다.', () => {
    expect(() => {
      new Lotto([1, 2, 3, 4, 5, 5]);
    }).toThrow('[ERROR]');
  });

  // TODO: 추가 기능 구현에 따른 테스트 코드 작성
  test.each([
    [[1, 2, 3, 4, 5, 55], '범위 초과'],
    [[0, 2, 3, 4, 5, 6], '범위 미만'],
    [[1, 2, 3, 4, 5, 3.5], '정수 아님'],
  ])('잘못된 로또 번호 %s (%s)일 경우 예외 발생가 발생한다.', (numbers) => {
    expect(() => new Lotto(numbers)).toThrow('[ERROR]');
  });

  test('로또 번호에 중복된 숫자가 없으면 정상적으로 로또 번호가 저장된다.', () => {
    const numbers = [1, 2, 3, 4, 5, 6];
    const lotto = new Lotto(numbers);
    expect(lotto.getNumbers()).toEqual(numbers);
  });

  test.each([
    { winningNumbers: [1, 2, 3, 7, 8, 9], expected: 3 },
    { winningNumbers: [4, 5, 6, 7, 8, 9], expected: 3 },
    { winningNumbers: [10, 11, 12, 13, 14, 15], expected: 0 },
    { winningNumbers: [1, 2, 3, 4, 5, 6], expected: 6 },
  ])(
    'countMatchingNumbers()가 $winningNumbers 에서 $expected 개 일치 수를 반환해야 한다',
    ({ winningNumbers, expected }) => {
      const numbers = [1, 2, 3, 4, 5, 6];
      const lotto = new Lotto(numbers);
      expect(lotto.countMatchingNumbers(winningNumbers)).toBe(expected);
    }
  );

  test('getNumbers()가 생성된 로또 번호를 반환한다.', () => {
    const numbers = [6, 5, 4, 3, 2, 1];
    const lotto = new Lotto(numbers);
    expect(lotto.getNumbers()).toEqual(numbers);
  });
});
