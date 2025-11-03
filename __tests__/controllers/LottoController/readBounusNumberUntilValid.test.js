import LottoController from '../../../src/controllers/LottoController';
import Lotto from '../../../src/Lotto';
import InputView from '../../../src/views/InputView';
import OutputView from '../../../src/views/OutputView';

describe('LottoController 클래스 - readBonusNumberUntilValid', () => {
  let readBonusNumberSpy;
  let printSpy;

  beforeEach(() => {
    readBonusNumberSpy = jest.spyOn(InputView, 'readBonusNumber');
    printSpy = jest.spyOn(OutputView, 'print').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('첫번째 시도에서 유효한 보너스번호가 입력되면 숫자로 반환해야 한다.', async () => {
    // given
    readBonusNumberSpy.mockResolvedValueOnce('7');

    const winningLotto = new Lotto([1, 2, 3, 4, 5, 6]);

    // when
    const bonusNumber = await LottoController.readBonusNumberUntilValid(
      winningLotto
    );

    // then
    expect(readBonusNumberSpy).toHaveBeenCalledTimes(1);
    expect(bonusNumber).toEqual(7);
    expect(printSpy).not.toHaveBeenCalled();
  });

  test('유효하지 않은 로또 조합이 입력되면 예외를 발생시키고 재입력 루프 수행 후 성공해야 한다.', async () => {
    // given
    readBonusNumberSpy.mockResolvedValueOnce('6').mockResolvedValueOnce('7');

    const winningLotto = new Lotto([1, 2, 3, 4, 5, 6]);

    // when
    const bonusNumber = await LottoController.readBonusNumberUntilValid(
      winningLotto
    );

    // then
    expect(readBonusNumberSpy).toHaveBeenCalledTimes(2); // 총 2번 입력 요청 확인
    expect(printSpy).toHaveBeenCalledTimes(1); // 1번의 오류 메시지 출력 확인

    // ✅ 첫 번째 출력 메시지가 [ERROR]로 시작하는지 확인
    expect(printSpy.mock.calls[0][0]).toContain('[ERROR]');

    expect(bonusNumber).toEqual(7);
  });
});
