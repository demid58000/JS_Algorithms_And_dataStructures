/**
 * Простые тесты для проверки работы алгоритмов
 */

import {
  bubbleSort,
  quickSort,
  mergeSort,
  binarySearch,
  linearSearch,
  Stack,
  Queue
} from './src/index.js';

console.log('🧪 ТЕСТИРОВАНИЕ АЛГОРИТМОВ\n');

// Тест сортировки
console.log('1. Тест сортировки:');
const testArray = [64, 34, 25, 12, 22, 11, 90];
const sorted = bubbleSort(testArray);
const expected = [11, 12, 22, 25, 34, 64, 90];
console.log(`   Исходный: [${testArray.join(', ')}]`);
console.log(`   Результат: [${sorted.join(', ')}]`);
console.log(`   Ожидаемый: [${expected.join(', ')}]`);
console.log(`   ✅ ${JSON.stringify(sorted) === JSON.stringify(expected) ? 'ПРОШЕЛ' : 'ПРОВАЛЕН'}\n`);

// Тест бинарного поиска
console.log('2. Тест бинарного поиска:');
const searchArray = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
const index = binarySearch(searchArray, 7);
console.log(`   Массив: [${searchArray.join(', ')}]`);
console.log(`   Ищем: 7`);
console.log(`   Индекс: ${index}`);
console.log(`   ✅ ${index === 3 ? 'ПРОШЕЛ' : 'ПРОВАЛЕН'}\n`);

// Тест стека
console.log('3. Тест стека:');
const stack = new Stack();
stack.push(1);
stack.push(2);
stack.push(3);
const popped = stack.pop();
console.log(`   Добавили: 1, 2, 3`);
console.log(`   Извлекли: ${popped}`);
console.log(`   Верхний элемент: ${stack.peek()}`);
console.log(`   ✅ ${popped === 3 && stack.peek() === 2 ? 'ПРОШЕЛ' : 'ПРОВАЛЕН'}\n`);

// Тест очереди
console.log('4. Тест очереди:');
const queue = new Queue();
queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);
const dequeued = queue.dequeue();
console.log(`   Добавили: 1, 2, 3`);
console.log(`   Извлекли: ${dequeued}`);
console.log(`   Первый элемент: ${queue.front()}`);
console.log(`   ✅ ${dequeued === 1 && queue.front() === 2 ? 'ПРОШЕЛ' : 'ПРОВАЛЕН'}\n`);

console.log('✨ Все тесты завершены!');

