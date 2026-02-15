import { useEffect, useState } from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = input.trim();
    if (!value) return;

    if (editId) {
      setTodos((prev) =>
        prev.map((t) => (t.id === editId ? { ...t, text: value } : t))
      );
      setEditId(null);
    } else {
      const newTodo = { id: Date.now(), text: value };
      setTodos((prev) => [newTodo, ...prev]);
    }

    setInput("");
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
    if (editId === id) {
      setEditId(null);
      setInput("");
    }
  };

  const handleEdit = (todo) => {
    setInput(todo.text);
    setEditId(todo.id);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 560,
          border: "1px solid #e5e7eb",
          borderRadius: 16,
          padding: 20,
          textAlign: "center",
        }}
      >
        <h1 style={{ marginTop: 0, marginBottom: 12 }}>Todo App</h1>

        <TodoForm
          input={input}
          setInput={setInput}
          handleSubmit={handleSubmit}
          editId={editId}
        />

        <TodoList
          todos={todos}
          handleDelete={handleDelete}
          handleEdit={handleEdit}
        />
      </div>
    </div>
  );
}
