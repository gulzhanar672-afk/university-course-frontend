"use client";

// Хайлтын талбар + цэвэрлэх товч. Утгыг parent компонент (useState) удирдана.
export default function SearchBox({ value, onChange, onClear, placeholder }) {
  return (
    <div className="toolbar">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      <button type="button" onClick={onClear} disabled={!value}>
        Цэвэрлэх
      </button>
    </div>
  );
}