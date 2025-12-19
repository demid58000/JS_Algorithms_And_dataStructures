/**
 * Сортировка вставками (Insertion Sort)
 * Временная сложность: O(n²)
 * Пространственная сложность: O(1)
 * Эффективна для небольших массивов и почти отсортированных данных
 */

export function insertionSort(arr) {
  const array = [...arr];
  
  for (let i = 1; i < array.length; i++) {
    const key = array[i];
    let j = i - 1;

    // Сдвигаем элементы больше key вправо
    while (j >= 0 && array[j] > key) {
      array[j + 1] = array[j];
      j--;
    }
    array[j + 1] = key;
  }

  return array;
}

// Пример использования (раскомментируйте для запуска)
// const arr = [64, 34, 25, 12, 22, 11, 90];
// console.log('Исходный массив:', arr);
// console.log('Отсортированный массив:', insertionSort(arr));

