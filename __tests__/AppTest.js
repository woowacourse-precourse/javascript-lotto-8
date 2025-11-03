import App from "../src/App.js";
import * as Printer from "../src/io/Printer.js";
import * as InputParser from "../src/utils/InputParser.js";
import LottoMachine from "../src/domain/LottoMachine.js";
import ResultCalculator from "../src/domain/ResultCalculator.js";
import {
    ERRORS
} from "../src/utils/Constants.js";

describe("App 입력 재시도 로직", () => {
    test("에러 발생 시 재입력 수행", async () => {
        Printer.askMoney = jest
            .fn()
            .mockResolvedValueOnce("abc")
            .mockResolvedValueOnce("1000");

        InputParser.money = jest.fn((raw) => {
            const n = Number(raw);
            if (isNaN(n)) throw new Error(`${ERRORS.PREFIXL}${ERRORS.NOT_NUMBER}`);
            return n;
        });

        Printer.error = jest.fn();

        Printer.askWinnig = jest.fn().mockResolvedValue("1,2,3,4,5,6");
        Printer.askBonus = jest.fn().mockResolvedValue("7");
        InputParser.numberCSV = jest.fn().mockReturnValue([1, 2, 3, 4, 5, 6]);
        InputParser.bonus = jest.fn().mockReturnValue(7);

        const mockTickets = [{
            numbers: [1, 2, 3, 4, 5, 6]
        }];
        jest.mock("../src/domain/LottoMachine.js", () => {
            return jest.fn().mockImplementation(() => ({
                buy: jest.fn(),
            }));
        });
        ResultCalculator.tally = jest.fn().mockReturnValue({
            3: 1,
            4: 0,
            5: 0,
            5.5: 0,
            6: 0
        });
        ResultCalculator.totalPrize = jest.fn().mockReturnValue(5000);

        Printer.stats = jest.fn();
        Printer.roi = jest.fn();

        const app = new App();
        await app.run();

        // ✅ 6️⃣ 검증
        expect(Printer.askMoney).toHaveBeenCalledTimes(2);
        expect(InputParser.money).toHaveBeenCalledTimes(2);
        expect(Printer.error).toHaveBeenCalledWith(expect.any(Error));
        expect(ResultCalculator.tally).toHaveBeenCalled();
    });
})