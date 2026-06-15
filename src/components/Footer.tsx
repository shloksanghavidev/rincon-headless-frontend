"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-slate-950 py-12 text-slate-400">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & About */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="h-8 w-8 rounded-lg bg-gradient-to-tr from-brand-cyan to-brand-purple flex items-center justify-center font-bold text-slate-950 text-lg">
                R
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-white">
                RINCON<span className="text-brand-purple font-black">.</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-xs">
              Building the next generation of fast, headless, and secure web solutions powered by Next.js and Cloudflare.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-semibold text-white mb-4">Solutions</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Headless CMS</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cloud Migrations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Performance Audits</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Edge Computing</a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Press Kit</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div>
            <h4 className="font-display text-sm font-semibold text-white mb-4">Stay Updated</h4>
            <p className="text-sm text-slate-400 mb-4">
              Subscribe to our developer newsletter for edge-computing tips.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="you@domain.com"
                className="w-full rounded-full border border-white/10 bg-slate-900 px-4 py-2 text-sm text-white placeholder-slate-500 focus:border-brand-cyan focus:outline-none focus:ring-1 focus:ring-brand-cyan"
              />
              <button
                type="submit"
                className="rounded-full bg-brand-cyan px-4 py-2 text-xs font-bold text-slate-950 hover:bg-white transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-8 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Rincon Digital Private Limited. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
