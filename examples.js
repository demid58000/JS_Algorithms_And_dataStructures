/**
 * Примеры использования алгоритмов и структур данных
 */

import {
  bubbleSort,
  quickSort,
  mergeSort,
  insertionSort,
  selectionSort,
  binarySearch,
  linearSearch,
  Stack,
  Queue,
  LinkedList,
  BinaryTree,
  Graph
} from './src/index.js';

console.log('='.repeat(60));
console.log('ПРИМЕРЫ ИСПОЛЬЗОВАНИЯ АЛГОРИТМОВ И СТРУКТУР ДАННЫХ');
console.log('='.repeat(60));

// Примеры сортировки
console.log('\n📊 СОРТИРОВКА');
console.log('-'.repeat(60));
const unsortedArray = [64, 34, 25, 12, 22, 11, 90];
console.log('Исходный массив:', unsortedArray);
console.log('Bubble Sort:', bubbleSort(unsortedArray));
console.log('Quick Sort:', quickSort(unsortedArray));
console.log('Merge Sort:', mergeSort(unsortedArray));
console.log('Insertion Sort:', insertionSort(unsortedArray));
console.log('Selection Sort:', selectionSort(unsortedArray));

// Примеры поиска
console.log('\n🔍 ПОИСК');
console.log('-'.repeat(60));
const sortedArray = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
console.log('Отсортированный массив:', sortedArray);
console.log('Бинарный поиск (7):', binarySearch(sortedArray, 7));
console.log('Бинарный поиск (20):', binarySearch(sortedArray, 20));

const searchArray = [64, 34, 25, 12, 22, 11, 90, 25];
console.log('\nМассив для линейного поиска:', searchArray);
console.log('Линейный поиск (25):', linearSearch(searchArray, 25));

// Примеры структур данных
console.log('\n📚 СТРУКТУРЫ ДАННЫХ');
console.log('-'.repeat(60));

// Стек
console.log('\n1. Стек (Stack):');
const stack = new Stack();
stack.push(1);
stack.push(2);
stack.push(3);
console.log('Стек:', stack.toArray());
console.log('Верхний элемент:', stack.peek());
console.log('Извлекаем:', stack.pop());
console.log('Стек после pop:', stack.toArray());

// Очередь
console.log('\n2. Очередь (Queue):');
const queue = new Queue();
queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);
console.log('Очередь:', queue.toArray());
console.log('Первый элемент:', queue.front());
console.log('Извлекаем:', queue.dequeue());
console.log('Очередь после dequeue:', queue.toArray());

// Связный список
console.log('\n3. Связный список (Linked List):');
const list = new LinkedList();
list.append(1);
list.append(2);
list.append(3);
list.prepend(0);
console.log('Список:');
list.print();
list.remove(2);
console.log('После удаления 2:');
list.print();

// Бинарное дерево
console.log('\n4. Бинарное дерево (Binary Tree):');
const tree = new BinaryTree();
tree.insert(5);
tree.insert(3);
tree.insert(7);
tree.insert(2);
tree.insert(4);
tree.insert(6);
tree.insert(8);
console.log('Inorder обход:', tree.inorderTraversal());
console.log('Preorder обход:', tree.preorderTraversal());
console.log('Postorder обход:', tree.postorderTraversal());
console.log('Обход в ширину:', tree.levelOrderTraversal());

// Граф
console.log('\n5. Граф (Graph):');
const graph = new Graph();
graph.addVertex('A');
graph.addVertex('B');
graph.addVertex('C');
graph.addVertex('D');
graph.addVertex('E');
graph.addVertex('F');

graph.addEdge('A', 'B');
graph.addEdge('A', 'C');
graph.addEdge('B', 'D');
graph.addEdge('C', 'E');
graph.addEdge('D', 'E');
graph.addEdge('D', 'F');
graph.addEdge('E', 'F');

console.log('Список смежности:', graph.adjacencyList);
console.log('DFS (рекурсивно):', graph.dfsRecursive('A'));
console.log('DFS (итеративно):', graph.dfsIterative('A'));
console.log('BFS:', graph.bfs('A'));

console.log('\n' + '='.repeat(60));

