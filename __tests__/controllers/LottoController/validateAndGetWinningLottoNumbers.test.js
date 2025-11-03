import LottoController from '../../../src/controllers/LottoController';
import Lotto from '../../../src/Lotto';
import InputView from '../../../src/views/InputView';

describe('LottoController 클래스 - validateAndGetWinningLottoNumbers', () => {
  let readWinningNumbersSpy;

  beforeEach(() => {
    readWinningNumbersSpy = jest.spyOn(InputView, 'readWinningNumbers');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('당첨 번호 조합을 입력받아서 Lotto 객체로 반환해야 한다.', async () => {
    // given
    readWinningNumbersSpy.mockResolvedValueOnce('1,2,3,4,5,6');

    // when
    const winningLotto =
      await LottoController.validateAndGetWinningLottoNumbers();

    // then
    expect(readWinningNumbersSpy).toHaveBeenCalledTimes(1);
    expect(winningLotto).toBeInstanceOf(Lotto);
    expect(winningLotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test('유효하지 않은 당첨번호 조합이 입력되면 예외를 던져야 한다.', async () => {
    // given
    readWinningNumbersSpy.mockResolvedValueOnce('1,2,3,4,5,A');

    // when
    // then
    await expect(
      LottoController.validateAndGetWinningLottoNumbers()
    ).rejects.toThrow('[ERROR]');

    expect(readWinningNumbersSpy).toHaveBeenCalledTimes(1);
  });
});
