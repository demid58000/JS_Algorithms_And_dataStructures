/**
 * Бинарный поиск (Binary Search)
 * Временная сложность: O(log n)
 * Пространственная сложность: O(1)
 * Требует отсортированный массив
 */

/**
 * Итеративная версия
 */
export function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1; // Элемент не найден
}

/**
 * Рекурсивная версия
 */
export function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
  if (left > right) {
    return -1; // Элемент не найден
  }

  const mid = Math.floor((left + right) / 2);

  if (arr[mid] === target) {
    return mid;
  } else if (arr[mid] < target) {
    return binarySearchRecursive(arr, target, mid + 1, right);
  } else {
    return binarySearchRecursive(arr, target, left, mid - 1);
  }
}

// Пример использования (раскомментируйте для запуска)
// const arr = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
// const target = 7;
// 
// console.log('Массив:', arr);
// console.log(`Ищем элемент: ${target}`);
// console.log('Индекс (итеративно):', binarySearch(arr, target));
// console.log('Индекс (рекурсивно):', binarySearchRecursive(arr, target));

