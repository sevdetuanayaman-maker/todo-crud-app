import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  // EKLEME
  function handleAdd() {
    if (text.trim() === "") return;

    if (editId) {
      // GÜNCELLEME
      setTasks(
        tasks.map((task) =>
          task.id === editId ? { ...task, name: text } : task
        )
      );
      setEditId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), name: text }]);
    }

    setText("");
  }

  // SİLME
  function handleDelete(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  // DÜZENLEME MODU
  function handleEdit(task) {
    setText(task.name);
    setEditId(task.id);
  }

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Todo App (CRUD Projesi)</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Görev yaz..."
        style={{ padding: "8px", width: "250px" }}
      />

      <button
        onClick={handleAdd}
        style={{
          marginLeft: "10px",
          padding: "8px 15px",
          cursor: "pointer",
        }}
      >
        {editId ? "Güncelle" : "Ekle"}
      </button>

      <ul style={{ marginTop: "20px" }}>
        {tasks.map((task) => (
          <li key={task.id} style={{ marginBottom: "10px" }}>
            {task.name}

            <button
              onClick={() => handleEdit(task)}
              style={{ marginLeft: "10px" }}
            >
              Düzenle
            </button>

            <button
              onClick={() => handleDelete(task.id)}
              style={{ marginLeft: "5px", color: "red" }}
            >
              Sil
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}