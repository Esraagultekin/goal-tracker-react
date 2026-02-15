export default function TodoItem({ todo, handleEdit, handleDelete }) {
  return (
    <li
      style={{
        marginBottom: "10px",
        border: "1px solid #ccc",
        padding: "8px",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <span>{todo.text}</span>
      <div>
        <button onClick={() => handleEdit(todo)}>Düzenle</button>
        <button
          onClick={() => handleDelete(todo.id)}
          style={{ marginLeft: "5px", color: "red" }}
        >
          Sil
        </button>
      </div>
    </li>
  );
}
