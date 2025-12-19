/**
 * Линейный поиск (Linear Search)
 * Временная сложность: O(n)
 * Пространственная сложность: O(1)
 */

export function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1; // Элемент не найден
}

/**
 * Версия с возвратом всех индексов
 */
export function linearSearchAll(arr, target) {
  const indices = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      indices.push(i);
    }
  }
  return indices;
}

// Пример использования (раскомментируйте для запуска)
// const arr = [64, 34, 25, 12, 22, 11, 90, 25];
// const target = 25;
// 
// console.log('Массив:', arr);
// console.log(`Ищем элемент: ${target}`);
// console.log('Первый индекс:', linearSearch(arr, target));
// console.log('Все индексы:', linearSearchAll(arr, target));

