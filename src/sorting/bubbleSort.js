/**
 * Сортировка пузырьком (Bubble Sort)
 * Временная сложность: O(n²)
 * Пространственная сложность: O(1)
 */

export function bubbleSort(arr) {
  const array = [...arr]; // Создаем копию массива
  const n = array.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      if (array[j] > array[j + 1]) {
        // Меняем местами элементы
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        swapped = true;
      }
    }
    // Если не было обменов, массив уже отсортирован
    if (!swapped) break;
  }

  return array;
}

// Пример использования (раскомментируйте для запуска)
// const arr = [64, 34, 25, 12, 22, 11, 90];
// console.log('Исходный массив:', arr);
// console.log('Отсортированный массив:', bubbleSort(arr));

