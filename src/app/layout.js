import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata = {
  title: "AGROCAST Dashboard",
  description: "Smart Agriculture Monitoring System",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} h-full antialiased`}
      style={{ "--font-sans": "var(--font-outfit)" }}
    >
      <body className={`${outfit.className} min-h-full flex flex-col font-sans`}>{children}</body>
    </html>
  );
}
