const OPTIONS = [
  { value: "semua", label: "Semua" },
  { value: "aktif", label: "Belum selesai" },
  { value: "selesai", label: "Selesai" },
];

export default function FilterBar({ filter, counts, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Filter kegiatan">
      {OPTIONS.map((o) => (
        <button
          key={o.value}
          className={filter === o.value ? "chip active" : "chip"}
          aria-pressed={filter === o.value}
          onClick={() => onChange(o.value)}
        >
          {o.label} ({counts[o.value]})
        </button>
      ))}
    </div>
  );
}