export default function TodoForm({ input, setInput, handleSubmit, editId }) {
  return (
    <form onSubmit={handleSubmit}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Görev yaz..."
        style={{ padding: "8px", width: "70%" }}
      />
      <button type="submit" style={{ padding: "8px", marginLeft: "5px" }}>
        {editId ? "Güncelle" : "Ekle"}
      </button>
    </form>
  );
}
