function countspaceNodes(node) {
let spaceCount = 0; //переменная подсчета пробельных узлов

   function Obhod(node) //функция рекурсивного обхода с узла node
   { 
   if (node.nodeType === Node.TEXT_NODE && /^\s*$/.test(node.nodeValue)) //проверяем, является ли узел текстовым и содержит ли он только пробельные узлы
      { spaceCount++;  }
   node.childNodes.forEach(childNode => {Obhod(childNode);}); //вызываем функцию Obhod для каждого дочернего узла (используем лямбда-выражение)
   }

   Obhod(node);

   return spaceCount;
   }

let root = document.getElementById('root');
let spaceNodesCount = countspaceNodes(root);

let resultContainer = document.getElementById('result');
resultContainer.textContent = 'Число пробельных узлов: ' + spaceNodesCount;