import Lotto from "../src/Lotto";

describe("Lotto", () => {
    test("번호 6개가 아니면 오류", () => {
        expect(() => new Lotto([1, 2, 3, 4, 5])).toThrow("[ERROR]");
    });

    test("중복 번호면 오류", () => {
        expect(() => new Lotto([1, 1, 2, 3, 4, 5])).toThrow("[ERROR]");
    });

    test("범위 밖 번호면 오류", () => {
        expect(() => new Lotto([0, 2, 3, 4, 5, 6])).toThrow("[ERROR]");
        expect(() => new Lotto([1, 2, 3, 4, 5, 46])).toThrow("[ERROR]");
    });

    test("오름차순 정렬로 보관", () => {
        const lotto = new Lotto([6, 1, 3, 5, 2, 4]);
        expect(lotto.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
    });
});