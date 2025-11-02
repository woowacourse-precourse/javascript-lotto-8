import { MissionUtils } from '@woowacourse/mission-utils';
import LottoGenerator from '../../../src/models/LottoGenerator';
import Lotto from '../../../src/Lotto';

describe('LottoGenerator 클래스 - generate', () => {
  let randomSpy;

  beforeEach(() => {
    randomSpy = jest.spyOn(MissionUtils.Random, 'pickUniqueNumbersInRange');
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  test('Lotto 인스턴스를 반환해야 한다.', () => {
    // given
    randomSpy.mockReset().mockReturnValueOnce([22, 33, 45, 37, 3, 1]);

    // when
    const lotto = LottoGenerator.generate();

    // then
    expect(lotto).toBeInstanceOf(Lotto);
    expect(lotto.getNumbers()).toEqual([1, 3, 22, 33, 37, 45]);
    expect(randomSpy).toHaveBeenCalledWith(1, 45, 6);
  });

  test('여러 번 호출 시 매번 Random 결과를 사용한다.', () => {
    // 각 호출마다 다른 결과를 순차적으로 반환하도록 설정
    randomSpy
      .mockReset()
      .mockReturnValueOnce([6, 5, 4, 3, 2, 1])
      .mockReturnValueOnce([10, 9, 8, 7, 6, 5]);

    const lottoA = LottoGenerator.generate();
    const lottoB = LottoGenerator.generate();

    expect(lottoA.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
    expect(lottoB.getNumbers()).toEqual([5, 6, 7, 8, 9, 10]);
    expect(MissionUtils.Random.pickUniqueNumbersInRange).toHaveBeenCalledTimes(
      2
    );
  });
});
