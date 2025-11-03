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

async function setupWinningNum() { 
  const winningNumbers = await Console.readLineAsync("당첨 번호를 입력해 주세요.").split(",");
  if (winningNumbers.length !== 6) { 
    throw new Error("[ERROR] 당첨 번호는 쉼표를 기준으로 구분되는 6개의 문자여야 합니다.");
  }
  for (let i = 0, len = winningNumbers.length; i < len; i++) { 
    winningNumbers[i] = validateWinningNum(winningNumbers[i]);
  }
  checkDuplicationWinningNum(winningNumbers);
  return winningNumbers;
}

function validateWinningNum(number) { 
  if (Number.isNaN(number)) { 
    throw new Error("[ERROR] 당첨 번호는 정수여야 합니다.");
  }
  number = Number(number);
  if (number < 0 || number > 45) { 
    throw new Error("[ERROR] 당첨 번호는 1 ~ 45 사이의 정수여야 합니다.");
  }
  return number;
}

function checkDuplicationWinningNum(array) { 
  const v = new Array(46).fill(false);
  for (const number of array) { 
    if (v[number]) { 
      throw new Error("[ERROR] 당첨 번호는 중복될 수 없습니다.");
    }
    v[number] = true;
  }
}

async function setupBonusNum(winningNumbers) { 
  let bonusNumber = await Console.readLineAsync("보너스 번호를 입력해 주세요.");
  if (Number.isNaN(bonusNumber)) { 
      throw new Error("[ERROR] 보너스 번호는 정수여야 합니다.");
  }
  bonusNumber = validateWinningNum(bonusNumber);
  if (winningNumbers.indexOf(bonusNumber) >= 0) { 
    throw new Error("[ERROR] 당첨 번호와 보너스 번호는 중복될 수 없습니다.");
  }
  return bonusNumber;
}

function checkLotteriesResult(lotteries, winningNumbers, bonusNumber) {
  const rankCount = new Array(6).fill(0);
  for (const lotto of lotteries) { 
    const [matchedNumberCount, isBonusNumberExist] = lotto.checkWinningStatus(winningNumbers, bonusNumber);
    const rank = calculateRank(matchedNumberCount, isBonusNumberExist);
    rankCount[rank]++;
  }
  return rankCount;
}

function calculateRank(matchedNumberCount, isBonusNumberExist) { 
  switch (matchedNumberCount) { 
    case 3:
      return 5;
    case 4:
      return 4;
    case 5:
      if (isBonusNumberExist) return 2;
      return 3;
    case 6:
      return 1;
  }
  return 6;
};

export default App;
