class LottoResult {
    static calculateMatchCount = (lotto, winningLotto, bonusNumber) => {
        const lottoNumbers = lotto.getLottoNumbers();
        const winningNumbers = winningLotto.getLottoNumbers();

        const matchCount = lottoNumbers.filter((number) => winningNumbers.includes(number)).length;
        const isBonusMatched = winningNumbers.includes(bonusNumber);
        return { matchCount, isBonusMatched };
    }


}

export default LottoResult;