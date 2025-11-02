import Result from "../src/Result.js";
import WinningLotto from "../src/WinningLotto.js";
import Lotto from "../src/Lotto.js";
import {RANK} from "../src/constants.js";

describe("Result", () => {
    test("등수별 집계 및 수익률 계산", () => {
        const winning = new WinningLotto([1, 2, 3, 4, 5, 6], 7);
        const lottos = [
            new Lotto([1, 2, 3, 4, 5, 6]),
            new Lotto([1, 2, 3, 4, 5, 7]),
            new Lotto([1, 2, 3, 4, 5, 8]),
            new Lotto([1, 2, 3, 4, 9, 10]),
            new Lotto([1, 2, 3, 11, 12, 13]),
            new Lotto([1, 9, 10, 11, 12, 13]),
        ];
        const purchaseAmount = 6 * 1000;
        const result = new Result(lottos, winning, purchaseAmount);

        const res = result.getResults();
        expect(res[RANK.FIRST.label]).toBe(1);
        expect(res[RANK.SECOND.label]).toBe(1);
        expect(res[RANK.THIRD.label]).toBe(1);
        expect(res[RANK.FOURTH.label]).toBe(1);
        expect(res[RANK.FIFTH.label]).toBe(1);

        const rate = result.getProfitRate();
        expect(typeof rate).toBe("string");
        expect(rate.match(/^\d+(\.\d)?$/)).not.toBeNull();
    });
});