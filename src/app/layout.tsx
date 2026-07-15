import "./globals.css";
export const metadata = { title: "NEURIXA" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" translate="no">
      <head><meta name="google" content="notranslate" /></head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
