// Home componenti Goal Tracker uygulamasının ana sayfasıdır.
// Tüm state yönetimi ve CRUD işlemleri burada yapılır.

import { useEffect, useState } from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todos"));
    if (saved) setTodos(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = input.trim();
    if (!value) return;

    if (editId) {
      setTodos((prev) =>
        prev.map((t) =>
          t.id === editId ? { ...t, text: value } : t
        )
      );
      setEditId(null);
    } else {
      const newGoal = {
        id: Date.now(),
        text: value,
        done: false,
      };
      setTodos((prev) => [newGoal, ...prev]);
    }

    setInput("");
  };

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const handleEdit = (todo) => {
    setInput(todo.text);
    setEditId(todo.id);
  };

  const toggleDone = (id) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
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
        <h1 style={{ marginTop: 0, marginBottom: 12 }}>
          Goal Tracker
        </h1>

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
          toggleDone={toggleDone}
        />
      </div>
    </div>
  );
}
