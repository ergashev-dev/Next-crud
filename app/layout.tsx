import "./globals.css";

export const metadata = {
  title: "Mahsulotlar",
  description: "Next.js CRUD",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  );
}
