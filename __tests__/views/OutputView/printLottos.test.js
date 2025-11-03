import Lotto from '../../../src/Lotto';
import OutputView from '../../../src/views/OutputView';

describe('OutputView 클래스 printLottos', () => {
  let logSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(OutputView, 'print').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  test('로또 번호를 발행 횟수 만큼 출력한다.', () => {
    // given
    const lottos = [
      new Lotto([1, 2, 3, 4, 5, 6]),
      new Lotto([7, 8, 9, 10, 11, 12]),
      new Lotto([13, 14, 15, 16, 17, 18]),
    ];

    // when
    OutputView.printLottos(lottos);

    // then
    expect(logSpy).toHaveBeenCalledTimes(lottos.length);

    // 각 호출의 메시지가 정확한지 확인
    expect(logSpy).toHaveBeenNthCalledWith(1, `[1, 2, 3, 4, 5, 6]`);
    expect(logSpy).toHaveBeenNthCalledWith(2, `[7, 8, 9, 10, 11, 12]`);
    expect(logSpy).toHaveBeenNthCalledWith(3, `[13, 14, 15, 16, 17, 18]`);
  });
});
