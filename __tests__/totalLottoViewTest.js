import { MissionUtils } from "@woowacourse/mission-utils";
import { setLottos } from "../src/controller/totalLottoController";
import TotalLotto from "../src/model/TotalLotto";
import { printLottos } from "../src/view/totalLottoView";

const Random = MissionUtils.Random;

const getMockTotalLotto = () => {
  const mockTotalLotto = new TotalLotto(2000);
  const mockNumbers = [
    [1,2,3,4,5,6],
    [11,12,13,14,15,16]
  ];
  const mockFunction = jest.fn();
  mockNumbers.forEach(target => {
    mockFunction.mockReturnValueOnce(target);
  })

  Random.pickUniqueNumbersInRange = mockFunction;
  setLottos(mockTotalLotto, mockTotalLotto.getTotalNumber());

  return mockTotalLotto;
}


describe('totalLottoView 테스트', () => {
  test(
    'printLottos() - 정상 작동 확인 ' +
    '(입력받은 로또 배열 모두 출력)', () => {
    // given
    const mockTotalLotto = getMockTotalLotto();
    const mockLottos = mockTotalLotto.getLottos();
    const spyLog = jest.spyOn(console, 'log').mockImplementation(() => {});

    // when
    printLottos(mockLottos);

    // then
    expect(spyLog).toHaveBeenCalledWith("\n2개를 구매했습니다.");
    expect(spyLog).toHaveBeenCalledWith("[1, 2, 3, 4, 5, 6]");
    expect(spyLog).toHaveBeenCalledWith("[11, 12, 13, 14, 15, 16]");
  });
});