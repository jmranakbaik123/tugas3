import { useState } from "react";

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  function save() {
    const clean = draft.trim();
    if (!clean) return;
    onEdit(todo.id, clean);
    setEditing(false);
  }
  function cancel() {
    setDraft(todo.text);
    setEditing(false);
  }

  if (editing) {
    return (
      <li className="item">
        <input
          className="grow"
          value={draft}
          autoFocus
          aria-label="Ubah nama kegiatan"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") cancel();
          }}
        />
        <button onClick={save} disabled={!draft.trim()}>Simpan</button>
        <button className="ghost" onClick={cancel}>Batal</button>
      </li>
    );
  }

  return (
    <li className="item">
      <label className="grow check">
        <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
        <span className={todo.done ? "done" : ""}>{todo.text}</span>
      </label>
      <button className="ghost" onClick={() => setEditing(true)}>Ubah</button>
      <button className="ghost danger" onClick={() => onDelete(todo.id)}>Hapus</button>
    </li>
  );
}