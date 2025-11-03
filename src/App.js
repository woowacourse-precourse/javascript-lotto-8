import { Console, Random } from "@woowacourse/mission-utils";
import Lotto from "./Lotto.js";

const WINNER_PRIZE = [0, 2_000_000_000, 30_000_000, 1_500_000, 50_000, 5_000];


class App {
  async run() {
    const budget = await setupLottoBudget();
    const lotteries = purchaseLotto(budget);
    const winningNumbers = await setupWinningNum();
    const bonusNumber = await setupBonusNum(winningNumbers);
    const rankCount = checkLotteriesResult(lotteries, winningNumbers, bonusNumber);
    calculateProfit(budget, rankCount);
  }
}

async function setupLottoBudget() { 
  let input = await Console.readLineAsync("구입 금액을 입력해 주세요.\n");
  if (Number.isNaN(input) || Number.isNaN(Number(input))) { 
    throw new Error("[ERROR] 구입 금액은 정수여야 합니다.");
  }
  input = Number(input);
  if (input <= 0 || input % 1000 !== 0) { 
    throw new Error("[ERROR] 구입 금액은 1,000원 단위여야 합니다.");
  }
  Console.print("");
  return input;
}

function createLotto() { 
  return new Lotto(Random.pickUniqueNumbersInRange(1, 45, 6).sort((a, b) => a - b));
}

function purchaseLotto(budget) { 
  const quantity = budget / 1000;
  Console.print(`${quantity}개를 구매했습니다.\n`);
  const lotteries = new Array(quantity);
  for (let i = 0; i < quantity; i++) { 
    lotteries[i] = createLotto();
    Console.print(lotteries[i].toString());
  }
  Console.print("");
  return lotteries;
}

async function setupWinningNum() { 
  let winningNumbers = await Console.readLineAsync("당첨 번호를 입력해 주세요.\n");
  winningNumbers = winningNumbers.split(",");
  if (winningNumbers.length !== 6) { 
    throw new Error("[ERROR] 당첨 번호는 쉼표를 기준으로 구분되는 6개의 문자여야 합니다.");
  }
  for (let i = 0, len = winningNumbers.length; i < len; i++) { 
    winningNumbers[i] = validateWinningNum(winningNumbers[i]);
  }
  checkDuplicationWinningNum(winningNumbers);

  Console.print("");
  return winningNumbers;
}

function validateWinningNum(number) { 
  if (Number.isNaN(number) || Number.isNaN(Number(number))) { 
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
  let bonusNumber = await Console.readLineAsync("보너스 번호를 입력해 주세요.\n");
  if (Number.isNaN(bonusNumber) || Number.isNaN(Number(bonusNumber))) { 
      throw new Error("[ERROR] 보너스 번호는 정수여야 합니다.");
  }
  bonusNumber = validateWinningNum(bonusNumber);
  if (winningNumbers.indexOf(bonusNumber) >= 0) { 
    throw new Error("[ERROR] 당첨 번호와 보너스 번호는 중복될 수 없습니다.");
  }
  
  Console.print("");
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
  return 0;
};

function calculateProfit(budget, rankCount) { 
  let totalProfit = 0;
  let profitRate = 0;
  Console.print("당첨 통계");
  Console.print("------");
  Console.print(`3개 일치 (5,000원) - ${rankCount[5]}개`);
  totalProfit += WINNER_PRIZE[5] * rankCount[5];
  Console.print(`4개 일치 (50,000원) - ${rankCount[4]}개`);
  totalProfit += WINNER_PRIZE[4] * rankCount[4];
  Console.print(`5개 일치 (1,500,000원) - ${rankCount[3]}개`);
  totalProfit += WINNER_PRIZE[3] * rankCount[3];
  Console.print(`5개 일치, 보너스 볼 일치 (30,000,000원) - ${rankCount[2]}개`);
  totalProfit += WINNER_PRIZE[2] * rankCount[2];
  Console.print(`6개 일치 (2,000,000,000원) - ${rankCount[1]}개`);
  totalProfit += WINNER_PRIZE[1] * rankCount[1];
  profitRate = (totalProfit / budget * 100).toFixed(1);
  Console.print(`총 수익률은 ${profitRate}%입니다.`);
}
  
export default App;
