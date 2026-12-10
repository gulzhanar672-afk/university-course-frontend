import PlainBanner from "../../components/PlainBanner";
import Report from "../../components/Report";
import Chart from "../../components/Chart";

// A хувилбар (оновчлолгүй): энгийн img, тайлан ба графикийг шууд import хийсэн.
// Хэмжилтийн хүснэгтийн "Өмнө" баганыг энэ хуудсаар хэмжинэ.
export default function ReportsStaticPage() {
  return (
    <main>
      <div className="card">
        <h1>Reports — оновчлолгүй (A)</h1>
        <p className="muted">Тайлан, график анхнаасаа bundle-д орсон тул хуудас нээхэд шууд татагдана.</p>
      </div>

      <div className="card">
        <PlainBanner />
      </div>

      <div className="card">
        <Report />
      </div>

      <div className="card">
        <Chart />
      </div>
    </main>
  );
}