import Image from "next/image";

// next/image: дэлгэцийн хэмжээнд тохируулж жижигрүүлсэн, WebP/AVIF форматтай,
// lazy loading-тэй зураг автоматаар үүсгэнэ
export default function CourseBanner() {
  return (
    <section className="banner">
      <h2>Course Management</h2>
      <Image
        src="/images/course.jpg"
        alt="Course banner"
        width={800}
        height={400}
      />
    </section>
  );
}