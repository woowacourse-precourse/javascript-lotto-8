import LottoStore from "../src/LottoStore.js";
import {Random} from "@woowacourse/mission-utils";

jest.mock("@woowacourse/mission-utils", () => ({
    Random: {pickUniqueNumbersInRange: jest.fn()},
}));

describe("LottoStore", () => {
    test("구입 금액/1000 만큼 로또 발행", () => {
        Random.pickUniqueNumbersInRange.mockImplementation(() => [1, 2, 3, 4, 5, 6]);
        const store = new LottoStore(5000);
        const lottos = store.issueLottos();
        expect(lottos.length).toBe(5);
        lottos.forEach((l) => expect(l.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]));
    });
});