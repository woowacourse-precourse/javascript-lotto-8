import LottoController from '../../../src/controllers/LottoController';
import Lotto from '../../../src/Lotto';
import InputView from '../../../src/views/InputView';
import OutputView from '../../../src/views/OutputView';

describe('LottoController 클래스 - readWinningLottoNumbersUntilValid', () => {
  let readWinningNumbersSpy;
  let printSpy;

  beforeEach(() => {
    readWinningNumbersSpy = jest.spyOn(InputView, 'readWinningNumbers');
    printSpy = jest.spyOn(OutputView, 'print').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('첫번째 시도에서 유효한 로또 조합이 입력되면 Lotto 객체로 반환해야 한다.', async () => {
    // given
    readWinningNumbersSpy.mockResolvedValueOnce('1,2,3,4,5,6');

    // when
    const winningLotto =
      await LottoController.readWinningLottoNumbersUntilValid();

    // then
    expect(readWinningNumbersSpy).toHaveBeenCalledTimes(1);
    expect(winningLotto).toBeInstanceOf(Lotto);
    expect(winningLotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
    expect(printSpy).not.toHaveBeenCalled();
  });

  test('유효하지 않은 로또 조합이 입력되면 예외를 발생시키고 재입력 루프 수행 후 성공해야 한다.', async () => {
    // given
    readWinningNumbersSpy
      .mockResolvedValueOnce('1,2,3,4,5,A')
      .mockResolvedValueOnce('1,2,3,4,5,6');

    // when
    const winningLotto =
      await LottoController.readWinningLottoNumbersUntilValid();

    // then
    expect(readWinningNumbersSpy).toHaveBeenCalledTimes(2); // 총 2번 입력 요청 확인
    expect(printSpy).toHaveBeenCalledTimes(1); // 1번의 오류 메시지 출력 확인

    // ✅ 첫 번째 출력 메시지가 [ERROR]로 시작하는지 확인
    expect(printSpy.mock.calls[0][0]).toContain('[ERROR]');

    expect(winningLotto).toBeInstanceOf(Lotto);
    expect(winningLotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
  });
});
