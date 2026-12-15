import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "ADDI | Portfolio",
  description: "Personal portfolio of ADDI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <footer className="footer">
          <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}