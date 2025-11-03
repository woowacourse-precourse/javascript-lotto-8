import OutputView from '../../../src/views/OutputView';

describe('OutputView 클래스 printProfitRate', () => {
  let logSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(OutputView, 'print').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  test('수익률을 소수 둘째 자리에서 반올림하여 출력 해야 한다.', () => {
    // given
    // when
    OutputView.printProfitRate(62.495);

    // then
    expect(logSpy).toHaveBeenCalledTimes(1);

    // 각 호출의 메시지가 정확한지 확인
    expect(logSpy).toHaveBeenCalledWith('총 수익률은 62.5%입니다.');
  });
});
