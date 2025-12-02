import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Link from 'next/link';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Landing Page App - Modern & Beautiful',
  description: 'A modern landing page with portfolio, blog, and more',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <nav className="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md z-50 border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <Link
                href="/"
                className="text-2xl font-bold text-gray-900 dark:text-white"
              >
                Landing App
              </Link>
              <div className="hidden md:flex space-x-8">
                <Link
                  href="/"
                  className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition"
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition"
                >
                  About
                </Link>
                <Link
                  href="/portofolio"
                  className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition"
                >
                  Portfolio
                </Link>
                <Link
                  href="/blog"
                  className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition"
                >
                  Blog
                </Link>
                <Link
                  href="/contact"
                  className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition"
                >
                  Contact
                </Link>
                <Link
                  href="/dashboard"
                  className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition"
                >
                  Dashboard
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <main className="pt-16">{children}</main>
        <footer className="bg-gray-900 text-white py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              <div className="lg:col-span-2">
                <h3 className="text-xl font-bold mb-4">Landing App</h3>
                <p className="text-gray-400 mb-4">
                  Modern landing page solution with portfolio, blog, and
                  dashboard features.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Pages</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <Link href="/about" className="hover:text-white transition">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/portofolio"
                      className="hover:text-white transition"
                    >
                      Portfolio
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/portofolio/category"
                      className="hover:text-white transition"
                    >
                      Categories
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" className="hover:text-white transition">
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="hover:text-white transition"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Dashboard</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <Link
                      href="/dashboard"
                      className="hover:text-white transition"
                    >
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/dashboard/login"
                      className="hover:text-white transition"
                    >
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/dashboard/register"
                      className="hover:text-white transition"
                    >
                      Register
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/dashboard/analytics"
                      className="hover:text-white transition"
                    >
                      Analytics
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/dashboard/logs"
                      className="hover:text-white transition"
                    >
                      Logs
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/dashboard/settings"
                      className="hover:text-white transition"
                    >
                      Settings
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/dashboard/users"
                      className="hover:text-white transition"
                    >
                      Users
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <Link href="/" className="hover:text-white transition">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" className="hover:text-white transition">
                      Latest Posts
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2024 Landing Page App. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
