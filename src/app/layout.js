import "./globals.css";

export const metadata = {
  title: "MÃ NGUỒN MỞ // THỜI BAO CẤP",
  description: "Nghe nhạc album Mã Nguồn Mở - Thời Bao Cấp",
  keywords: ["music", "player", "album", "bao cấp", "retro"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
