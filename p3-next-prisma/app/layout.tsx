import type { ReactNode } from "react";

export const metadata = { title: "AppCloud testprojekt 3" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="da">
      <body style={{ fontFamily: "system-ui, sans-serif", maxWidth: 640, margin: "2rem auto", padding: "0 1rem" }}>
        {children}
      </body>
    </html>
  );
}
