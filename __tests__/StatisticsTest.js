import Validator from "../src/Prompt/Validator.js";

describe(("당첨 번호 생성자 테스트"), () => {

    test("당첨 번호의 입력은 쉼표로 구분되어야 한다.", () => {
        expect(() => {
            Validator.ValidateSplit("1.2.3.4.5.6");
        }).toThrow("[ERROR]");
    });

    test("당첨 번호는 빈 값을 입력할 수 없다.", () => {
        expect(() => {
            Validator.ValidateSplit("");
        }).toThrow("[ERROR]");
    });
});