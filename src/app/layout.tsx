
// This is the root layout component for your Next.js app.
// It is responsible for the <html> and <body> tags.
// Do not add any i18n logic here.

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
