import CourseBanner from "../../components/CourseBanner";
import ReportPanel from "../../components/ReportPanel";
import DynamicReportPanel from "../../components/DynamicReportPanel";

// B хувилбар (оновчлолтой): next/image + тайлан, график хэрэгтэй үед л ачаалагдана
export default function ReportsPage() {
  return (
    <main>
      <div className="card">
        <h1>Reports — оновчлолтой (B)</h1>
        <p className="muted">
          F12 → Network → JS шүүлтүүр нээгээд товч дарахад шинэ chunk татагдахыг ажиглана.
        </p>
      </div>

      <div className="card">
        <CourseBanner />
      </div>

      <div className="card">
        <ReportPanel />
      </div>

      <div className="card">
        <DynamicReportPanel />
      </div>
    </main>
  );
}