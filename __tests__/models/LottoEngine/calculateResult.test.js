import Lotto from '../../../src/Lotto';
import LottoEngine from '../../../src/models/LottoEngine';

describe('LottoEngine 클래스 - calculateResult', () => {
  test('각 등수별 당첨횟수를 계산한다.', () => {
    // given
    const lottos = [
      new Lotto([8, 21, 23, 41, 42, 43]),
      new Lotto([3, 5, 11, 16, 32, 38]),
      new Lotto([7, 11, 16, 35, 36, 44]),
      new Lotto([1, 8, 11, 31, 41, 42]),
      new Lotto([13, 14, 16, 38, 42, 45]),
      new Lotto([7, 11, 30, 40, 42, 43]),
      new Lotto([2, 13, 22, 32, 38, 45]),
      new Lotto([1, 3, 5, 14, 22, 45]), // 3개 일치 (5,000원)
      new Lotto([1, 2, 3, 4, 5, 7]), // 5개 + 보너스 번호 (2등)
    ];
    const winningLotto = new Lotto([1, 2, 3, 4, 5, 6]);
    const bonusNumber = 7;

    const expectedResult = { 3: 1, 4: 0, 5: 0, 5.5: 1, 6: 0 };

    // when
    const result = LottoEngine.calculateResult(
      lottos,
      winningLotto,
      bonusNumber
    );

    // then
    expect(result).toEqual(expectedResult);
  });
});
