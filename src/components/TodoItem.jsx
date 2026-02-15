// TodoItem componenti tek bir hedefi temsil eder.
// todo: hedef nesnesi (id, text, done)
// handleEdit: hedefi düzenleme moduna alır
// handleDelete: hedefi siler
// toggleDone: hedefin done durumunu değiştirir

export default function TodoItem({ todo, handleEdit, handleDelete, toggleDone }) {
  return (
    // Her hedef bir <li> olarak listelenir
    <li
      style={{
        marginBottom: "10px",
        border: "1px solid #ccc",
        padding: "8px",
        display: "flex",
        justifyContent: "space-between",

        // done true ise arka planı yeşilimsi yapıyoruz
        backgroundColor: todo.done ? "#d1fae5" : "white",
      }}
    >
      {/* done true ise üstü çizili gösteriyoruz */}
      <span style={{ textDecoration: todo.done ? "line-through" : "none" }}>
        {todo.text}
      </span>

      <div>
        {/* Tamamlandı / Geri Al */}
        <button onClick={() => toggleDone(todo.id)}>
          {todo.done ? "Geri Al" : "Tamamlandı"}
        </button>

        {/* Düzenle */}
        <button onClick={() => handleEdit(todo)} style={{ marginLeft: "5px" }}>
          Düzenle
        </button>

        {/* Sil */}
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
