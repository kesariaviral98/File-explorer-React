import React, { useState } from "react";

function FileItem(props) {
  const { item, addNode, deleteNode, editNode } = props;

  const [isOpen, setIsOpen] = useState(false);
  const [showInputBox, setShowInputBox] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [isAddingFolder, setIsAddingFolder] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(item.name);

  function handleAdd() {
    if (inputValue === "") return;

    addNode(item.id, isAddingFolder, inputValue);

    setInputValue("");
    setShowInputBox(false);
  }

  function handleEditSave() {
    if (editValue === "") return;

    editNode(item.id, editValue);
    setIsEditing(false);
  }

  function handleToggle() {
    if (item.isFolder === true) {
      if (isOpen === true) {
        setIsOpen(false);
      } else {
        setIsOpen(true);
      }
    }
  }

  // ICONS (clean)
  let icon = "";
  if (item.isFolder === true) {
    if (isOpen === true) {
      icon = "📂"; // open folder
    } else {
      icon = "📁"; // closed folder
    }
  } else {
    icon = "📄"; // file
  }

  return (
    <div style={{ marginLeft: "20px" }}>
      
      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
        
        {isEditing === true && (
          <div>
            <input
              value={editValue}
              onChange={(event) => setEditValue(event.target.value)}
            />
            <button onClick={handleEditSave}>💾 Save</button>
          </div>
        )}

        {isEditing === false && (
          <div onClick={handleToggle} style={{ cursor: "pointer" }}>
            {icon} {item.name}
          </div>
        )}

        <button onClick={() => setIsEditing(true)}>✏️ Edit</button>

        {item.isFolder === true && (
          <div>
            <button
              onClick={() => {
                setShowInputBox(true);
                setIsAddingFolder(false);
              }}
            >
              📄 Add File
            </button>

            <button
              onClick={() => {
                setShowInputBox(true);
                setIsAddingFolder(true);
              }}
            >
              📁 Add Folder
            </button>
          </div>
        )}

        <button onClick={() => deleteNode(item.id)}>🗑️ Delete</button>
      </div>

      {showInputBox === true && (
        <div style={{ marginTop: "5px" }}>
          <input
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="Enter name"
          />
          <button onClick={handleAdd}>➕ Add</button>
        </div>
      )}

      {item.isFolder === true &&
        isOpen === true &&
        item.children &&
        item.children.map(function (child) {
          return (
            <FileItem
              key={child.id}
              item={child}
              addNode={addNode}
              deleteNode={deleteNode}
              editNode={editNode}
            />
          );
        })}
    </div>
  );
}

export default FileItem;