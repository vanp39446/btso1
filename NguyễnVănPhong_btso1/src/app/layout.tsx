
import type { Metadata } from "next";
import { Dancing_Script } from "next/font/google";
import "./globals.css";
import { ChopinLoginButton } from "./ChopinLoginButton";


const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
  weight: ["400", "700"],
});



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
  <body className={`${dancingScript.variable} font-sans bg-pink-50 min-h-screen`}>
        <div className="flex min-h-screen">
              <main className="flex-1 flex justify-center items-center bg-[#1e3557] min-h-screen">
                {children}
              </main>
        </div>
      </body>
    </html>
  );
}
