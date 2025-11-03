import {LottoService} from '../src/services/LottoService.js';
import {Random} from '@woowacourse/mission-utils';

describe('로또 발행 서비스', () => {
    test('구매 개수만큼 Random이 호출된다.', () => {
        const spy = jest.spyOn(Random, 'pickUniqueNumbersInRange').mockReturnValue([1, 2, 3, 4, 5, 6]);

        LottoService.generateTickets(5);

        expect(spy).toHaveBeenCalledTimes(5);
    });

    test('구매 개수만큼 로또가 발행되고 번호는 오름차순이다.', () => {
        jest.spyOn(Random, 'pickUniqueNumbersInRange').mockReturnValue([6, 5, 4, 3, 2, 1]);

        const tickets = LottoService.generateTickets(2);

        expect(tickets).toHaveLength(2);
        tickets.forEach((t) => {
            expect(t.getNumbers()).toEqual([1, 2, 3, 4, 5, 6]);
        });
    });
});