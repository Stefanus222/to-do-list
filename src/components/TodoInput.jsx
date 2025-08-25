import { useState } from "react";

function TodoInput({ addTodo }) {
  const [text, setText] = useState("");
  const [detail, setDetail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;
    addTodo(text, detail);
    setText("");
    setDetail("");
  };

  return (
    <form id="todoinput" onSubmit={handleSubmit}>
      <div className="grid">
        <input
          type="text"
          placeholder="Judul tugas..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input
          type="text"
          placeholder="Detail tugas..."
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
        />
      </div>
      <button type="submit">Tambah</button>
    </form>
  );
}

export default TodoInput;
