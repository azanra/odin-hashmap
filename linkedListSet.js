import Node from "./node.js";

class LinkedListSet {
  #head;

  constructor() {
    this.head = null;
  }

  get head() {
    return this.#head;
  }

  set head(head) {
    this.#head = head;
  }

  append(value) {
    let temp = this.head;
    if (temp === null) {
      const node = new Node();
      node.value = value;
      this.head = node;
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

  contains(value) {
    let isContain = false;
    let temp = this.head;
    if (temp === null) return isContain;

    while (temp !== null) {
      if (temp.value === value) {
        isContain = true;
        break;
      }
      temp = temp.nextNode;
    }

    return isContain;
  }
}

export default LinkedListSet;
