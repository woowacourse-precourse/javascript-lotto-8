import WinningLotto from "../src/WinningLotto.js";
import Lotto from "../src/Lotto.js";
import {RANK} from "../src/constants.js";

describe("WinningLotto.compare", () => {
    const w = new WinningLotto([1, 2, 3, 4, 5, 6], 7);

    test("1등: 6개 일치", () => {
        const rank = w.compare(new Lotto([1, 2, 3, 4, 5, 6]));
        expect(rank).toEqual(RANK.FIRST);
    });

    test("2등: 5개 일치 + 보너스", () => {
        const rank = w.compare(new Lotto([1, 2, 3, 4, 5, 7]));
        expect(rank).toEqual(RANK.SECOND);
    });

    test("3등: 5개 일치(보너스 미포함)", () => {
        const rank = w.compare(new Lotto([1, 2, 3, 4, 5, 8]));
        expect(rank).toEqual(RANK.THIRD);
    });

    test("낙첨: 2개 이하면 null", () => {
        const rank = w.compare(new Lotto([1, 9, 10, 11, 12, 13]));
        expect(rank).toBeNull();
    });
});