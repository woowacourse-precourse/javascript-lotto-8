import { Console } from "@woowacourse/mission-utils";

// 결과 출력
class ResultPrinter {
    static printLottoResults(lottoBasket, winningLotto, bonusNumber, lottoCount) {
        if (!lottoCount || isNaN(lottoCount)) {
            throw new Error('[ERROR] 로또 개수가 유효하지 않습니다.');
        }
        
        const results = { 3: 0, 4: 0, 5: 0, '5b': 0, 6: 0 };

        for (let lotto of lottoBasket) {
            const matchCount = lotto.countMatches(winningLotto.getNumbers());
            const hasBonus = lotto.contains(bonusNumber);

            if (matchCount === 3) results[3]++;
            else if (matchCount === 4) results[4]++;
            else if (matchCount === 5 && hasBonus) results['5b']++;
            else if (matchCount === 5) results[5]++;
            else if (matchCount === 6) results[6]++;
        }

        Console.print('\n당첨 통계');
        Console.print('---');
        Console.print(`3개 일치 (5,000원) - ${results[3]}개`);
        Console.print(`4개 일치 (50,000원) - ${results[4]}개`);
        Console.print(`5개 일치 (1,500,000원) - ${results[5]}개`);
        Console.print(`5개 일치, 보너스 볼 일치 (30,000,000원) - ${results['5b']}개`);
        Console.print(`6개 일치 (2,000,000,000원) - ${results[6]}개`);

        // 수익률 계산 및 출력
        const totalPrize = results[3] * 5000 + results[4] * 50000 + results[5] * 1500000 + results['5b'] * 30000000 + results[6] * 2000000000;
        const purchaseAmount = lottoCount * 1000; 
        const profitRate = ((totalPrize / purchaseAmount) * 100).toFixed(1);
        Console.print(`\n총 수익률은 ${profitRate}%입니다.`);
    }
}

export default ResultPrinter;