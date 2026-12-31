import type { Metadata } from "next";
import "./site.css";

export const metadata: Metadata = {
  title: { default: "CESP LED | Homepage", template: "%s | CESP LED" },
  description: "Industrial LED lighting specialists in the UAE.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Page effects add classes to <html> after hydration.
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
