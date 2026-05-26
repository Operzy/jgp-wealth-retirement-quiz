import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Retirement Readiness Quiz · JGP Wealth Management",
  description:
    "Find out how close you are to retirement in 12 quick questions. A free assessment from JGP Wealth Management — Plan. Position. Prosper.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <header className="site-header">
          <img
            src="/logo.svg"
            alt="JGP Wealth Management"
            className="site-header-logo"
          />
        </header>
        {children}
        <footer className="site-footer">
          <p className="test-notice">
            This is a retirement readiness assessment from JGP Wealth Management for
            educational purposes only.{" "}
            <strong>It is not personalized financial advice.</strong>
          </p>
        </footer>
      </body>
    </html>
  );
}
