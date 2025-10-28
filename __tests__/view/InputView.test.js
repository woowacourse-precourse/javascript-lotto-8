import { MissionUtils } from '@woowacourse/mission-utils';
import InputView from '../../src/view/InputView.js';

describe('InputView 뷰 클래스는', () => {
  let mockReadLine;

  beforeEach(() => {
    mockReadLine = jest.fn();
    MissionUtils.Console.readLineAsync = mockReadLine;
  });

  describe('readPurchaseAmount 메서드는', () => {
    test('올바른 메시지로 입력을 요청한다.', async () => {
      // given
      mockReadLine.mockResolvedValue('8000');

      // when
      await InputView.readPurchaseAmount();

      // then
      expect(mockReadLine).toHaveBeenCalledWith('구입금액을 입력해 주세요.\n');
    });
  });

  describe('readWinningNumbers 메서드는', () => {
    test('쉼표로 구분된 번호를 배열로 반환한다.', async () => {
      // given
      mockReadLine.mockResolvedValue('1,2,3,4,5,6');

      // when
      const result = await InputView.readWinningNumbers();

      // then
      expect(result).toEqual(['1', '2', '3', '4', '5', '6']);
      expect(mockReadLine).toHaveBeenCalledWith('당첨 번호를 입력해 주세요.\n');
    });

    test('공백을 제거한다.', async () => {
      // given
      mockReadLine.mockResolvedValue(' 1 , 2 , 3 , 4 , 5 , 6 ');

      // when
      const result = await InputView.readWinningNumbers();

      // then
      expect(result).toEqual(['1', '2', '3', '4', '5', '6']);
    });

    test('여러 개의 공백도 처리한다.', async () => {
      // given
      mockReadLine.mockResolvedValue('1, 2,  3,   4,    5,     6');

      // when
      const result = await InputView.readWinningNumbers();

      // then
      expect(result).toEqual(['1', '2', '3', '4', '5', '6']);
    });
  });

  describe('readBonusNumber 메서드는', () => {
    test('올바른 메시지로 입력을 요청한다.', async () => {
      // given
      mockReadLine.mockResolvedValue('7');

      // when
      await InputView.readBonusNumber();

      // then
      expect(mockReadLine).toHaveBeenCalledWith(
        '보너스 번호를 입력해 주세요.\n'
      );
    });
  });
});
