import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Menu Calorie Checker – Verify Restaurant Menu Accuracy",
  description: "Cross-reference your restaurant menu items with USDA nutrition databases to flag calorie inaccuracies and avoid FDA compliance violations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a10c79f0-71f0-42ac-b8ba-fa52fe76c10c"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
