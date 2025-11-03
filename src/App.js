import { Console, Random } from "@woowacourse/mission-utils";
import Lotto from "./Lotto";


class App {
  async run() {}
}

async function setupLottoBudget() { 
  let input = await Console.readLineAsync("구입 금액을 입력해 주세요.");
  if (!Number.isInteger(input)) { 
    throw new Error("[ERROR] 구입 금액은 정수여야 합니다.");
  }
  input = Number(input);
  if (input <= 0 || input % 1000 !== 0) { 
    throw new Error("[ERROR] 구입 금액은 1,000원 단위여야 합니다.");
  }
  return input;
}

function createLotto() { 
  return new Lotto(Random.pickUniqueNumberInRange(1, 45, 6).sort((a, b) => a - b));
}

function purchaseLotto(budget) { 
  const quantity = budget / 1000;
  Console.print(`${quantity}개를 구매했습니다.`);
  const lotteries = new Array(quantity);
  for (let i = 0; i < quantity; i++) { 
    lotteries[i] = createLotto();
    Console.print(lotteries[i].toString());
  }
  return lotteries;
}

export default App;
