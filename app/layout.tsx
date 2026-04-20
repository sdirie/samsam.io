import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Samsam Dirie",
  description: "Personal website of Samsam Dirie",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1 max-w-2xl mx-auto w-full px-6 py-16">
          {children}
        </main>
        <footer className="text-center text-sm text-gray-400 py-8">
          © {new Date().getFullYear()} Samsam Dirie
        </footer>
      </body>
    </html>
  );
}
