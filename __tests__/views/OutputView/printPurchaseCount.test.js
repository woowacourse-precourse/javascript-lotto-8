import OutputView from '../../../src/views/OutputView';

describe('OutputView 클래스 printPurchaseCount', () => {
  let logSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(OutputView, 'print');
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  test('발행한 로또 수량을 출력한다.', () => {
    // given
    const purchaseAmount = 5000;

    // when
    OutputView.printPurchaseCount(purchaseAmount);

    // then
    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy).toHaveBeenCalledWith(
      expect.stringContaining('5개를 구매했습니다.')
    );
  });
});
