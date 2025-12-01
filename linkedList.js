import Node from "./node.js";

class LinkedList {
  #head;

  constructor() {
    this.#head = null;
  }

  set head(head) {
    this.#head = head;
  }

  get head() {
    return this.#head;
  }

  append(value) {
    let temp = this.head;
    if (temp === null) {
      const node = new Node();
      node.value = value;
      this.#head = node;
      return;
    }

    while (temp !== null) {
      if (temp.nextNode === null) {
        const node = new Node();
        node.value = value;
        temp.nextNode = node;
        break;
      }
      temp = temp.nextNode;
    }
  }
}

export default LinkedList;
