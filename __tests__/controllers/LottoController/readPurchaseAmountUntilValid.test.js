import LottoController from '../../../src/controllers/LottoController';
import InputView from '../../../src/views/InputView';
import OutputView from '../../../src/views/OutputView';

describe('LottoController 클래스 - readPurchaseAmountUntilValid', () => {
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
    const amount = await LottoController.readPurchaseAmountUntilValid();

    // then
    expect(readPurchaseAmountSpy).toHaveBeenCalledTimes(1);
    expect(amount).toEqual(8000);
    expect(printSpy).not.toHaveBeenCalled();
  });

  test('유효하지 않은 금액이 입력되면 예외를 발생시키고 재입력 루프 수행 후 성공해야 한다.', async () => {
    // given
    readPurchaseAmountSpy
      .mockResolvedValueOnce('8001')
      .mockResolvedValueOnce('8000');

    // when
    const amount = await LottoController.readPurchaseAmountUntilValid();

    // then
    expect(readPurchaseAmountSpy).toHaveBeenCalledTimes(2); // 총 2번 입력 요청 확인
    expect(printSpy).toHaveBeenCalledTimes(1); // 1번의 오류 메시지 출력 확인
    expect(printSpy).toHaveBeenCalledWith(expect.stringContaining('[ERROR]'));
    expect(amount).toEqual(8000);
  });
});
