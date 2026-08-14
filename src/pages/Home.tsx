import { Link } from 'react-router-dom';
import { Sparkles, Search, ArrowRight, ShieldCheck, BookOpen, Layers, ArrowUpRight } from 'lucide-react';
import { useApp } from '../lib/store';
import ListingCard from '../components/ListingCard';

export default function Home() {
  const { listings, wantedRequests } = useApp();

  const availableListings = listings.filter((l) => l.status === 'available');
  const featuredListings = availableListings.slice(0, 4);

  const stats = [
    { label: 'Available Textbooks', value: availableListings.length },
    { label: 'Buyers In Search', value: wantedRequests.length },
    { label: 'Average Savings', value: '60%' },
    { label: 'Campus Commission', value: '0%' },
  ];

  return (
    <div className="page-enter pt-24 sm:pt-28">
      {/* =========================================================================
          1. Hero Section - Elevare Editorial Style
          ========================================================================= */}
      <section className="relative px-4 sm:px-6 lg:px-8 pt-10 pb-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Editorial Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3EDE2] border border-[#E0D8CC] text-[#1A1817]">
              <span className="w-2 h-2 rounded-full bg-[#C25741]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                The Campus Academic Exchange
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-[#1A1817] leading-[1.08] tracking-tight">
              Curated textbooks for the <span className="italic font-normal font-serif text-[#C25741]">ambitious mind.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#524C44] leading-relaxed max-w-xl font-normal">
              CampusMarket connects university peers to exchange required textbooks with AI-generated descriptions and precise course-tag matching. Save money. Help classmates. Zero friction.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <Link to="/browse" className="btn-primary py-3.5 px-8 text-xs tracking-wider uppercase no-underline">
                <Search size={15} />
                Explore Collection
                <ArrowRight size={15} />
              </Link>
              <Link to="/sell" className="btn-secondary py-3.5 px-8 text-xs tracking-wider uppercase no-underline">
                <Sparkles size={15} className="text-[#C25741]" />
                Sell with AI Assistance
              </Link>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-[#E8E2D8]">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-0.5">
                  <p className="font-serif text-2xl sm:text-3xl text-[#1A1817] font-normal leading-none">
                    {stat.value}
                  </p>
                  <p className="text-[10px] uppercase font-bold tracking-wider text-[#8A8175]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Elevare Visual Bento Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative p-6 rounded-3xl bg-[#F6F1E9] border border-[#E0D8CC] shadow-sm space-y-6">
              
              {/* Spotlight Book Card */}
              <div className="p-5 rounded-2xl bg-white border border-[#E0D8CC] shadow-sm flex items-center gap-5">
                <div className="w-20 h-28 rounded-r-md rounded-l-[2px] bg-gradient-to-br from-[#2F4538] to-[#1E2E25] shadow-md p-2 flex flex-col justify-between shrink-0">
                  <div className="border-b border-white/20 pb-1">
                    <span className="text-[6px] uppercase tracking-widest text-white/80 font-bold">COURSE CS201</span>
                    <p className="font-serif text-[9px] text-white leading-tight mt-0.5 font-normal">Intro to Algorithms</p>
                  </div>
                  <BookOpen size={12} className="text-white/60 self-end" />
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="elevare-stamp bg-[#EDF3EF] text-[#2F4538] border border-[#D3E2D8]">
                    VERIFIED LISTING
                  </div>
                  <h4 className="font-serif text-base text-[#1A1817] truncate font-normal">
                    Introduction to Algorithms
                  </h4>
                  <p className="text-xs text-[#8A8175]">Thomas H. Cormen</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-serif text-lg font-bold text-[#1A1817]">$45</span>
                    <span className="text-[10px] uppercase tracking-wider text-[#2F4538] font-bold">
                      Save 65% vs Retail
                    </span>
                  </div>
                </div>
              </div>

              {/* Matching Notification Preview */}
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E0D8CC] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#C25741] text-white flex items-center justify-center text-xs font-bold">
                    🎯
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#1A1817]">
                      Smart Match Active
                    </p>
                    <p className="text-[11px] text-[#8A8175]">
                      3 students are searching for #semester-3 textbooks
                    </p>
                  </div>
                </div>
                <Link to="/wanted" className="text-xs font-bold uppercase tracking-wider text-[#C25741] hover:underline no-underline">
                  View
                </Link>
              </div>

              {/* AI Auto-Description Preview */}
              <div className="p-4 rounded-2xl bg-[#1A1817] text-[#FAF7F2] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#BD8E36] flex items-center gap-1">
                    <Sparkles size={11} /> AI Listing Generator
                  </span>
                  <span className="text-[9px] uppercase tracking-wider text-[#8A8175]">Gemini AI</span>
                </div>
                <p className="text-xs text-[#DFD8CE] italic leading-relaxed font-serif">
                  "CLRS 3rd edition in great condition with intact bindings. Saved my algorithms grade — perfect for CS201 students looking for a reliable copy."
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          2. Category Bar / Department Navigation
          ========================================================================= */}
      <section className="border-y border-[#E8E2D8] bg-[#F6F1E9]/60 py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8A8175] shrink-0">
              Popular Courses:
            </span>
            <div className="flex items-center gap-2">
              {['Computer Science', 'Mathematics', 'Engineering', 'Chemistry & Biology', 'Economics & Business', 'Psychology'].map((dept) => (
                <Link
                  key={dept}
                  to={`/browse?search=${encodeURIComponent(dept)}`}
                  className="tag-pill text-xs py-1.5 px-3.5 bg-white text-[#1A1817] hover:bg-[#1A1817] hover:text-[#FAF7F2] transition-colors no-underline shrink-0"
                >
                  {dept}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. Featured Curated Collection
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-4 border-b border-[#E8E2D8]">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C25741] block mb-1">
              Curated Selection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1817] font-normal">
              Latest Campus Listings
            </h2>
          </div>
          <Link
            to="/browse"
            className="text-xs font-bold uppercase tracking-wider text-[#1A1817] hover:text-[#C25741] flex items-center gap-1.5 no-underline group"
          >
            View All {availableListings.length} Books
            <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredListings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      {/* =========================================================================
          4. How It Works - The Elevare Way
          ========================================================================= */}
      <section className="py-20 bg-[#F6F1E9] border-y border-[#E8E2D8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C25741]">
              The Process
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1A1817] font-normal">
              How CampusMarket Operates
            </h2>
            <p className="text-sm text-[#524C44] pt-2">
              Designed from the ground up to eliminate bookstore markups and streamline textbook discovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'List in 60 Seconds with AI',
                description: 'Enter your book title and condition. Our integrated AI model writes an honest, student-friendly description automatically.',
                icon: <Sparkles size={20} className="text-[#C25741]" />,
              },
              {
                step: '02',
                title: 'Smart Course Matching',
                description: 'Tag your book with course codes (e.g. CS201, MATH101). When buyers search for those subjects, your book ranks at the top.',
                icon: <Layers size={20} className="text-[#2F4538]" />,
              },
              {
                step: '03',
                title: 'Campus-Direct Exchange',
                description: 'Connect directly with peer students for on-campus handoff. Zero packaging, zero delivery wait times, zero hidden platform cuts.',
                icon: <ShieldCheck size={20} className="text-[#BD8E36]" />,
              },
            ].map((card) => (
              <div
                key={card.step}
                className="p-8 rounded-2xl bg-white border border-[#E0D8CC] space-y-4 hover:border-[#1A1817] transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl font-normal text-[#B8B0A2]">
                    {card.step}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#E8E2D8] flex items-center justify-center">
                    {card.icon}
                  </div>
                </div>
                <h3 className="font-serif text-xl text-[#1A1817] font-normal">
                  {card.title}
                </h3>
                <p className="text-xs text-[#524C44] leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. Call to Action Banner
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="p-10 sm:p-16 rounded-3xl bg-[#1A1817] text-[#FAF7F2] text-center relative overflow-hidden space-y-6">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#BD8E36]">
            Start Exchanging Today
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-normal max-w-2xl mx-auto leading-tight">
            Have old textbooks on your shelf? <span className="italic text-[#C25741]">Pass them forward.</span>
          </h2>
          <p className="text-sm text-[#B8B0A2] max-w-lg mx-auto leading-relaxed">
            Turn last semester's materials into cash while helping the next class of students save up to 70% on their courses.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/sell" className="btn-terracotta py-3.5 px-8 text-xs tracking-wider uppercase no-underline">
              <Sparkles size={14} />
              List a Book Now
            </Link>
            <Link to="/browse" className="btn-secondary py-3.5 px-8 text-xs tracking-wider uppercase no-underline bg-white/10 text-white border-white/20 hover:bg-white/20">
              Browse All Books
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
