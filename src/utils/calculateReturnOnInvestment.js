import { PRIZE } from "../constants/index.js";

const calculateReturnOnInvestment = (rank, amount) => {
  const totalPrize =
    rank.first * PRIZE.first +
    rank.second * PRIZE.second +
    rank.third * PRIZE.third +
    rank.fourth * PRIZE.fourth +
    rank.fifth * PRIZE.fifth;

  if (amount === 0) {
    return "0.0";
  }

  return ((totalPrize / amount) * 100).toFixed(1);
};

export default calculateReturnOnInvestment;
