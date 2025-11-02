import LottoService from "../src/LottoService.js";
import Lotto from "../src/Lotto.js";

jest.mock("@woowacourse/mission-utils", () => ({
  MissionUtils: {
    Random: {
      pickUniqueNumbersInRange: jest
        .fn()
        .mockReturnValue([8, 21, 23, 41, 42, 43]),
    },
  },
}));

describe("LottoService 클래스 테스트", () => {
  describe("buyLotto 메서드 테스트", () => {
    test("로또 한 장을 생성하여 반환한다.", () => {
      const lottoService = new LottoService();

      console.log(lottoService.buyLotto());

      const lotto = lottoService.buyLotto();

      expect(lotto).toBeInstanceOf(Lotto);
    });
  });

  describe("buyLottos 메서드 테스트", () => {
    test("입력한 개수만큼 로또를 생성하여 배열로 반환한다.", () => {
      const lottoService = new LottoService();
      const lottoCount = 5;

      const lottos = lottoService.buyLottos(lottoCount);

      expect(lottos).toHaveLength(lottoCount);
      lottos.forEach((lotto) => {
        expect(lotto).toBeInstanceOf(Lotto);
      });
    });
  });

  describe("getAmountOfLottoByPayment 메서드 테스트", () => {
    test("지불한 금액에 해당하는 로또 개수를 반환한다.", () => {
      const lottoService = new LottoService();
      const payment = 5000;

      const amountOfLotto = lottoService.getAmountOfLottoByPayment(payment);

      expect(amountOfLotto).toBe(5);
    });
  });
});
