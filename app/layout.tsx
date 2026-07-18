import type { Metadata } from "next";
import "./globals.css";
import styles from "./shell.module.css";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import TopBar from "@/components/layout/TopBar/TopBar";

export const metadata: Metadata = {
  title: "VC Brain",
  description: "Internal investor dashboard for sourcing, screening, diligence, and decisions.",
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = window.localStorage.getItem("vc-brain-theme");
    document.documentElement.dataset.theme = stored === "dark" ? "dark" : "light";
  } catch (e) {
    document.documentElement.dataset.theme = "light";
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light">
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <div className={styles.shell}>
          <Sidebar />
          <div className={styles.main}>
            <TopBar />
            <main className={styles.content}>{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
