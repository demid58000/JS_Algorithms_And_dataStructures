# Алгоритмы и структуры данных на JavaScript

Проект содержит коллекцию популярных алгоритмов и структур данных, реализованных на JavaScript.

## 📁 Структура проекта

```
algorithms-js/
├── src/
│   ├── sorting/          # Алгоритмы сортировки
│   │   ├── bubbleSort.js
│   │   ├── quickSort.js
│   │   ├── mergeSort.js
│   │   ├── insertionSort.js
│   │   └── selectionSort.js
│   ├── searching/        # Алгоритмы поиска
│   │   ├── binarySearch.js
│   │   └── linearSearch.js
│   ├── data-structures/  # Структуры данных
│   │   ├── Stack.js
│   │   ├── Queue.js
│   │   ├── LinkedList.js
│   │   └── BinaryTree.js
│   ├── graphs/           # Алгоритмы графов
│   │   └── Graph.js
│   └── index.js          # Главный файл экспорта
├── examples.js           # Примеры использования
├── package.json
└── README.md
```

## 🚀 Быстрый старт

### Установка зависимостей

```bash
npm install
```

### Запуск примеров

```bash
node examples.js
```

### Запуск отдельных алгоритмов

```bash
# Сортировка
node src/sorting/bubbleSort.js
node src/sorting/quickSort.js

# Поиск
node src/searching/binarySearch.js

# Структуры данных
node src/data-structures/Stack.js
```

## 📊 Алгоритмы сортировки

### Bubble Sort (Сортировка пузырьком)
- **Временная сложность:** O(n²)
- **Пространственная сложность:** O(1)
- **Файл:** `src/sorting/bubbleSort.js`

### Quick Sort (Быстрая сортировка)
- **Временная сложность:** O(n log n) в среднем, O(n²) в худшем случае
- **Пространственная сложность:** O(log n)
- **Файл:** `src/sorting/quickSort.js`

### Merge Sort (Сортировка слиянием)
- **Временная сложность:** O(n log n)
- **Пространственная сложность:** O(n)
- **Файл:** `src/sorting/mergeSort.js`

### Insertion Sort (Сортировка вставками)
- **Временная сложность:** O(n²)
- **Пространственная сложность:** O(1)
- **Файл:** `src/sorting/insertionSort.js`

### Selection Sort (Сортировка выбором)
- **Временная сложность:** O(n²)
- **Пространственная сложность:** O(1)
- **Файл:** `src/sorting/selectionSort.js`

## 🔍 Алгоритмы поиска

### Binary Search (Бинарный поиск)
- **Временная сложность:** O(log n)
- **Пространственная сложность:** O(1)
- **Требования:** Отсортированный массив
- **Файл:** `src/searching/binarySearch.js`

### Linear Search (Линейный поиск)
- **Временная сложность:** O(n)
- **Пространственная сложность:** O(1)
- **Файл:** `src/searching/linearSearch.js`

## 📚 Структуры данных

### Stack (Стек)
- **Принцип:** LIFO (Last In First Out)
- **Методы:** `push()`, `pop()`, `peek()`, `isEmpty()`, `size()`
- **Файл:** `src/data-structures/Stack.js`

### Queue (Очередь)
- **Принцип:** FIFO (First In First Out)
- **Методы:** `enqueue()`, `dequeue()`, `front()`, `isEmpty()`, `size()`
- **Файл:** `src/data-structures/Queue.js`

### LinkedList (Связный список)
- **Методы:** `append()`, `prepend()`, `remove()`, `find()`, `size()`
- **Файл:** `src/data-structures/LinkedList.js`

### BinaryTree (Бинарное дерево)
- **Методы:** `insert()`, `search()`, `inorderTraversal()`, `preorderTraversal()`, `postorderTraversal()`, `levelOrderTraversal()`
- **Файл:** `src/data-structures/BinaryTree.js`

## 🌐 Графы

### Graph (Граф)
- **Реализация:** Список смежности
- **Методы:** `addVertex()`, `addEdge()`, `removeEdge()`, `removeVertex()`, `dfsRecursive()`, `dfsIterative()`, `bfs()`
- **Файл:** `src/graphs/Graph.js`

## 💻 Примеры использования

### Импорт алгоритмов

```javascript
import {
  bubbleSort,
  quickSort,
  binarySearch,
  Stack,
  Queue,
  Graph
} from './src/index.js';
```

### Пример сортировки

```javascript
const arr = [64, 34, 25, 12, 22, 11, 90];
const sorted = bubbleSort(arr);
console.log(sorted); // [11, 12, 22, 25, 34, 64, 90]
```

### Пример бинарного поиска

```javascript
const sortedArr = [1, 3, 5, 7, 9, 11, 13];
const index = binarySearch(sortedArr, 7);
console.log(index); // 3
```

### Пример использования стека

```javascript
const stack = new Stack();
stack.push(1);
stack.push(2);
stack.push(3);
console.log(stack.pop()); // 3
console.log(stack.peek()); // 2
```

### Пример использования очереди

```javascript
const queue = new Queue();
queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);
console.log(queue.dequeue()); // 1
console.log(queue.front()); // 2
```

### Пример работы с графом

```javascript
const graph = new Graph();
graph.addVertex('A');
graph.addVertex('B');
graph.addEdge('A', 'B');
console.log(graph.dfsRecursive('A')); // ['A', 'B']
console.log(graph.bfs('A')); // ['A', 'B']
```

## 🧪 Тестирование

Для запуска тестов используйте:

```bash
npm test
```

## 📝 Примечания

- Все алгоритмы реализованы с учетом лучших практик
- Код содержит комментарии с указанием временной и пространственной сложности
- Каждый файл может быть запущен независимо для демонстрации работы алгоритма
- Проект использует ES6 модули (ESM)

## 📖 Дополнительные ресурсы

- [Big-O Cheat Sheet](https://www.bigocheatsheet.com/)
- [VisuAlgo - Визуализация алгоритмов](https://visualgo.net/)
- [Algorithm Visualizer](https://algorithm-visualizer.org/)

## 📄 Лицензия

MIT

