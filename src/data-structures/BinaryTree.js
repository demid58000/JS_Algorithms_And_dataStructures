/**
 * Структура данных: Бинарное дерево (Binary Tree)
 */

class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

export class BinaryTree {
  constructor() {
    this.root = null;
  }

  /**
   * Вставить значение в дерево
   */
  insert(value) {
    const newNode = new TreeNode(value);
    
    if (!this.root) {
      this.root = newNode;
      return;
    }

    let current = this.root;
    while (true) {
      if (value < current.value) {
        if (!current.left) {
          current.left = newNode;
          return;
        }
        current = current.left;
      } else if (value > current.value) {
        if (!current.right) {
          current.right = newNode;
          return;
        }
        current = current.right;
      } else {
        // Значение уже существует
        return;
      }
    }
  }

  /**
   * Поиск значения в дереве
   */
  search(value) {
    let current = this.root;
    
    while (current) {
      if (value === current.value) {
        return true;
      } else if (value < current.value) {
        current = current.left;
      } else {
        current = current.right;
      }
    }
    
    return false;
  }

  /**
   * Обход в глубину: Inorder (левый -> корень -> правый)
   */
  inorderTraversal(node = this.root, result = []) {
    if (node) {
      this.inorderTraversal(node.left, result);
      result.push(node.value);
      this.inorderTraversal(node.right, result);
    }
    return result;
  }

  /**
   * Обход в глубину: Preorder (корень -> левый -> правый)
   */
  preorderTraversal(node = this.root, result = []) {
    if (node) {
      result.push(node.value);
      this.preorderTraversal(node.left, result);
      this.preorderTraversal(node.right, result);
    }
    return result;
  }

  /**
   * Обход в глубину: Postorder (левый -> правый -> корень)
   */
  postorderTraversal(node = this.root, result = []) {
    if (node) {
      this.postorderTraversal(node.left, result);
      this.postorderTraversal(node.right, result);
      result.push(node.value);
    }
    return result;
  }

  /**
   * Обход в ширину (BFS)
   */
  levelOrderTraversal() {
    if (!this.root) {
      return [];
    }

    const result = [];
    const queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift();
      result.push(node.value);

      if (node.left) {
        queue.push(node.left);
      }
      if (node.right) {
        queue.push(node.right);
      }
    }

    return result;
  }
}

// Пример использования (раскомментируйте для запуска)
// const tree = new BinaryTree();
// 
// tree.insert(5);
// tree.insert(3);
// tree.insert(7);
// tree.insert(2);
// tree.insert(4);
// tree.insert(6);
// tree.insert(8);
// 
// console.log('Inorder:', tree.inorderTraversal());
// console.log('Preorder:', tree.preorderTraversal());
// console.log('Postorder:', tree.postorderTraversal());
// console.log('Level Order:', tree.levelOrderTraversal());
// console.log('Поиск 4:', tree.search(4));
// console.log('Поиск 10:', tree.search(10));

