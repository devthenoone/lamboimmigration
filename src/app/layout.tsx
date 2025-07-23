// This is the root layout component for your Next.js app.
// It applies to all routes and provides the basic HTML structure.
// No need to define a layout for locales here.

import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
