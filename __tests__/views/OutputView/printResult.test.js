import OutputView from '../../../src/views/OutputView';

describe('OutputView 클래스 printResult', () => {
  let logSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(OutputView, 'print').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.clearAllMocks();
    jest.restoreAllMocks();
  });

  test('당첨 통계가 지정된 형식과 순서로 출력되어야 한다.', () => {
    // given
    const resultStats = { 3: 1, 4: 0, 5: 0, 5.5: 0, 6: 0 };

    // when
    OutputView.printResult(resultStats);

    // then
    const calls = logSpy.mock.calls;

    // 총 8번의 OutputView.print를 호출 (제목 3줄 + 통계 5줄)
    expect(logSpy).toHaveBeenCalledTimes(8);

    // 첫 3줄 검증 (제목)
    expect(calls[0][0]).toBe('\n');
    expect(calls[1][0]).toBe('당첨 통계');
    expect(calls[2][0]).toBe('---');

    // 통계 5줄 검증 (순서가 중요: 3 → 4 → 5 → 5.5 → 6)
    // 3개 일치
    expect(calls[3][0]).toBe('3개 일치 (5,000원) - 1개');
    // 4개 일치
    expect(calls[4][0]).toBe('4개 일치 (50,000원) - 0개');
    // 5개 일치
    expect(calls[5][0]).toBe('5개 일치 (1,500,000원) - 0개');
    // 5개 일치, 보너스 볼 일치
    expect(calls[6][0]).toBe('5개 일치, 보너스 볼 일치 (30,000,000원) - 0개');
    // 6개 일치
    expect(calls[7][0]).toBe('6개 일치 (2,000,000,000원) - 0개');
  });
});
