import React from 'react'
import { useState } from 'react';
import './App.css';
const App = () => {
  const [todo, setTodo] = useState('');
  const [todolist, setTodolist] = useState([]);

  const addTodo = () => {
    if (todo.trim() !== '') {
      setTodolist([...todolist, { id:Date.now(),text: todo, completed: false }]);
      setTodo('');
    }
  };

  return (
    <div className='container'>
      <h1>To-Do List</h1>
      <div className="input-container">
      <input type="text" placeholder='Add new Task....'
      value={todo} 
      onChange={(e) => setTodo(e.target.value)}/>
      <button className="add-btn" onClick={addTodo}>Add</button>
      </div>
      <div>
        <ul className="todolist-container"> 
          {todolist.map((item) => (
             <li key={item.id}>{item.text}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App