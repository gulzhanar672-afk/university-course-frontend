"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

// next/dynamic: "График нээх" дарах хүртэл Chart-ийн JS chunk татагдахгүй.
// React.lazy-тай давхар хэрэглэхгүйн тулд энд өөр компонент (Chart) ачаална.
const Chart = dynamic(() => import("./Chart"), {
  loading: () => <p>График ачаалж байна...</p>
});

export default function DynamicReportPanel() {
  const [showChart, setShowChart] = useState(false);

  return (
    <section>
      <button type="button" onClick={() => setShowChart(true)} disabled={showChart}>
        График нээх (next/dynamic)
      </button>
      {showChart && <Chart />}
    </section>
  );
}