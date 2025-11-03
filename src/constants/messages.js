export const INPUT_MESSAGES = Object.freeze({
    AMOUNT: '구입금액을 입력해 주세요.',
    WINNING_NUMBERS: '당첨 번호를 입력해 주세요.',
    BONUS_NUMBER: '보너스 번호를 입력해 주세요.',
});

export const OUTPUT_MESSAGES = Object.freeze({
    PURCHASED_COUNT(count) {
        return `${count}개를 구매했습니다.`;
    },

    LOTTO_LINE(numbers) {
        return `[${numbers.join(', ')}]`;
    },

    STATS_HEADER: '당첨 통계',
    STATS_DIVIDER: '---',

    MATCH_LINE(match, prize, count, hasBonus) {
        let bonusText = '';
        if (hasBonus) {
            bonusText = ', 보너스 볼 일치';
        }

        const matchText = `${match}개 일치`;
        const formattedPrize = Number(prize).toLocaleString();

        return `${matchText}${bonusText} (${formattedPrize}원) - ${count}개`;
    },

    YIELD(percent) {
        return `총 수익률은 ${percent}입니다.`;
    },
});
