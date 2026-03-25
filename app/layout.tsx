import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BoardProvider } from "@/context/BoardContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Content Creator Board",
  description: "Kanban board for content creators",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <BoardProvider>{children}</BoardProvider>
      </body>
    </html>
  );
}
