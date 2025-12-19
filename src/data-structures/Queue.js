/**
 * Структура данных: Очередь (Queue)
 * FIFO - First In First Out
 */

export class Queue {
  constructor() {
    this.items = [];
  }

  /**
   * Добавить элемент в очередь
   */
  enqueue(element) {
    this.items.push(element);
  }

  /**
   * Удалить и вернуть первый элемент
   */
  dequeue() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items.shift();
  }

  /**
   * Вернуть первый элемент без удаления
   */
  front() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items[0];
  }

  /**
   * Проверить, пуста ли очередь
   */
  isEmpty() {
    return this.items.length === 0;
  }

  /**
   * Вернуть размер очереди
   */
  size() {
    return this.items.length;
  }

  /**
   * Очистить очередь
   */
  clear() {
    this.items = [];
  }

  /**
   * Вернуть все элементы очереди
   */
  toArray() {
    return [...this.items];
  }
}

// Пример использования (раскомментируйте для запуска)
// const queue = new Queue();
// 
// queue.enqueue(1);
// queue.enqueue(2);
// queue.enqueue(3);
// 
// console.log('Очередь:', queue.toArray());
// console.log('Первый элемент:', queue.front());
// console.log('Размер:', queue.size());
// 
// console.log('Извлекаем:', queue.dequeue());
// console.log('Очередь после dequeue:', queue.toArray());

