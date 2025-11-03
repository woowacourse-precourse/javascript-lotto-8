import LottoMachine from "../src/domain/LottoMachine.js";
import {
    LOTTO
} from "../src/utils/Constants.js";

describe("LottoMachine", () => {
    test("로또 한 장은 6개의 중복 없는 숫자로 구성되어야 한다.", () => {
        const machine = new LottoMachine();
        const ticket = machine.issue();

        expect(ticket.numbers).toHaveLength(6);
        const unique = new Set(ticket.numbers);
        expect(unique.size).toBe(6);
    });

    test("번호는 1~45 범위 내 숫자여야 한다.", () => {
        const machine = new LottoMachine();
        const ticket = machine.issue();

        ticket.numbers.forEach((num) => {
            expect(num).toBeGreaterThanOrEqual(LOTTO.MIN);
            expect(num).toBeLessThanOrEqual(LOTTO.MAX);
        });
    })
})