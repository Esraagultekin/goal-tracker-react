// TodoForm componenti hedef ekleme ve güncelleme işlemlerini yapar.
// input: input alanındaki mevcut değer
// setInput: input değerini günceller
// handleSubmit: form gönderilince çalışır
// editId: düzenleme modunda olup olmadığımızı belirler (null değilse güncelleme)

export default function TodoForm({ input, setInput, handleSubmit, editId }) {
  return (
    // Form gönderildiğinde handleSubmit çalışır
    <form onSubmit={handleSubmit}>
      {/* Kullanıcının hedef yazdığı input alanı */}
      <input
        value={input} // state'e bağlı input
        onChange={(e) => setInput(e.target.value)} // yazdıkça state güncellenir
        placeholder="Hedef yaz..."
        style={{ padding: "8px", width: "70%" }}
      />

      {/* editId varsa "Güncelle", yoksa "Ekle" butonu görünür */}
      <button type="submit" style={{ padding: "8px", marginLeft: "5px" }}>
        {editId ? "Güncelle" : "Ekle"}
      </button>
    </form>
  );
}
