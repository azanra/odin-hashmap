class hashSet {
  #loadFactor;
  #capacity;

  constructor() {
    this.loadFactor = 0.75;
    this.capacity = 16;
  }

  get loadFactor() {
    return this.#loadFactor;
  }

  set loadFactor(loadFactor) {
    this.#loadFactor = loadFactor;
  }

  get capacity() {
    return this.#capacity;
  }

  set capacity(capacity) {
    this.#capacity = capacity;
  }
}
