"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../lib/api";

const WIDTH = 520;
const BAR_HEIGHT = 28;
const GAP = 14;
const LABEL_WIDTH = 150;

// Статистикийн график — тэнхим тус бүрийн хичээлийн тоо (SVG)
export default function Chart() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([apiFetch("/courses"), apiFetch("/departments")])
      .then(([courses, departments]) => {
        const data = departments.map((d) => ({
          label: d.name,
          value: courses.filter((c) => c.departmentId === d.id).length
        }));
        const unassigned = courses.filter(
          (c) => !departments.some((d) => d.id === c.departmentId)
        ).length;
        if (unassigned > 0) data.push({ label: "Тэнхимгүй", value: unassigned });
        setRows(data);
      })
      .catch(() => setError("Графикийн мэдээлэл авахад алдаа гарлаа"));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!rows) return <p>График ачаалж байна...</p>;

  const max = Math.max(1, ...rows.map((r) => r.value));
  const plotWidth = WIDTH - LABEL_WIDTH - 40;
  const height = rows.length * (BAR_HEIGHT + GAP);

  return (
    <section>
      <h2>Тэнхим тус бүрийн хичээлийн тоо</h2>
      <svg
        viewBox={`0 0 ${WIDTH} ${height}`}
        width="100%"
        style={{ maxWidth: WIDTH }}
        role="img"
        aria-label="Тэнхим тус бүрийн хичээлийн тоо"
      >
        {rows.map((row, i) => {
          const y = i * (BAR_HEIGHT + GAP);
          const w = (row.value / max) * plotWidth;
          return (
            <g key={row.label}>
              <text x={0} y={y + BAR_HEIGHT / 2 + 5} fontSize="14" fill="currentColor">
                {row.label}
              </text>
              <rect x={LABEL_WIDTH} y={y} width={w} height={BAR_HEIGHT} rx="4" fill="#2563eb" />
              <text x={LABEL_WIDTH + w + 8} y={y + BAR_HEIGHT / 2 + 5} fontSize="14" fill="currentColor">
                {row.value}
              </text>
            </g>
          );
        })}
      </svg>
    </section>
  );
}