import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Akshay Sharma | Frontend Developer",
  description:
    "Portfolio of Akshay Sharma - Frontend Developer skilled in React, Next.js, and AI-integrated applications.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <body className={inter.className}>{children}</body>
    </html>
  );
}
