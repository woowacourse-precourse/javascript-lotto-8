import Input from './Input.js';

class GameController {
  #input;
  #output;
  #validator;

  constructor() {
    this.#input = new Input();
  }
}
