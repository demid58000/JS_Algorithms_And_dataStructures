/**
 * Структура данных: Стек (Stack)
 * LIFO - Last In First Out
 */

export class Stack {
  constructor() {
    this.items = [];
  }

  /**
   * Добавить элемент в стек
   */
  push(element) {
    this.items.push(element);
  }

  /**
   * Удалить и вернуть верхний элемент
   */
  pop() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items.pop();
  }

  /**
   * Вернуть верхний элемент без удаления
   */
  peek() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items[this.items.length - 1];
  }

  /**
   * Проверить, пуст ли стек
   */
  isEmpty() {
    return this.items.length === 0;
  }

  /**
   * Вернуть размер стека
   */
  size() {
    return this.items.length;
  }

  /**
   * Очистить стек
   */
  clear() {
    this.items = [];
  }

  /**
   * Вернуть все элементы стека
   */
  toArray() {
    return [...this.items];
  }
}

// Пример использования (раскомментируйте для запуска)
// const stack = new Stack();
// 
// stack.push(1);
// stack.push(2);
// stack.push(3);
// 
// console.log('Стек:', stack.toArray());
// console.log('Верхний элемент:', stack.peek());
// console.log('Размер:', stack.size());
// 
// console.log('Извлекаем:', stack.pop());
// console.log('Стек после pop:', stack.toArray());

