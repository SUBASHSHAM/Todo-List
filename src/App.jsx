import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [todo, setTodo] = useState("");
  const [todolist, setTodolist] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const addTodo = () => {
    const trimmed = todo.trim();
    if (!trimmed) return;
    setTodolist([
      ...todolist,
      { id: Date.now(), text: trimmed, completed: false },
    ]);
    setTodo("");
  };

  const handleAddKey = (e) => {
    if (e.key === "Enter") addTodo();
  };

  const toggleCompleted = (id) => {
    setTodolist((prev) =>
      prev.map((it) => (it.id === id ? { ...it, completed: !it.completed } : it))
    );
  };

  const deleteTodo = (id) => {
    setTodolist((prev) => prev.filter((it) => it.id !== id));
    // if currently editing the deleted item, clear edit states
    if (editId === id) {
      setEditId(null);
      setEditText("");
    }
  };

  const startEdit = (e, item) => {
    e.stopPropagation();
    setEditId(item.id);
    setEditText(item.text);
  };

  const cancelEdit = (e) => {
    e?.stopPropagation();
    setEditId(null);
    setEditText("");
  };

  const saveEdit = (e) => {
    e?.stopPropagation();
    const trimmed = editText.trim();
    if (!trimmed) {
      // if empty, don't save — or you could delete the item
      return;
    }
    setTodolist((prev) =>
      prev.map((it) => (it.id === editId ? { ...it, text: trimmed } : it))
    );
    setEditId(null);
    setEditText("");
  };

  const handleEditKey = (e) => {
    if (e.key === "Enter") saveEdit(e);
    if (e.key === "Escape") cancelEdit(e);
  };

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <div className="input-container">
        <input
          type="text"
          placeholder="Add new Task...."
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
          onKeyDown={handleAddKey}
          aria-label="Add todo"
        />
        <button className="add-btn" onClick={addTodo} aria-label="Add">
          Add
        </button>
      </div>

      <ul className="todolist-container">
        {todolist.map((item) => (
          <li key={item.id} className="todo-row">
            {editId === item.id ? (
              <>
                <input
                  className="edit-input"
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={handleEditKey}
                  onClick={(e) => e.stopPropagation()}
                  autoFocus
                />
                <button
                  className="save-btn"
                  onClick={(e) => saveEdit(e)}
                  aria-label="Save"
                >
                  Save
                </button>
                <button
                  className="cancel-btn"
                  onClick={(e) => cancelEdit(e)}
                  aria-label="Cancel"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                {/* toggle only when clicking the text/span */}
                <span
                  className={`todo-text ${item.completed ? "completed" : ""}`}
                  onClick={() => toggleCompleted(item.id)}
                  title="Click to mark complete"
                  role="button"
                >
                  {item.text}
                </span>

                <div className="action-group">
                  <button
                    className="edit-btn"
                    onClick={(e) => startEdit(e, item)}
                    aria-label={`Edit ${item.text}`}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteTodo(item.id);
                    }}
                    aria-label={`Delete ${item.text}`}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
