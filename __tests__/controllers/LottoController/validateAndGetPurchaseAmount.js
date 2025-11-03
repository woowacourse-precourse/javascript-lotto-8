import LottoController from '../../../src/controllers/LottoController';
import InputView from '../../../src/views/InputView';
import OutputView from '../../../src/views/OutputView';

describe('LottoController 클래스 - validateAndGetPurchaseAmount', () => {
  let readPurchaseAmountSpy;
  let printSpy;

  beforeEach(() => {
    readPurchaseAmountSpy = jest.spyOn(InputView, 'readPurchaseAmount');
    printSpy = jest.spyOn(OutputView, 'print').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('첫번째 시도에서 유효한 금액이 입력되면 해당 금액을 숫자로 반환해야 한다.', async () => {
    // given
    readPurchaseAmountSpy.mockResolvedValueOnce('8000');

    // when
    const amount = await LottoController.validateAndGetPurchaseAmount();

    // then
    expect(readPurchaseAmountSpy).toHaveBeenCalledTimes(1);
    expect(amount).toEqual(8000);
    expect(printSpy).not.toHaveBeenCalled();
  });

  test('유효하지 않은 금액이 입력되면 예외를 던져야 한다.', async () => {
    // given
    readPurchaseAmountSpy.mockResolvedValueOnce('8001');

    // when
    // then
    await expect(
      LottoController.validateAndGetPurchaseAmount()
    ).rejects.toThrow('[ERROR]');

    expect(readPurchaseAmountSpy).toHaveBeenCalledTimes(1);
    expect(printSpy).not.toHaveBeenCalled();
  });
});
