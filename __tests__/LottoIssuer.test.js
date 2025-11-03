import { Random } from '@woowacourse/mission-utils';

import Lotto from '../src/Lotto.js';
import LottoIssuer from '../src/LottoIssuer.js';
import { LOTTO_RULES } from '../src/Constant.js';

jest.mock('@woowacourse/mission-utils', () => ({
  Random: {
    pickUniqueNumbersInRange: jest.fn(),
  },
}));

describe('LottoIssuer (로또 발행자) 테스트', () => {
  beforeEach(() => {
    Random.pickUniqueNumbersInRange.mockClear();
  });

  test('구입 금액만큼 정확한 개수의 로또를 발행한다.', () => {
    // given
    const purchaseAmount = 8000;
    const expectedCount = 8;

    Random.pickUniqueNumbersInRange.mockReturnValue([1, 2, 3, 4, 5, 6]);

    // when
    const lottos = LottoIssuer.publishLottos(purchaseAmount);

    // then
    expect(lottos.length).toBe(expectedCount);
    expect(Random.pickUniqueNumbersInRange).toHaveBeenCalledTimes(expectedCount);
  });

  test('Random API를 정확한 인자(1, 45, 6)로 호출한다.', () => {
    // given
    const purchaseAmount = 1000;
    Random.pickUniqueNumbersInRange.mockReturnValue([1, 2, 3, 4, 5, 6]);

    // when
    LottoIssuer.publishLottos(purchaseAmount);

    // then
    expect(Random.pickUniqueNumbersInRange).toHaveBeenCalledTimes(1);
    expect(Random.pickUniqueNumbersInRange).toHaveBeenCalledWith(
      LOTTO_RULES.MIN_NUMBER,
      LOTTO_RULES.MAX_NUMBER,
      LOTTO_RULES.NUMBERS_COUNT,
    );
  });

  test('발행된 로또는 Lotto 클래스의 인스턴스여야 한다.', () => {
    // given
    const purchaseAmount = 1000;
    Random.pickUniqueNumbersInRange.mockReturnValue([1, 2, 3, 4, 5, 6]);

    // when
    const lottos = LottoIssuer.publishLottos(purchaseAmount);

    // then
    expect(lottos[0]).toBeInstanceOf(Lotto);
  });
});