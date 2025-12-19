/**
 * Структура данных: Связный список (Linked List)
 */

class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

export class LinkedList {
  constructor() {
    this.head = null;
    this.length = 0;
  }

  /**
   * Добавить элемент в начало списка
   */
  prepend(data) {
    const newNode = new Node(data);
    newNode.next = this.head;
    this.head = newNode;
    this.length++;
  }

  /**
   * Добавить элемент в конец списка
   */
  append(data) {
    const newNode = new Node(data);
    
    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;
      while (current.next) {
        current = current.next;
      }
      current.next = newNode;
    }
    
    this.length++;
  }

  /**
   * Удалить элемент по значению
   */
  remove(data) {
    if (!this.head) {
      return false;
    }

    if (this.head.data === data) {
      this.head = this.head.next;
      this.length--;
      return true;
    }

    let current = this.head;
    while (current.next) {
      if (current.next.data === data) {
        current.next = current.next.next;
        this.length--;
        return true;
      }
      current = current.next;
    }

    return false;
  }

  /**
   * Найти элемент
   */
  find(data) {
    let current = this.head;
    while (current) {
      if (current.data === data) {
        return current;
      }
      current = current.next;
    }
    return null;
  }

  /**
   * Вернуть размер списка
   */
  size() {
    return this.length;
  }

  /**
   * Проверить, пуст ли список
   */
  isEmpty() {
    return this.length === 0;
  }

  /**
   * Вернуть все элементы в виде массива
   */
  toArray() {
    const result = [];
    let current = this.head;
    while (current) {
      result.push(current.data);
      current = current.next;
    }
    return result;
  }

  /**
   * Вывести список
   */
  print() {
    let current = this.head;
    const values = [];
    while (current) {
      values.push(current.data);
      current = current.next;
    }
    console.log(values.join(' -> '));
  }
}

// Пример использования (раскомментируйте для запуска)
// const list = new LinkedList();
// 
// list.append(1);
// list.append(2);
// list.append(3);
// list.prepend(0);
// 
// console.log('Список:');
// list.print();
// console.log('Размер:', list.size());
// console.log('Массив:', list.toArray());
// 
// list.remove(2);
// console.log('После удаления 2:');
// list.print();

