import { Console } from "@woowacourse/mission-utils";
import { System_Message } from "../constants/message.js";

class OutputView{
    static printAmount(num_of_ticket){
        Console.print(num_of_ticket+"개를 구매했습니다.");
    }
    
    static printMyLotto(my_lottos){
        for(let i=0;i<my_lottos.length;i++){
            Console.print("["+my_lottos[i].join(", ")+"]");
        }
    }
    static printResult(rank,ROI){
        Console.print(`당첨 통계`);
        Console.print(`---`);
        Console.print(`3개 일치 (5,000원) - ${rank[0]}개`);
        Console.print(`4개 일치 (50,000원) - ${rank[1]}개`);
        Console.print(`5개 일치 (1,500,000원) - ${rank[2]}개`);
        Console.print(`5개 일치, 보너스 볼 일치 (30,000,000원) - ${rank[3]}개`);
        Console.print(`6개 일치 (2,000,000,000원) - ${rank[4]}개`);
        Console.print(`총 수익률은 ${ROI}%입니다.`)
    }
}

export default OutputView;