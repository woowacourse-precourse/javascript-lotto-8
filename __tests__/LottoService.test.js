import { MissionUtils } from '@woowacourse/mission-utils';
import LottoService from '../src/service/LottoService.js';
import Money from '../src/model/Money.js';
import { LOTTO } from '../src/constant/index.js';

jest.mock('@woowacourse/mission-utils', () => ({
  MissionUtils: {
    Random: {
      pickUniqueNumbersInRange: jest.fn(),
    },
  },
}));

describe('LottoService 클래스 테스트', () => {
  test('금액에 따라 올바른 개수의 Lotto를 발행한다.', () => {
    // given
    const money = Money.of(LOTTO.PRICE * 3);
    const lottoService = new LottoService({ money });

    // when
    MissionUtils.Random.pickUniqueNumbersInRange
      .mockReturnValueOnce([1, 2, 3, 4, 5, 6])
      .mockReturnValueOnce([30, 11, 29, 12, 1, 5])
      .mockReturnValueOnce([18, 11, 3, 8, 45, 32]);
    lottoService.buy();

    // then
    expect(MissionUtils.Random.pickUniqueNumbersInRange).toHaveBeenCalledTimes(
      3
    );
  });
});
