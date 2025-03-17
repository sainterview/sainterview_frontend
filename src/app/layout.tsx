import { AuthProvider } from "@/context/AuthContext";
import { NotificationProvider } from "@/context/NotificationContext";
import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import { Toaster } from "react-hot-toast";
import LogRocket from "logrocket";

const urbanist = Urbanist({ subsets: ["latin-ext"] });

export const metadata: Metadata = {
  title: "Sainterview",
  description: "AI Interviews: Reduce Bias, Improve Candidate Experience .",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  LogRocket.init("ehjp5b/sainterview");
  return (
    <html lang="en" className="bg-[#121619] noscrollbar">
      <head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#5bbad5" />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#000000" />
      </head>
      <AuthProvider>
        <NotificationProvider>
          <body className={urbanist.className}>{children}</body>
          <Toaster position="top-right" reverseOrder={false} />
        </NotificationProvider>
      </AuthProvider>
    </html>
  );
}
