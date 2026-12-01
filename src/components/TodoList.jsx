import TodoItem from "./TodoItem.jsx";

export default function TodoList({ todos, emptyText, onToggle, onEdit, onDelete }) {
  if (todos.length === 0) return <p className="empty">{emptyText}</p>;
  return (
    <ul className="list">
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  );
}