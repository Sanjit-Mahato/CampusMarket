import { Link } from 'react-router-dom';
import { BookOpen, Users, ArrowUpRight } from 'lucide-react';
import type { Listing } from '../types';
import ConditionBadge from './ConditionBadge';
import { useApp } from '../lib/store';
import { countWantedMatches } from '../lib/matching';

// Elegant palette for mock book covers to give each book an editorial identity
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

export default function ListingCard({ listing }: { listing: Listing }) {
  const { wantedRequests } = useApp();
  const wantedCount = countWantedMatches(listing, wantedRequests);
  const theme = getBookTheme(listing.title, listing.tags);

  return (
    <Link
      to={`/listing/${listing.id}`}
      className="elevare-card group flex flex-col overflow-hidden no-underline text-inherit"
    >
      {/* Editorial Cover Canvas Frame */}
      <div className="relative h-56 bg-[#F6F1E9] p-5 flex items-center justify-center overflow-hidden border-b border-[#E8E2D8]/60 transition-colors group-hover:bg-[#EFEAE0]">
        
        {/* Aesthetic Editorial Book Mockup */}
        <div className={`relative w-28 h-40 rounded-r-md rounded-l-[3px] bg-gradient-to-br ${theme.bg} shadow-[4px_10px_24px_rgba(0,0,0,0.18)] p-3 flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-rotate-1`}>
          {/* Book Spine Emboss */}
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-black/20 border-r border-white/10 rounded-l-[2px]" />
          
          <div className="pl-2 pt-1">
            <span className="text-[7px] uppercase tracking-[0.2em] font-semibold opacity-75 text-white/90 block">
              TEXTBOOK
            </span>
            <p className="font-serif text-[11px] leading-tight font-normal text-white mt-1 line-clamp-2">
              {listing.title}
            </p>
          </div>

          <div className="pl-2 flex items-center justify-between border-t border-white/15 pt-1.5">
            <span className="text-[8px] font-sans text-white/80 truncate max-w-[65px]">
              {listing.author.split(',')[0]}
            </span>
            <BookOpen size={10} className="text-white/60 shrink-0" />
          </div>
        </div>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          {wantedCount > 0 ? (
            <div className="elevare-stamp bg-[#F8ECE8] text-[#C25741] border border-[#EED0C8] shadow-sm">
              <Users size={10} />
              <span>{wantedCount} IN DEMAND</span>
            </div>
          ) : (
            <div />
          )}

          <div className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm border border-[#E8E2D8] flex items-center justify-center text-[#1A1817] opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0 shadow-sm">
            <ArrowUpRight size={14} />
          </div>
        </div>

        {/* Bottom Condition Badge */}
        <div className="absolute bottom-3 left-3">
          <ConditionBadge condition={listing.condition} size="sm" />
        </div>
      </div>

      {/* Card Information */}
      <div className="flex flex-col flex-1 p-5 bg-white">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-serif text-base text-[#1A1817] leading-snug line-clamp-2 group-hover:text-[#C25741] transition-colors">
            {listing.title}
          </h3>
        </div>

        <p className="text-xs text-[#8A8175] mb-4 truncate font-medium">
          {listing.author}
        </p>

        {/* Bottom Details Row */}
        <div className="mt-auto pt-3 border-t border-[#F0EBE1] flex items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {listing.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="tag-pill text-[10px] py-0.5 px-2">
                #{tag}
              </span>
            ))}
            {listing.tags.length > 2 && (
              <span className="text-[10px] text-[#A1988A] font-semibold self-center">
                +{listing.tags.length - 2}
              </span>
            )}
          </div>

          <div className="text-right">
            <span className="font-serif text-lg font-bold text-[#1A1817]">
              ${listing.price.toFixed(0)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
