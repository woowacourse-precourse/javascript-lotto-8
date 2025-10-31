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
        const result = {
            first: 0,
            second: 0,
            third: 0,
            fourth: 0,
            fifth: 0,
        }

        for(const {matchCount, isBonusMatched} of matchResult){
            if(matchCount === 6) {result.first ++; continue}
            if(matchCount === 5 && isBonusMatched) {result.second ++; continue}
            if(matchCount === 5 && !isBonusMatched) {result.third ++; continue}
            if(matchCount === 4) {result.fourth ++; continue}
            if(matchCount === 3) {result.fifth ++;}
        }
        return result;
    }
}

export default LottoResult;