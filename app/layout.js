import "./globals.css"; // ← خیلی مهم: بدون این Tailwind اعمال نمی‌شود

export const metadata = {
  title: "Weekly To-Do",
  description: "Animated multi-page student demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-dvh bg-white text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
