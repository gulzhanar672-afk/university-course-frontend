"use client";

import { lazy, Suspense, useState } from "react";

// React.lazy: "Тайлан харах" дарах хүртэл Report-ийн JS chunk татагдахгүй
const Report = lazy(() => import("./Report"));

export default function ReportPanel() {
  const [showReport, setShowReport] = useState(false);

  return (
    <section>
      <button type="button" onClick={() => setShowReport(true)} disabled={showReport}>
        Тайлан харах (React.lazy)
      </button>

      {showReport && (
        <Suspense fallback={<p>Тайлан ачаалж байна...</p>}>
          <Report />
        </Suspense>
      )}
    </section>
  );
}