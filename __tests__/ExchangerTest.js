import Exchanger from "../src/Entity/Exchanger/Exchanger.js";

describe("교환 클래스 테스트", () => {
    test("1000단위가 아닌 입력이 들어가면 예외가 발생한다.", () => {
        expect(() => {
            new Exchanger(1500);
        }).toThrow("[ERROR]");
    })
})