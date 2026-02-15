// TodoList componenti tüm hedefleri liste halinde gösterir.
// todos: hedeflerin bulunduğu dizi
// handleEdit: hedefi düzenlemeye alır
// handleDelete: hedefi siler
// toggleDone: hedefin tamamlanma durumunu değiştirir

import TodoItem from "./TodoItem";

export default function TodoList({ todos, handleEdit, handleDelete, toggleDone }) {
  return (
    // Listeyi noktasız ve boşluksuz göstermek için temel stil veriyoruz
    <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
      {/* todos dizisindeki her eleman için TodoItem render edilir */}
      {todos.map((todo) => (
        <TodoItem
          key={todo.id} // React için benzersiz anahtar
          todo={todo} // hedef nesnesi
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          toggleDone={toggleDone}
        />
      ))}
    </ul>
  );
}
