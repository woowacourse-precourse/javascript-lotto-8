import OutputView from '../../../src/views/OutputView';

describe('OutputView 클래스 printPurchase', () => {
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
    const count = 5;

    // when
    OutputView.printPurchaseCount(count);

    // then
    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy).toHaveBeenCalledWith('5개를 구매했습니다.');
  });
});
