import { MissionUtils } from "@woowacourse/mission-utils";

const OutputView = {
    printLottoNumbers(lottoNumbers) {
        MissionUtils.Console.print(`${lottoNumbers}개를 구매했습니다.`);
    },

    printLottoTickets(lottoNumbers) {
        const tickets = [];
        makeTickets(lottoNumbers, tickets);
    }
}

function makeTickets(lottoCount, tickets) {
    for (let i = 0; i < lottoCount; i++) {
        const ticket = MissionUtils.Random.pickUniqueNumbersInRange(1, 45, 6).sort((a, b) => a - b);
        tickets.push(ticket);
        MissionUtils.Console.print(`[${ticket.join(", ")}]`);
    }
}

export default OutputView;