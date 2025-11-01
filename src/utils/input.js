import { Console } from '@woowacourse/mission-utils';

async function readString(promptMessage) {
  const input = await Console.readLineAsync(promptMessage);
  return input;
}

export default readString;
