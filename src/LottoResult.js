import { PRIZE } from "./data.js";

class LottoResult {
    static calculateMatchCount = (lotto, winningLotto, bonusNumber) => {
        const lottoNumbers = lotto.getLottoNumbers();
        const winningNumbers = winningLotto.getLottoNumbers();

        const matchCount = lottoNumbers.filter((number) => winningNumbers.includes(number)).length;
        const isBonusMatched = winningNumbers.includes(bonusNumber);
        return { matchCount, isBonusMatched };
    }

    static calculateMultipleLottosMatchCount = (lottoList, winningLotto, bonusNumber) => {
        const matchResult = [];

        for(const lotto of lottoList){
            const {matchCount, isBonusMatched} = this.calculateMatchCount(lotto, winningLotto, bonusNumber);
            matchResult.push({matchCount: matchCount, isBonusMatched: isBonusMatched});
        }
        
        return matchResult;
    }

    static calculateStatistics = (matchResult) => {
        const statistics = {
            first: 0,
            second: 0,
            third: 0,
            fourth: 0,
            fifth: 0,
        }

        for(const {matchCount, isBonusMatched} of matchResult){
            if(matchCount === 6) {statistics.first ++; continue}
            if(matchCount === 5 && isBonusMatched) {statistics.second ++; continue}
            if(matchCount === 5 && !isBonusMatched) {statistics.third ++; continue}
            if(matchCount === 4) {statistics.fourth ++; continue}
            if(matchCount === 3) {statistics.fifth ++;}
        }
        return statistics;
    }

    static calculateTotalPrize = (statistics) => {
        let totalPrize = 0;
        totalPrize += statistics.first * PRIZE.FIRST;
        totalPrize += statistics.second * PRIZE.SECOND;
        totalPrize += statistics.third * PRIZE.THIRD;
        totalPrize += statistics.fourth * PRIZE.FOURTH;
        totalPrize += statistics.fifth * PRIZE.FIFTH;
        return totalPrize;
    }

    static calculateProfitRate = (totalPrize, purchasePrice) => {
        return ((totalPrize / purchasePrice) * 100).toFixed(1);
    }
}

export default LottoResult;