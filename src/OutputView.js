import { Console } from '@woowacourse/mission-utils';

class OutputView {
    static #prize = {
        '3개 일치': 5000,
        '4개 일치': 50000,
        '5개 일치': 1500000,
        '5개 일치, 보너스 볼 일치': 30000000,
        '6개 일치': 2000000000,
    }
    static printGame(numbers) {
        const count = numbers.length;
        Console.print(`\n${count}개를 구매했습니다.`);
        numbers.forEach(number => {
            const each = number.join(', ')
            Console.print(`[${each}]`);
        });
    }

    static printResult(result, percent) {
        const keys = Object.keys(result);
        Console.print('당첨 통계');
        Console.print('---');
        keys.forEach(key => {
            const prize = OutputView.#prize[key]
            Console.print(`${key} (${prize.toLocaleString()}원) - ${result[key]}개`);
        })
        Console.print(`총 수익률은 ${percent}%입니다.`)
    }

    static printError(message) {
        Console.print(message);
    }
}

export default OutputView;