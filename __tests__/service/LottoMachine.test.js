import { MissionUtils } from '@woowacourse/mission-utils';
import LottoMachine from '../../src/service/LottoMachine.js';
import Lotto from '../../src/domain/Lotto.js';

describe('LottoMachine 서비스 클래스', () => {
  let mockPickUniqueNumbers;

  beforeEach(() => {
    mockPickUniqueNumbers = jest.fn();
    MissionUtils.Random.pickUniqueNumbersInRange = mockPickUniqueNumbers;
  });

  describe('publishOne 메서드는', () => {
    test('로또 한 장을 발행한다.', () => {
      // given
      const randomNumbers = [8, 21, 23, 41, 42, 43];
      mockPickUniqueNumbers.mockReturnValue(randomNumbers);

      // when
      const lotto = LottoMachine.publishOne();

      // then
      expect(lotto).toBeInstanceOf(Lotto);
      expect(lotto.numbers).toEqual([8, 21, 23, 41, 42, 43]);
    });

    test('올바른 범위로 랜덤 번호를 생성한다.', () => {
      // given
      const randomNumbers = [1, 2, 3, 4, 5, 6];
      mockPickUniqueNumbers.mockReturnValue(randomNumbers);

      // when
      LottoMachine.publishOne();

      // then
      expect(mockPickUniqueNumbers).toHaveBeenCalledWith(1, 45, 6);
    });
  });

  describe('publish 메서드는', () => {
    test('지정된 개수만큼 로또를 발행한다.', () => {
      // given
      mockPickUniqueNumbers
        .mockReturnValueOnce([1, 2, 3, 4, 5, 6])
        .mockReturnValueOnce([7, 8, 9, 10, 11, 12])
        .mockReturnValueOnce([13, 14, 15, 16, 17, 18]);

      // when
      const lottos = LottoMachine.publish(3);

      // then
      expect(lottos).toHaveLength(3);
      expect(lottos[0]).toBeInstanceOf(Lotto);
      expect(lottos[1]).toBeInstanceOf(Lotto);
      expect(lottos[2]).toBeInstanceOf(Lotto);
      expect(mockPickUniqueNumbers).toHaveBeenCalledTimes(3);
    });

    test('0개 발행 시 빈 배열을 반환한다.', () => {
      // given & when
      const lottos = LottoMachine.publish(0);

      // then
      expect(lottos).toHaveLength(0);
      expect(mockPickUniqueNumbers).not.toHaveBeenCalled();
    });
  });
});
