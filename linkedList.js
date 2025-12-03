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
      const isFind = Object.keys(temp.value).find((val) => val === value);
      if (isFind) {
        isContain = true;
        break;
      }
      temp = temp.nextNode;
    }

    return isContain;
  }

  updateNode(key, newValue) {
    let temp = this.head;
    if (temp === null) return;

    while (temp !== null) {
      const isFind = Object.keys(temp.value).find((val) => val === key);
      if (isFind) {
        temp.value = { [isFind]: newValue };
        break;
      }
      temp = temp.nextNode;
    }
  }

  get(key) {
    let temp = this.head;
    if (temp === null) return;

    while (temp !== null) {
      const isFind = Object.keys(temp.value).find((val) => val === key);
      if (isFind) {
        return temp.value[isFind];
      }
      temp = temp.nextNode;
    }
  }
}

export default LinkedList;
