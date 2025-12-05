import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Zap } from "lucide-react";
import { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Brand */}
            {/* <Link to="/" className="flex items-center gap-2 group">
              <div className="relative flex items-center gap-2">
                <div className="p-2 bg-primary rounded-lg group-hover:bg-primary/90 transition-colors">
                  <img src="../../public/logo.png" alt="" />
                </div>
                <span className="font-bold text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Elimu-Link
                </span>
              </div>
            </Link> */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative flex items-center gap-2">
                {/* Updated Image Container */}
                <div className="p-1 rounded-lg group-hover:bg-primary/90 transition-colors flex items-center justify-center">
                  <img
                    src="../../public/logo.png"
                    alt="Elimu-Link Logo"
                    // *** ADDED CLASSES BELOW ***
                    className="h-10 w-10 object-contain"
                  />
                </div>
                <span className="font-bold text-xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Elimu-Link
                </span>
              </div>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                to="/"
                className="text-sm font-medium text-slate-700 hover:text-primary transition-colors"
              >
                Home
              </Link>
              <Link
                to="/verify"
                className="text-sm font-medium text-slate-700 hover:text-primary transition-colors"
              >
                Band Verification
              </Link>
              <Link
                to="/tracker"
                className="text-sm font-medium text-slate-700 hover:text-primary transition-colors"
              >
                Tracker
              </Link>
              <Link
                to="/appeal"
                className="text-sm font-medium text-slate-700 hover:text-primary transition-colors"
              >
                Appeal Assistant
              </Link>
            </div>

            {/* CTA Button */}
            <Link to="/verify" className="hidden md:block">
              <Button className="bg-primary hover:bg-primary/90 text-white">
                Get Started
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 hover:bg-slate-100 rounded-lg">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 mt-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="p-2 bg-primary rounded-lg">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-white">Elimu-Link</span>
              </div>
              <p className="text-sm text-slate-400">
                Empowering students through AI-driven scholarship verification.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Features</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    to="/verify"
                    className="hover:text-primary transition-colors"
                  >
                    Band Verification
                  </Link>
                </li>
                <li>
                  <Link
                    to="/tracker"
                    className="hover:text-primary transition-colors"
                  >
                    Scholarship Tracker
                  </Link>
                </li>
                <li>
                  <Link
                    to="/appeal"
                    className="hover:text-primary transition-colors"
                  >
                    Appeal Assistant
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Contact</h3>
              <p className="text-sm">support@elimu-link.ke</p>
            </div>
          </div>
          <div className="border-t border-slate-700 mt-8 pt-8 text-center text-sm text-slate-400">
            <p>
              © 2024 Elimu-Link. Powered by Google Cloud AI and cutting-edge
              technology.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
