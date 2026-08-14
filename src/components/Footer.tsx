import { BookOpen, Heart, ArrowUpRight, ShieldCheck, Sparkles, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#1A1817] text-[#FAF7F2] border-t border-white/10 mt-24">
      {/* Elevare Value Banner */}
      <div className="border-b border-white/10 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#FAF7F2] shrink-0">
                <ShieldCheck size={20} className="text-[#BD8E36]" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-wider uppercase text-white mb-1">
                  100% Student Verified
                </h4>
                <p className="text-xs text-[#B8B0A2] leading-relaxed">
                  Every textbook listing is posted by peer students on verified college campuses.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#FAF7F2] shrink-0">
                <Sparkles size={20} className="text-[#C25741]" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-wider uppercase text-white mb-1">
                  AI-Powered Precision
                </h4>
                <p className="text-xs text-[#B8B0A2] leading-relaxed">
                  Automated condition appraisal & transparent descriptions for honest exchanges.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#FAF7F2] shrink-0">
                <RefreshCw size={20} className="text-[#2F4538]" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-wider uppercase text-white mb-1">
                  Circular Campus Economy
                </h4>
                <p className="text-xs text-[#B8B0A2] leading-relaxed">
                  Reduce textbook waste and keep semester expenses minimal within your campus.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand & Editorial Mission */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="flex items-center gap-3 no-underline">
              <div className="w-9 h-9 rounded-full bg-[#FAF7F2] text-[#1A1817] flex items-center justify-center">
                <BookOpen size={18} />
              </div>
              <span className="font-serif text-2xl tracking-tight text-white">
                CampusMarket
              </span>
            </Link>
            <p className="font-serif text-lg text-[#DFD8CE] italic leading-relaxed max-w-sm">
              "Dedicated to making academic knowledge accessible, affordable, and circular for every ambitious student."
            </p>
            <p className="text-xs text-[#8A8175] uppercase tracking-[0.15em] font-semibold">
              The Peer-to-Peer Academic Exchange
            </p>
          </div>

          {/* Directory Links */}
          <div className="md:col-span-3 md:col-start-7">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8B0A2] mb-4">
              Marketplace
            </h4>
            <ul className="space-y-2.5 list-none p-0 m-0">
              <li>
                <Link
                  to="/browse"
                  className="text-xs text-[#FAF7F2]/80 hover:text-white transition-colors no-underline uppercase tracking-wider flex items-center gap-1 group"
                >
                  Browse Textbooks
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  to="/sell"
                  className="text-xs text-[#FAF7F2]/80 hover:text-white transition-colors no-underline uppercase tracking-wider flex items-center gap-1 group"
                >
                  Sell a Textbook
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link
                  to="/wanted"
                  className="text-xs text-[#FAF7F2]/80 hover:text-white transition-colors no-underline uppercase tracking-wider flex items-center gap-1 group"
                >
                  Looking For Requests
                  <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Account & Info */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8B0A2] mb-4">
              Account
            </h4>
            <ul className="space-y-2.5 list-none p-0 m-0">
              <li>
                <Link
                  to="/auth"
                  className="text-xs text-[#FAF7F2]/80 hover:text-white transition-colors no-underline uppercase tracking-wider"
                >
                  Student Sign In
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="text-xs text-[#FAF7F2]/80 hover:text-white transition-colors no-underline uppercase tracking-wider"
                >
                  Seller Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#8A8175] flex items-center gap-1.5">
            Crafted for university campuses worldwide with{' '}
            <Heart size={12} className="text-[#C25741]" fill="currentColor" />
          </p>
          <p className="text-[11px] text-[#8A8175] tracking-wider uppercase">
            © {new Date().getFullYear()} CampusMarket Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
