import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, BookOpen, Users, Calendar, Tag, ShieldCheck, Share2, Sparkles, CheckCircle2 } from 'lucide-react';
import { useApp } from '../lib/store';
import { countWantedMatches } from '../lib/matching';
import ConditionBadge from '../components/ConditionBadge';

const COVER_GRADIENTS: Record<string, { bg: string; accent: string; text: string }> = {
  algorithms: { bg: 'from-[#2F4538] to-[#1E2E25]', accent: '#C8DEC9', text: '#FAF7F2' },
  calculus: { bg: 'from-[#223A4D] to-[#162734]', accent: '#BCD8EB', text: '#FAF7F2' },
  operating: { bg: 'from-[#3B322C] to-[#251F1B]', accent: '#DECDBE', text: '#FAF7F2' },
  chemistry: { bg: 'from-[#8E4433] to-[#5F2C20]', accent: '#F5D3CA', text: '#FAF7F2' },
  algebra: { bg: 'from-[#3A3352] to-[#241F35]', accent: '#D7D1EE', text: '#FAF7F2' },
  psychology: { bg: 'from-[#4D3F33] to-[#312820]', accent: '#EAD7C2', text: '#FAF7F2' },
  database: { bg: 'from-[#2B4741] to-[#1B2F2B]', accent: '#C4E5DF', text: '#FAF7F2' },
  economics: { bg: 'from-[#5C452D] to-[#3B2B1B]', accent: '#ECDABF', text: '#FAF7F2' },
  networking: { bg: 'from-[#25394A] to-[#172531]', accent: '#BEE0FA', text: '#FAF7F2' },
  default: { bg: 'from-[#2B2724] to-[#181615]', accent: '#DFD8CE', text: '#FAF7F2' },
};

function getBookTheme(title: string, tags: string[]) {
  const combined = (title + ' ' + tags.join(' ')).toLowerCase();
  for (const [key, val] of Object.entries(COVER_GRADIENTS)) {
    if (combined.includes(key)) return val;
  }
  return COVER_GRADIENTS.default;
}

export default function ListingDetail() {
  const { id } = useParams<{ id: string }>();
  const { listings, wantedRequests, showToast } = useApp();
  const listing = listings.find((l) => l.id === id);

  if (!listing) {
    return (
      <div className="page-enter min-h-screen pt-32 pb-20 flex items-center justify-center">
        <div className="text-center p-10 rounded-3xl bg-white border border-[#E0D8CC] max-w-md mx-auto space-y-4">
          <h2 className="font-serif text-2xl text-[#1A1817]">Listing Not Found</h2>
          <p className="text-xs text-[#8A8175]">This textbook listing may have already been claimed or removed by the seller.</p>
          <Link to="/browse" className="btn-primary no-underline text-xs uppercase tracking-wider py-2.5 px-6">
            <ArrowLeft size={14} /> Back to Collection
          </Link>
        </div>
      </div>
    );
  }

  const wantedCount = countWantedMatches(listing, wantedRequests);
  const timeAgo = getTimeAgo(listing.created_at);
  const theme = getBookTheme(listing.title, listing.tags);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      showToast('Link copied to clipboard!', 'info');
    }
  };

  return (
    <div className="page-enter min-h-screen pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8A8175] mb-8">
          <Link to="/browse" className="hover:text-[#1A1817] no-underline transition-colors">
            Collection
          </Link>
          <span>/</span>
          <span className="text-[#1A1817] truncate max-w-xs">{listing.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Book Showcase Art Frame */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-10 rounded-3xl bg-[#F6F1E9] border border-[#E0D8CC] flex flex-col items-center justify-center min-h-[420px] relative">
              
              {/* Textured Editorial Book Mockup */}
              <div className={`relative w-48 h-64 rounded-r-lg rounded-l-[3px] bg-gradient-to-br ${theme.bg} shadow-[8px_20px_40px_rgba(0,0,0,0.22)] p-5 flex flex-col justify-between`}>
                {/* Book Spine Overlay */}
                <div className="absolute left-0 top-0 bottom-0 w-3 bg-black/25 border-r border-white/10 rounded-l-[3px]" />
                
                <div className="pl-3">
                  <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-white/70 block">
                    ORIGINAL EDITION
                  </span>
                  <h3 className="font-serif text-lg text-white font-normal leading-snug mt-2">
                    {listing.title}
                  </h3>
                </div>

                <div className="pl-3 border-t border-white/15 pt-3 flex items-center justify-between">
                  <span className="text-[11px] font-sans text-white/90 truncate max-w-[110px]">
                    {listing.author}
                  </span>
                  <BookOpen size={16} className="text-white/70" />
                </div>
              </div>

              {/* Verified Stamp Badge */}
              <div className="absolute top-4 left-4">
                <div className="elevare-stamp bg-white text-[#2F4538] border border-[#D3E2D8] shadow-sm">
                  <ShieldCheck size={12} />
                  <span>CAMPUS VERIFIED</span>
                </div>
              </div>
            </div>

            {/* In-Demand Alert Card */}
            {wantedCount > 0 && (
              <div className="p-4 rounded-2xl bg-[#F8ECE8] border border-[#EED0C8] flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-[#C25741] text-white flex items-center justify-center shrink-0">
                  <Users size={18} />
                </div>
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-[#9C3E29]">
                    High Student Demand
                  </h5>
                  <p className="text-xs text-[#524C44] mt-0.5">
                    {wantedCount} peer student{wantedCount !== 1 ? 's are' : ' is'} actively searching for this title or course tags.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Listing Details & Action */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Title & Author */}
            <div className="space-y-2 border-b border-[#E8E2D8] pb-6">
              <div className="flex items-center gap-3">
                <ConditionBadge condition={listing.condition} size="md" />
                <span className="text-xs text-[#8A8175] flex items-center gap-1 font-medium">
                  <Calendar size={13} /> Listed {timeAgo}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl text-[#1A1817] font-normal leading-tight">
                {listing.title}
              </h1>

              <p className="text-base text-[#524C44] font-medium">
                Authored by <span className="text-[#1A1817] font-semibold">{listing.author}</span>
              </p>

              <div className="pt-2 flex items-baseline gap-3">
                <span className="font-serif text-4xl font-bold text-[#1A1817]">
                  ${listing.price.toFixed(2)}
                </span>
                <span className="text-xs uppercase tracking-wider font-semibold text-[#2F4538] bg-[#EDF3EF] px-2.5 py-1 rounded-full border border-[#D3E2D8]">
                  Zero Fees • Direct Handoff
                </span>
              </div>
            </div>

            {/* AI-Generated / Seller Description */}
            <div className="p-6 rounded-2xl bg-white border border-[#E0D8CC] space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#8A8175] flex items-center gap-1.5">
                  <Sparkles size={13} className="text-[#BD8E36]" />
                  Listing Notes & Condition Report
                </h4>
                <span className="text-[10px] uppercase font-bold text-[#2F4538] bg-[#EDF3EF] px-2 py-0.5 rounded-md">
                  Verified Condition
                </span>
              </div>
              <p className="text-sm text-[#2A2622] leading-relaxed font-normal">
                {listing.description}
              </p>
            </div>

            {/* Course Tags */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-[#8A8175] flex items-center gap-1.5">
                <Tag size={13} />
                Course & Subject Tags
              </h4>
              <div className="flex flex-wrap gap-2">
                {listing.tags.map((tag) => (
                  <Link
                    key={tag}
                    to={`/browse?tag=${tag}`}
                    className="tag-pill py-1 px-3 text-xs no-underline"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>

            {/* Seller Information Card */}
            <div className="p-5 rounded-2xl bg-[#F6F1E9] border border-[#E0D8CC] flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full bg-[#2F4538] text-white flex items-center justify-center font-serif text-base font-bold">
                  {listing.seller_name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1A1817] leading-snug">
                    {listing.seller_name}
                  </p>
                  <p className="text-xs text-[#8A8175] flex items-center gap-1">
                    <CheckCircle2 size={12} className="text-[#2F4538]" />
                    Verified Campus Peer Seller
                  </p>
                </div>
              </div>

              {listing.isbn && (
                <div className="text-right hidden sm:block">
                  <span className="text-[10px] uppercase font-bold text-[#8A8175] block">ISBN Code</span>
                  <span className="text-xs font-mono text-[#1A1817]">{listing.isbn}</span>
                </div>
              )}
            </div>

            {/* Direct Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <a
                href={`mailto:contact@campusmarket.edu?subject=CampusMarket: ${encodeURIComponent(listing.title)}&body=Hi ${encodeURIComponent(listing.seller_name)},%0A%0AI saw your listing on CampusMarket for "${encodeURIComponent(listing.title)}" listed at $${listing.price}. I would love to meet on campus for the handoff.%0A%0AThanks!`}
                className="btn-primary flex-1 w-full py-4 text-xs uppercase tracking-wider no-underline flex items-center justify-center gap-2"
              >
                <Mail size={16} />
                Contact Seller for Campus Handoff
              </a>

              <button
                type="button"
                onClick={handleShare}
                title="Share Listing"
                className="btn-secondary w-full sm:w-auto py-4 px-5 text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <Share2 size={16} />
                Share
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

function getTimeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return `${Math.floor(diffDays / 30)} months ago`;
}
