"use client";

import { useState } from "react";

// Server Component (departments/page.js)-оос өгөгдөл prop-оор авч,
// хайлтын интерактив хэсгийг browser дээр гүйцэтгэнэ
export default function DepartmentSearch({ departments }) {
  const [keyword, setKeyword] = useState("");

  const filtered = departments.filter((d) =>
    `${d.code} ${d.name}`.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <section>
      <div className="toolbar">
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Тэнхим хайх..."
        />
        <button type="button" onClick={() => setKeyword("")} disabled={!keyword}>
          Цэвэрлэх
        </button>
      </div>
      <ul>
        {filtered.map((d) => (
          <li key={d.id}>{d.code} — {d.name}</li>
        ))}
      </ul>
    </section>
  );
}