import { Console } from '@woowacourse/mission-utils';

export const retryOnFailure = async (asyncFn) => {
  while (true) {
    try {
      const result = await asyncFn();
      return result;
    } catch (error) {
      Console.print(error.message);
    }
  }
};