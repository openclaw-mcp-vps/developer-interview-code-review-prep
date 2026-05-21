import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeReview Prep – Practice Code Reviews with AI Feedback",
  description: "Sharpen your code review skills with AI-powered feedback. Practice identifying bugs, performance issues, and style violations before your next developer interview."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b67c2eb6-a2ce-4213-9b87-f72701473686"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
