import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { BoardProvider } from "@/context/BoardContext";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
});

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
      <body className={dmSans.className}>
        <BoardProvider>{children}</BoardProvider>
      </body>
    </html>
  );
}
