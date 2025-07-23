// This is the root layout component for your Next.js app.
// It applies to all routes and provides the basic HTML structure.

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
