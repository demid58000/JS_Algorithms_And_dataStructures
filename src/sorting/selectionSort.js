/**
 * Сортировка выбором (Selection Sort)
 * Временная сложность: O(n²)
 * Пространственная сложность: O(1)
 */

export function selectionSort(arr) {
  const array = [...arr];
  const n = array.length;

  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;

    // Находим минимальный элемент в неотсортированной части
    for (let j = i + 1; j < n; j++) {
      if (array[j] < array[minIndex]) {
        minIndex = j;
      }
    }

    // Меняем местами с первым элементом неотсортированной части
    if (minIndex !== i) {
      [array[i], array[minIndex]] = [array[minIndex], array[i]];
    }
  }

  return array;
}

// Пример использования (раскомментируйте для запуска)
// const arr = [64, 34, 25, 12, 22, 11, 90];
// console.log('Исходный массив:', arr);
// console.log('Отсортированный массив:', selectionSort(arr));

