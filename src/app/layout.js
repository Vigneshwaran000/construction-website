// Root layout for the Construction Website.

import "./globals.css";

export const metadata = {
  title: "Construction | Building Your Vision",
  description: "Professional construction and engineering services.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
