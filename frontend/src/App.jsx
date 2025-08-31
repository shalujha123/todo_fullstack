import {useEffect, useState } from "react";
import {
  getTodos,
  createTodo,
  deleteTodo,
  updateTodo,
} from "./services/api.js";

const App = () => {
  const [todos, setTodos] = useState([]);
  const [val, setVal] = useState("");
  const [editId, setEditId] = useState(null);

  // fetch all todos
  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    try {
      const res = await getTodos();
      setTodos(res.data);
    } catch (err) {
      console.log("failed to get todos", err);
    }
  }

  async function handleTodo() {
    if (val.trim() === "") {
      alert("Field should not be empty");
      return;
    }

    if (editId) {
      try {
        const res = await updateTodo(editId, { title: val });
        setTodos((prev) =>
          prev.map((todo) =>
            todo._id === editId ? { ...todo, title: res.data.data.title } : todo
          )
        );
        setEditId(null);
        setVal("");
      } catch (err) {
        console.log(err);
      }
    } else {
      try {
        const res = await createTodo({ title: val });
        setTodos((prev) => [...prev, res.data.data]);
        setVal("");
      } catch (err) {
        console.log(err);
      }
    }
  }

  async function handleDel(id) {
    try {
      await deleteTodo(id);
      setTodos(todos.filter((todo) => todo._id !== id));
    } catch (err) {
      console.log(err);
    }
  }

  function handleEdit(id, text) {
    setEditId(id);
    setVal(text);
  }

  return (
    <div>
      <h2>FullStack Todo</h2>
      <input
        type="text"
        placeholder="Add todo"
        value={val}
        onChange={(e) => setVal(e.target.value)}
      />
      <button onClick={handleTodo}>
        {editId ? "Update Todo" : "Add Todo"}
      </button>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            <h2>{todo.title}</h2>
            <button onClick={() => handleEdit(todo._id, todo.title)}>
              Edit
            </button>
            <button onClick={() => handleDel(todo._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
