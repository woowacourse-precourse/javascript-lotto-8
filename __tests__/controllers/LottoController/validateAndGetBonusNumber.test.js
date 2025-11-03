import LottoController from '../../../src/controllers/LottoController';
import Lotto from '../../../src/Lotto';
import InputView from '../../../src/views/InputView';

describe('LottoController 클래스 - validateAndGetBonusNumber', () => {
  let readBonusNumberSpy;

  beforeEach(() => {
    readBonusNumberSpy = jest.spyOn(InputView, 'readBonusNumber');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('보서스 번호를 입력받아 검증 후 숫자로 반환해야 한다.', async () => {
    // given
    readBonusNumberSpy.mockResolvedValueOnce('7');

    const winningLotto = new Lotto([1, 2, 3, 4, 5, 6]);

    // when
    const bonusNumber = await LottoController.validateAndGetBonusNumber(
      winningLotto
    );

    // then
    expect(readBonusNumberSpy).toHaveBeenCalledTimes(1);
    expect(bonusNumber).toEqual(7);
  });

  test('당첨 번호 중 보너스 번호와 중복된 값이 있으면 예외가 발생해야 한다.', async () => {
    // given
    readBonusNumberSpy.mockResolvedValueOnce('6');

    const winningLotto = new Lotto([1, 2, 3, 4, 5, 6]);

    // when
    // then
    await expect(
      LottoController.validateAndGetBonusNumber(winningLotto)
    ).rejects.toThrow('[ERROR]');

    expect(readBonusNumberSpy).toHaveBeenCalledTimes(1);
  });
});
