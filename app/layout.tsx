import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zoom Background Noise Analyzer – Detect Distracting Audio in Calls",
  description:
    "Monitor real-time audio during Zoom calls and get instant alerts when background noise disrupts your meeting. Built for remote teams and meeting hosts."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="0ca86316-a49d-4251-a21c-649ac7ae183d"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
