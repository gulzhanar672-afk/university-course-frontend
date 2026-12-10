// Оновчлолгүй (A) хувилбар: энгийн img — эх файлыг бүтэн хэмжээгээр нь татна
export default function PlainBanner() {
  return (
    <section className="banner">
      <h2>Course Management</h2>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/course.jpg" alt="Course banner" width={800} height={400} />
    </section>
  );
}