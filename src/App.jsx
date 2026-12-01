import { useState } from "react";
import useLocalStorage from "./hooks/hooks/useLocalStorage.js";
import TodoForm from "./components/TodoForm.jsx";
import FilterBar from "./components/FilterBar.jsx";
import TodoList from "./components/TodoList.jsx";

export default function App() {
  const [todos, setTodos] = useLocalStorage("todos", []);
  const [filter, setFilter] = useState("semua");

  const addTodo = (text) =>
    setTodos((prev) => [{ id: crypto.randomUUID(), text, done: false }, ...prev]);

  const toggleTodo = (id) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const editTodo = (id, text) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)));

  const deleteTodo = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));

  const clearDone = () => setTodos((prev) => prev.filter((t) => !t.done));

  const counts = {
    semua: todos.length,
    aktif: todos.filter((t) => !t.done).length,
    selesai: todos.filter((t) => t.done).length,
  };
  const visible = todos.filter((t) =>
    filter === "aktif" ? !t.done : filter === "selesai" ? t.done : true
  );

  return (
    <main>
      <h1>Daftar Kegiatan</h1>
      <TodoForm onAdd={addTodo} />
      <FilterBar filter={filter} counts={counts} onChange={setFilter} />
      <TodoList
        todos={visible}
        emptyText={
          todos.length === 0
            ? "Belum ada kegiatan. Tambahkan yang pertama di atas."
            : "Tidak ada kegiatan pada filter ini."
        }
        onToggle={toggleTodo}
        onEdit={editTodo}
        onDelete={deleteTodo}
      />
      {counts.selesai > 0 && (
        <button className="link" onClick={clearDone}>
          Hapus {counts.selesai} kegiatan selesai
        </button>
      )}
    </main>
  );
}