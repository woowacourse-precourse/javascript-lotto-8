import * as InputParser from '../src/utils/InputParser.js';

describe("InputParser", () => {
    test("구입 금액은 1000원 단위의 양의 정수만 유효", () => {
        expect(InputParser.money("8000")).toBe(8000);
        expect(() => InputParser.money("8500")).toThrow("[ERROR]");
        expect(() => InputParser.money("-2000")).toThrow("[ERROR]");
        expect(() => InputParser.money("abc")).toThrow("[ERROR]");
    });

    test("당첨 번호는 쉼표로 구분된 6개의 숫자만 유효", () => {
        expect(InputParser.numberCSV("1,2,3,4,5,6")).toEqual([1, 2, 3, 4, 5, 6]);
        expect(() => InputParser.numberCSV("1,2,3,4,5")).toThrow("[ERROR]");
    });
    test("중복 숫자 입력 시 예외 발생", () => {
        expect(() => InputParser.numberCSV("1,1,2,3,4,5")).toThrow("[ERROR]");
    });

    test("범위 초과 입력 시 예외 발생", () => {
        expect(() => InputParser.numberCSV("0,2,3,4,5,6")).toThrow("[ERROR]");
        expect(() => InputParser.numberCSV("1,2,3,4,5,46")).toThrow("[ERROR]");
    });

    test("보너스 번호 중복 시 예외 발생", () => {
        expect(() => InputParser.bonus("1", [1, 2, 3, 4, 5, 6])).toThrow("[ERROR]");
    });
})