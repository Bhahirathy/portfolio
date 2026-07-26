import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Bhakirathi A | Full Stack Developer",
    template: "%s | Bhakirathi A",
  },
  description:
    "Full Stack Developer specializing in Node.js, NestJS, React.js, Next.js, PostgreSQL, Redis, and RabbitMQ — building secure REST APIs, RBAC authentication, and scalable backend systems.",
  keywords: [
    "Bhakirathi A",
    "Full Stack Developer",
    "Backend Developer",
    "NestJS Developer",
    "Node.js Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "PostgreSQL Developer",
  ],
  authors: [
    {
      name: "Bhakirathi A",
    },
  ],
  icons: {
    icon: [
      {
        url: "/profile.jpeg",
        type: "image/jpeg",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}