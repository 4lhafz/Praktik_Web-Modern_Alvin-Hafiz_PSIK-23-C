// src/components/TodoList/TodoList.jsx
import React, { useState } from "react";
import "./TodoList.css";

const TodoList = () => {
  // State untuk todos array
  const [todos, setTodos] = useState([]);
  // State untuk input value
  const [inputValue, setInputValue] = useState("");
  // State untuk filter state
  const [filter, setFilter] = useState("all"); // all, active, completed

  // Fungsi untuk menambahkan todo baru
  const addTodo = () => {
    if (inputValue.trim() === "") return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInputValue("");
  };

  // Fungsi untuk menghapus todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Fungsi untuk toggle complete status
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Filter todos berdasarkan state filter
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true; // all
  });

  // Hitung statistik
  const totalTodos = todos.length;
  const activeTodos = todos.filter((todo) => !todo.completed).length;
  const completedTodos = todos.filter((todo) => todo.completed).length;

  return (
    <div className="todo-list">
      <h2>Todo List</h2>

      {/* Input untuk menambah todo baru */}
      <div className="todo-input">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new todo..."
        />
        <button onClick={addTodo}>Add</button>
      </div>

      {/* Filter untuk show all/active/completed */}
      <div className="filter-buttons">
        <button
          onClick={() => setFilter("all")}
          className={filter === "all" ? "active" : ""}
        >
          All ({totalTodos})
        </button>
        <button
          onClick={() => setFilter("active")}
          className={filter === "active" ? "active" : ""}
        >
          Active ({activeTodos})
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={filter === "completed" ? "active" : ""}
        >
          Completed ({completedTodos})
        </button>
      </div>

      {/* List todo items dengan checkbox */}
      <ul className="todo-items">
        {filteredTodos.map((todo) => (
          <li key={todo.id} className={todo.completed ? "completed" : ""}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleComplete(todo.id)}
            />
            <span>{todo.text}</span>
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>

      {/* Show statistics */}
      <div className="statistics">
        <p>Total Todos: {totalTodos}</p>
        <p>Active Todos: {activeTodos}</p>
        <p>Completed Todos: {completedTodos}</p>
      </div>
    </div>
  );
};

export default TodoList;
