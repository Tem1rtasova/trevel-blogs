import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Travel Blog",
  description: "My travel adventure blog",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans"> 
        <Navbar />
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}
