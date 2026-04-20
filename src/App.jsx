import React, { useState } from "react";
import FileItem from "./component/FileItem";

const initialData = {
  id: 1,
  name: "root",
  isFolder: true,
  children: [
    {
      id: 2,
      name: "Documents",
      isFolder: true,
      children: [
        {
          id: 3,
          name: "Resume.pdf",
          isFolder: false,
        },
        {
          id: 4,
          name: "Notes.txt",
          isFolder: false,
        },
      ],
    },
    {
      id: 5,
      name: "Projects",
      isFolder: true,
      children: [
        {
          id: 6,
          name: "React App",
          isFolder: true,
          children: [
            {
              id: 7,
              name: "App.jsx",
              isFolder: false,
            },
          ],
        },
      ],
    },
    {
      id: 8,
      name: "todo.txt",
      isFolder: false,
    },
  ],
};

function App() {
  const [tree, setTree] = useState(initialData);

  function addNode(parentId, isFolder, name) {
    if (name === "") return;

    let newItem = {
      id: Date.now(),
      name: name,
      isFolder: isFolder,
    };

    if (isFolder === true) {
      newItem.children = [];
    }

    let newTree = structuredClone(tree);

    function traverse(node) {
      if (node.id === parentId) {
        if (!node.children) {
          node.children = [];
        }
        node.children.push(newItem);
        return;
      }

      if (node.children) {
        for (let i = 0; i < node.children.length; i++) {
          traverse(node.children[i]);
        }
      }
    }

    traverse(newTree);
    setTree(newTree);
  }

  function deleteNode(targetId) {
    let newTree = structuredClone(tree);

    function traverse(node) {
      if (!node.children) return;

      let updatedChildren = [];

      for (let i = 0; i < node.children.length; i++) {
        let child = node.children[i];

        if (child.id !== targetId) {
          updatedChildren.push(child);
        }
      }

      node.children = updatedChildren;

      for (let i = 0; i < node.children.length; i++) {
        traverse(node.children[i]);
      }
    }

    if (tree.id === targetId) return;

    traverse(newTree);
    setTree(newTree);
  }

  function editNode(targetId, newName) {
    if (newName === "") return;

    let newTree = structuredClone(tree);

    function traverse(node) {
      if (node.id === targetId) {
        node.name = newName;
        return;
      }

      if (node.children) {
        for (let i = 0; i < node.children.length; i++) {
          traverse(node.children[i]);
        }
      }
    }

    traverse(newTree);
    setTree(newTree);
  }

  return (
    <div>
      <h1>📂 File Explorer</h1>

      <FileItem
        item={tree}
        addNode={addNode}
        deleteNode={deleteNode}
        editNode={editNode}
      />
    </div>
  );
}

export default App;