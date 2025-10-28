import { MissionUtils } from '@woowacourse/mission-utils';
import OutputView from '../../src/view/OutputView.js';
import Lotto from '../../src/domain/Lotto.js';

describe('OutputView 뷰 클래스', () => {
  let logSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(MissionUtils.Console, 'print');
    logSpy.mockImplementation(() => {});
    logSpy.mockClear();
  });

  describe('printPurchasedLottos 메서드는', () => {
    test('발행한 로또 수량과 번호를 출력한다', () => {
      // given
      const lottos = [
        new Lotto([8, 21, 23, 41, 42, 43]),
        new Lotto([3, 5, 11, 16, 32, 38]),
      ];

      // when
      OutputView.printPurchasedLottos(2, lottos);

      // then
      expect(logSpy).toHaveBeenCalledWith('2개를 구매했습니다.');
      expect(logSpy).toHaveBeenCalledWith('[8, 21, 23, 41, 42, 43]');
      expect(logSpy).toHaveBeenCalledWith('[3, 5, 11, 16, 32, 38]');
      expect(logSpy).toHaveBeenCalledWith('');
    });

    test('로또가 없는 경우 빈 배열도 처리한다', () => {
      // given
      const lottos = [];

      // when
      OutputView.printPurchasedLottos(0, lottos);

      // then
      expect(logSpy).toHaveBeenCalledWith('0개를 구매했습니다.');
      expect(logSpy).toHaveBeenCalledWith('');
    });
  });

  describe('printStatistics 메서드는', () => {
    test('당첨 통계를 등급별로 출력한다', () => {
      // given
      const statistics = {
        rank3: 1,
        rank4: 0,
        rank5: 0,
        rank5Bonus: 0,
        rank6: 0,
      };

      // when
      OutputView.printStatistics(statistics);

      // then
      expect(logSpy).toHaveBeenCalledWith('\n당첨 통계');
      expect(logSpy).toHaveBeenCalledWith('---');
      expect(logSpy).toHaveBeenCalledWith('3개 일치 (5,000원) - 1개');
      expect(logSpy).toHaveBeenCalledWith('4개 일치 (50,000원) - 0개');
      expect(logSpy).toHaveBeenCalledWith('5개 일치 (1,500,000원) - 0개');
      expect(logSpy).toHaveBeenCalledWith(
        '5개 일치, 보너스 볼 일치 (30,000,000원) - 0개'
      );
      expect(logSpy).toHaveBeenCalledWith('6개 일치 (2,000,000,000원) - 0개');
    });
  });

  describe('printProfitRate 메서드는', () => {
    test('수익률을 출력한다', () => {
      // when
      OutputView.printProfitRate('62.5');

      // then
      expect(logSpy).toHaveBeenCalledWith('총 수익률은 62.5%입니다.');
    });

    test('100% 수익률도 올바르게 출력한다', () => {
      // when
      OutputView.printProfitRate('100.0');

      // then
      expect(logSpy).toHaveBeenCalledWith('총 수익률은 100.0%입니다.');
    });
  });

  describe('printError 메서드는', () => {
    test('에러 메시지를 출력한다', () => {
      // given
      const errorMessage = '[ERROR] 구입 금액은 1,000원 단위로 입력해주세요.';

      // when
      OutputView.printError(errorMessage);

      // then
      expect(logSpy).toHaveBeenCalledWith(errorMessage);
    });

    test('다양한 에러 메시지 형식을 출력할 수 있다', () => {
      // given
      const errorMessage = '[ERROR] 당첨 번호는 6개여야 합니다.';

      // when
      OutputView.printError(errorMessage);

      // then
      expect(logSpy).toHaveBeenCalledWith(errorMessage);
    });
  });
});
