import Validator from "../src/Prompt/Validator.js";
import Statistics from '../src/Entity/Statistics/Statistics.js';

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

describe('Statistics 클래스 테스트', () => {
    test('당첨 번호와 보너스 번호로 통계를 계산한다', () => {
        const lottos = [
            [1, 2, 3, 4, 5, 6],      
            [1, 2, 3, 4, 5, 7],      
            [1, 2, 3, 4, 5, 8],      
            [1, 2, 3, 4, 8, 9],      
            [1, 2, 3, 10, 11, 12],   
        ];
        const totalWinningNumber = ['1', '2', '3', '4', '5', '6', '7'];

        const statistics = new Statistics(lottos, totalWinningNumber);
        const result = statistics.allComparision();

        expect(result).toEqual([1, 1, 1, 1, 1]); 
    });

    test('수익률을 올바르게 계산한다', () => {
        const lottos = [[1, 2, 3, 4, 5, 6]]; 
        const totalWinningNumber = ['1', '2', '3', '4', '5', '6', '7'];
        const buyMoney = 1000;

        const statistics = new Statistics(lottos, totalWinningNumber);
        statistics.allComparision();
        const profit = statistics.getProfit(buyMoney);

        expect(Number(profit)).toBeGreaterThan(0);
    });

    test('당첨 내역이 없을 때 수익률 0%를 반환한다', () => {
        const lottos = [[10, 11, 12, 13, 14, 15]]; 
        const totalWinningNumber = ['1', '2', '3', '4', '5', '6', '7'];
        const buyMoney = 1000;

        const statistics = new Statistics(lottos, totalWinningNumber);
        statistics.allComparision();
        const profit = statistics.getProfit(buyMoney);

        expect(profit).toBe('0.0');
    });
});