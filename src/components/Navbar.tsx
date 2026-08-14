import { Link, useLocation } from 'react-router-dom';
import { Menu, X, LogIn, LogOut, LayoutDashboard, Sparkles, BookOpen, Bot } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../lib/store';
import AICopilotModal from './AICopilotModal';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copilotOpen, setCopilotOpen] = useState(false);
  const { isAuthenticated, user, logout } = useApp();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { to: '/browse', label: 'Browse Collection' },
    { to: '/sell', label: 'Sell a Textbook' },
    { to: '/wanted', label: 'Looking For' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        {/* Elevare Continuous Marquee Announcement Bar */}
        <div className="bg-[#1A1817] text-[#FAF7F2] py-2 overflow-hidden border-b border-white/10 select-none">
          <div className="animate-marquee whitespace-nowrap text-[11px] font-medium tracking-[0.18em] uppercase flex items-center">
            <span className="mx-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C25741]"></span>
              AUTHENTICATED CAMPUS EXCHANGE
            </span>
            <span className="mx-6">•</span>
            <span className="mx-6 flex items-center gap-2">
              <Sparkles size={11} className="text-[#BD8E36]" />
              GOOGLE GEMINI 3.7 AI POWERED
            </span>
            <span className="mx-6">•</span>
            <span className="mx-6">ZERO PLATFORM FEES FOR STUDENTS</span>
            <span className="mx-6">•</span>
            <span className="mx-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2F4538]"></span>
              PEER-TO-PEER DIRECT HANDOFF
            </span>
            <span className="mx-6">•</span>
            <span className="mx-6">SAVE UP TO 70% ON SEMESTER TEXTBOOKS</span>
            <span className="mx-6">•</span>
            {/* Repeated for continuous loop */}
            <span className="mx-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C25741]"></span>
              AUTHENTICATED CAMPUS EXCHANGE
            </span>
            <span className="mx-6">•</span>
            <span className="mx-6 flex items-center gap-2">
              <Sparkles size={11} className="text-[#BD8E36]" />
              GOOGLE GEMINI 3.7 AI POWERED
            </span>
            <span className="mx-6">•</span>
            <span className="mx-6">ZERO PLATFORM FEES FOR STUDENTS</span>
            <span className="mx-6">•</span>
            <span className="mx-6 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2F4538]"></span>
              PEER-TO-PEER DIRECT HANDOFF
            </span>
            <span className="mx-6">•</span>
            <span className="mx-6">SAVE UP TO 70% ON SEMESTER TEXTBOOKS</span>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <nav className="bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E8E2D8] transition-all">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-20 items-center justify-between">
              {/* Brand Logo - Elevare Style Serif */}
              <Link to="/" className="flex items-center gap-3 no-underline group">
                <div className="w-10 h-10 rounded-full bg-[#1A1817] text-[#FAF7F2] flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shadow-sm">
                  <BookOpen size={18} strokeWidth={1.75} />
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-2xl font-normal tracking-tight text-[#1A1817] leading-none">
                    CampusMarket
                  </span>
                  <span className="text-[9px] uppercase tracking-[0.25em] font-semibold text-[#8A8175] mt-1">
                    The Academic Exchange
                  </span>
                </div>
              </Link>

              {/* Desktop Navigation Links */}
              <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`text-[13px] font-medium tracking-[0.04em] uppercase transition-all duration-200 no-underline relative py-1 ${
                      isActive(link.to)
                        ? 'text-[#1A1817] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#1A1817]'
                        : 'text-[#6E665A] hover:text-[#1A1817]'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* User Auth Section + AI Assistant Trigger */}
              <div className="hidden md:flex items-center gap-4">
                {/* AI Copilot Button */}
                <button
                  type="button"
                  onClick={() => setCopilotOpen(true)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#EDF3EF] hover:bg-[#DCECE0] text-[#2F4538] border border-[#D3E2D8] transition-all cursor-pointer shadow-sm"
                >
                  <Bot size={14} className="text-[#2F4538]" />
                  <span>AI Copilot</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C25741] animate-ping" />
                </button>

                {isAuthenticated ? (
                  <>
                    <Link
                      to="/dashboard"
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase no-underline transition-all ${
                        isActive('/dashboard')
                          ? 'bg-[#1A1817] text-[#FAF7F2]'
                          : 'bg-[#F3EDE2] text-[#1A1817] hover:bg-[#EAE3D6] border border-[#E8E2D8]'
                      }`}
                    >
                      <LayoutDashboard size={14} />
                      Dashboard
                    </Link>

                    <div className="flex items-center gap-2.5 pl-2 border-l border-[#E8E2D8]">
                      <div className="w-8 h-8 rounded-full bg-[#2F4538] text-white flex items-center justify-center text-xs font-serif font-bold">
                        {user?.name?.charAt(0) || 'U'}
                      </div>
                      <span className="text-xs font-semibold text-[#1A1817] max-w-[110px] truncate">
                        {user?.name}
                      </span>
                    </div>

                    <button
                      onClick={logout}
                      title="Sign Out"
                      className="p-2 text-[#8A8175] hover:text-[#C25741] transition-colors bg-transparent border-none cursor-pointer"
                    >
                      <LogOut size={16} />
                    </button>
                  </>
                ) : (
                  <Link to="/auth" className="btn-primary no-underline text-xs tracking-wider uppercase py-2.5 px-5">
                    <LogIn size={14} />
                    Sign In
                  </Link>
                )}
              </div>

              {/* Mobile Menu Trigger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
                className="md:hidden p-2 text-[#1A1817] hover:text-[#C25741] transition-colors bg-transparent border-none cursor-pointer"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation Drawer */}
          {mobileOpen && (
            <div className="md:hidden border-t border-[#E8E2D8] bg-[#FAF7F2] px-6 py-6 space-y-4">
              <div className="flex flex-col space-y-3">
                <button
                  type="button"
                  onClick={() => { setCopilotOpen(true); setMobileOpen(false); }}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#EDF3EF] text-[#2F4538] border border-[#D3E2D8]"
                >
                  <Bot size={15} /> Ask Campus AI Copilot
                </button>

                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`text-sm font-medium tracking-wider uppercase no-underline py-2 ${
                      isActive(link.to) ? 'text-[#C25741] font-bold' : 'text-[#1A1817]'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                {isAuthenticated && (
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="text-sm font-medium tracking-wider uppercase no-underline text-[#1A1817] py-2"
                  >
                    Dashboard
                  </Link>
                )}
              </div>

              <div className="hairline-divider my-2" />

              {isAuthenticated ? (
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#2F4538] text-white flex items-center justify-center text-xs font-serif font-bold">
                      {user?.name?.charAt(0) || 'U'}
                    </div>
                    <span className="text-xs font-semibold text-[#1A1817]">{user?.name}</span>
                  </div>
                  <button
                    onClick={() => { logout(); setMobileOpen(false); }}
                    className="text-xs font-semibold uppercase tracking-wider text-[#C25741] bg-transparent border-none cursor-pointer flex items-center gap-1.5"
                  >
                    <LogOut size={14} /> Sign Out
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full text-center no-underline text-xs tracking-wider uppercase py-3"
                >
                  Sign In / Join
                </Link>
              )}
            </div>
          )}
        </nav>
      </header>

      {/* Interactive AI Copilot Modal */}
      <AICopilotModal isOpen={copilotOpen} onClose={() => setCopilotOpen(false)} />
    </>
  );
}

