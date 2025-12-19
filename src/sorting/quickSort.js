/**
 * Быстрая сортировка (Quick Sort)
 * Временная сложность: O(n log n) в среднем, O(n²) в худшем случае
 * Пространственная сложность: O(log n)
 */

export function quickSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  const pivot = arr[Math.floor(arr.length / 2)];
  const left = [];
  const middle = [];
  const right = [];

  for (const element of arr) {
    if (element < pivot) {
      left.push(element);
    } else if (element > pivot) {
      right.push(element);
    } else {
      middle.push(element);
    }
  }

  return [...quickSort(left), ...middle, ...quickSort(right)];
}

/**
 * In-place версия быстрой сортировки
 */
export function quickSortInPlace(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pivotIndex = partition(arr, low, high);
    quickSortInPlace(arr, low, pivotIndex - 1);
    quickSortInPlace(arr, pivotIndex + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }

  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

// Пример использования (раскомментируйте для запуска)
// const arr = [64, 34, 25, 12, 22, 11, 90];
// console.log('Исходный массив:', arr);
// console.log('Отсортированный массив:', quickSort(arr));
// 
// const arr2 = [64, 34, 25, 12, 22, 11, 90];
// quickSortInPlace(arr2);
// console.log('In-place сортировка:', arr2);

