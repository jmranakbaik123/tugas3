import { useState } from "react";

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) {
      setError("Nama kegiatan tidak boleh kosong.");
      return;
    }
    onAdd(clean);
    setText("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit} className="row" noValidate>
      <div className="grow">
        <input
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError("");
          }}
          placeholder="Kegiatan baru…"
          aria-label="Kegiatan baru"
          aria-invalid={error ? "true" : "false"}
        />
        {error && <small className="msg" role="alert">{error}</small>}
      </div>
      <button type="submit">Tambah</button>
    </form>
  );
}