import "./globals.css";
import "./lab5.css";
import Providers from "./providers";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

export const metadata = {
  title: "University Course Management",
  description: "Next.js course frontend"
};

// layout нь Server Component хэвээр. Зөвхөн Providers, Header, Sidebar нь Client Component.
export default function RootLayout({ children }) {
  return (
    <html lang="mn">
      <body>
        <Providers>
          <Header />
          <div className="layout">
            <Sidebar />
            <div className="container">{children}</div>
          </div>
        </Providers>
      </body>
    </html>
  );
}