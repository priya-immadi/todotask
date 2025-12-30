import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  // Fetch todos
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:3000/todos");
    setTodos(res.data);
  };

  // Add todo
  const addTodo = async () => {
    if (!title) return;
    await axios.post("http://localhost:3000/todos", { title });
    setTitle("");
    fetchTodos();
  };

  // Toggle complete
  const toggleTodo = async (id, completed) => {
    await axios.put(`http://localhost:3000/todos/${id}`, {
      completed: !completed,
    });
    fetchTodos();
  };

  // Delete todo
  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:3000/todos/${id}`);
    fetchTodos();
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>TODO App</h2>

      <input
        type="text"
        value={title}
        placeholder="Enter todo"
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo._id, todo.completed)}
            />
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                marginLeft: "10px",
              }}
            >
              {todo.title}
            </span>
            <button onClick={() => deleteTodo(todo._id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
 