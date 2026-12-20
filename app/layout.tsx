import type { Metadata } from "next";
import "./design.css";
import "./story.css";
import "./career.css";
import "./projects.css";
import "./highlights.css";
import "./examples.css";
import "./cover.css";
import "./showcase.css";
import "./motion.css";
import "./impact.css";

export const metadata: Metadata = {
  title: "Nezar Zakout — AI Engineer",
  description:
    "Nezar Zakout is an AI engineer at Bayzat and works part-time at Metachain. Explore his work on Gaza Connect, his AI projects, and his experience teaching in Gaza.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
