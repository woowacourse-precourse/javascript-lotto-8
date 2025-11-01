class EventObserver {
  #listeners;

  constructor() {
    this.#listeners = [];
  }

  subscribe(listener) {
    this.#listeners.push(listener);
  }

  notify(eventData) {
    this.#listeners.forEach(listener => listener(eventData));
  }
}

export default EventObserver;
