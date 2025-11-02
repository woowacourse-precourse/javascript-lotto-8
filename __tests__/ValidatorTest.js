import {Validator} from "../src/Validator.js";

describe("Validator", () => {
    test("구입 금액: 1000 단위 아님 → 오류", () => {
        expect(() => Validator.validatePurchaseAmount("8500")).toThrow("[ERROR]");
    });

    test("구입 금액: 음수/0 → 오류", () => {
        expect(() => Validator.validatePurchaseAmount("0")).toThrow("[ERROR]");
        expect(() => Validator.validatePurchaseAmount("-1000")).toThrow("[ERROR]");
    });

    test("구입 금액: 정상", () => {
        expect(Validator.validatePurchaseAmount("8000")).toBe(8000);
    });

    test("당첨 번호: 6개 아님 → 오류", () => {
        expect(() => Validator.validateWinningNumbers("1,2,3")).toThrow("[ERROR]");
    });

    test("당첨 번호: 중복 → 오류", () => {
        expect(() => Validator.validateWinningNumbers("1,1,2,3,4,5")).toThrow("[ERROR]");
    });

    test("보너스: 범위/중복 → 오류", () => {
        expect(() => Validator.validateBonusNumber("0", [1, 2, 3, 4, 5, 6])).toThrow("[ERROR]");
        expect(() => Validator.validateBonusNumber("46", [1, 2, 3, 4, 5, 6])).toThrow("[ERROR]");
        expect(() => Validator.validateBonusNumber("3", [1, 2, 3, 4, 5, 6])).toThrow("[ERROR]");
    });

    test("보너스: 정상", () => {
        expect(Validator.validateBonusNumber("7", [1, 2, 3, 4, 5, 6])).toBe(7);
    });
});