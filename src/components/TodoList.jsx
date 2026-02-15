import TodoItem from "./TodoItem";

export default function TodoList({ todos, handleEdit, handleDelete }) {
  return (
    <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      ))}
    </ul>
  );
}
