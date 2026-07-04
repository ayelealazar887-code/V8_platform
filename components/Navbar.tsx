import Link from "next/link";
import { Home, Settings, Info } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Navbar() {
  return (
    <nav className="border-b bg-white dark:bg-gray-900 dark:border-gray-800">
      <div className="flex justify-between items-center p-4 text-gray-900 dark:text-white">

        {/* Logo */}
        <div className="text-lg font-bold flex items-center gap-2">
          <Home size={18} />
          <Link href="/">V8</Link>
        </div>

        {/* Links */}
        <div className="flex items-center gap-4">

          <Link
            href="/settings"
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            <Settings size={18} />
            Settings
          </Link>

          <Link
            href="/about"
            className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          >
            <Info size={18} />
            About
          </Link>

          {/* 🌙 Dark mode toggle */}
          <ThemeToggle />

        </div>
      </div>
    </nav>
  );
}