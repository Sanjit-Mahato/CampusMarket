import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PackageOpen, Sparkles, Loader2, BookOpen, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../lib/store';
import { filterListings } from '../lib/matching';
import { matchSyllabusOrQuery } from '../lib/ai';
import ListingCard from '../components/ListingCard';
import SearchBar from '../components/SearchBar';
import { CardSkeleton } from '../components/Skeleton';
import type { SyllabusMatchResult } from '../types';

export default function Browse() {
  const { listings } = useApp();
  const [searchParams] = useSearchParams();
  const [searchText, setSearchText] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isLoading] = useState(false);

  // AI Syllabus Matcher State
  const [showSyllabusMatcher, setShowSyllabusMatcher] = useState(false);
  const [syllabusInput, setSyllabusInput] = useState('');
  const [isMatchingSyllabus, setIsMatchingSyllabus] = useState(false);
  const [aiMatchResult, setAiMatchResult] = useState<SyllabusMatchResult | null>(null);

  // Sync search / tag params if arriving via URL
  useEffect(() => {
    const tag = searchParams.get('tag');
    const query = searchParams.get('search');
    if (tag && !selectedTags.includes(tag)) {
      setSelectedTags([tag]);
    }
    if (query) {
      setSearchText(query);
    }
  }, [searchParams]);

  const handleSyllabusMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!syllabusInput.trim()) return;

    setIsMatchingSyllabus(true);
    try {
      const result = await matchSyllabusOrQuery(syllabusInput.trim(), listings);
      setAiMatchResult(result);
    } finally {
      setIsMatchingSyllabus(false);
    }
  };

  const clearAiMatch = () => {
    setAiMatchResult(null);
    setSyllabusInput('');
  };

  const filteredListings = useMemo(() => {
    let base = filterListings(listings, selectedTags, searchText);
    if (aiMatchResult && aiMatchResult.matchedListingIds.length > 0) {
      base = base.filter((l) => aiMatchResult.matchedListingIds.includes(l.id));
    }
    return base;
  }, [listings, selectedTags, searchText, aiMatchResult]);

  const hasFilters = searchText.trim().length > 0 || selectedTags.length > 0 || !!aiMatchResult;
  const availableCount = listings.filter((l) => l.status === 'available').length;

  return (
    <div className="page-enter min-h-screen pt-28 sm:pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Collection Header */}
        <div className="mb-10 pb-6 border-b border-[#E8E2D8] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#C25741]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C25741]" />
              The Marketplace Collection
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl text-[#1A1817] font-normal tracking-tight">
              All Available Textbooks
            </h1>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2">
            <button
              type="button"
              onClick={() => setShowSyllabusMatcher(!showSyllabusMatcher)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1A1817] hover:bg-[#C25741] text-[#FAF7F2] transition-all cursor-pointer border-none shadow-sm"
            >
              <Sparkles size={14} className="text-[#BD8E36]" />
              <span>AI Syllabus Matcher</span>
              {showSyllabusMatcher ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#8A8175]">
              {hasFilters
                ? `Showing ${filteredListings.length} of ${availableCount} textbooks`
                : `${availableCount} verified textbooks on campus`}
            </span>
          </div>
        </div>

        {/* AI Syllabus & Course Matcher Panel */}
        {showSyllabusMatcher && (
          <div className="mb-10 p-6 sm:p-8 rounded-3xl bg-[#F6F1E9] border border-[#E0D8CC] shadow-sm space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#1A1817] text-[#FAF7F2] flex items-center justify-center">
                  <Sparkles size={15} className="text-[#BD8E36]" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-[#1A1817] font-normal leading-tight">
                    Smart Syllabus & Requirement Matcher
                  </h3>
                  <p className="text-xs text-[#524C44]">
                    Paste your syllabus excerpt, course reading list, or topic queries. Gemini 3.7 AI will match the best textbooks on campus.
                  </p>
                </div>
              </div>

              {aiMatchResult && (
                <button
                  type="button"
                  onClick={clearAiMatch}
                  className="text-xs font-bold uppercase tracking-wider text-[#C25741] hover:underline bg-transparent border-none cursor-pointer"
                >
                  Clear AI Filter
                </button>
              )}
            </div>

            <form onSubmit={handleSyllabusMatch} className="space-y-3 pt-2">
              <textarea
                value={syllabusInput}
                onChange={(e) => setSyllabusInput(e.target.value)}
                placeholder="e.g. CS201: Data Structures and Algorithms, asymptotic analysis, dynamic programming, graph algorithms, B-trees..."
                rows={3}
                className="input-field bg-white"
              />

              <button
                type="submit"
                disabled={isMatchingSyllabus || !syllabusInput.trim()}
                className="btn-primary py-2.5 px-6 text-xs uppercase tracking-wider flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {isMatchingSyllabus ? (
                  <>
                    <Loader2 size={14} className="animate-spin" />
                    Analyzing with Gemini AI...
                  </>
                ) : (
                  <>
                    <Sparkles size={14} className="text-[#BD8E36]" />
                    Match Available Books
                  </>
                )}
              </button>
            </form>

            {/* AI Match Analysis Result */}
            {aiMatchResult && (
              <div className="p-4 rounded-2xl bg-white border border-[#E0D8CC] space-y-3 pt-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2F4538]">
                  <CheckCircle2 size={14} />
                  <span>AI Syllabus Assessment</span>
                </div>
                <p className="text-xs text-[#1A1817] leading-relaxed">
                  {aiMatchResult.courseSummary}
                </p>

                {aiMatchResult.recommendations.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-[#F0EBE1]">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#8A8175] block">
                      Recommended Reading Alignment:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {aiMatchResult.recommendations.map((rec, i) => (
                        <div key={i} className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E0D8CC] text-xs space-y-1">
                          <p className="font-bold text-[#1A1817] flex items-center gap-1.5">
                            <BookOpen size={13} className="text-[#C25741]" />
                            {rec.bookTitle}
                          </p>
                          <p className="text-[#524C44] text-[11px] leading-snug">
                            {rec.whyNeeded}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Search & Filter Toolbar */}
        <div className="mb-10">
          <SearchBar
            searchText={searchText}
            onSearchChange={setSearchText}
            selectedTags={selectedTags}
            onTagsChange={setSelectedTags}
          />
        </div>

        {/* Grid Results */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : filteredListings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          /* Elevare Empty State */
          <div className="py-20 px-6 text-center max-w-lg mx-auto rounded-3xl bg-[#F6F1E9] border border-[#E0D8CC] space-y-4 my-8">
            <div className="w-14 h-14 rounded-full bg-white border border-[#E0D8CC] flex items-center justify-center mx-auto text-[#8A8175]">
              <PackageOpen size={24} />
            </div>
            <h3 className="font-serif text-2xl text-[#1A1817] font-normal">
              No matching textbooks found
            </h3>
            <p className="text-xs text-[#524C44] leading-relaxed">
              We couldn't find any listings matching your active filters. Try refining your keywords or clearing selected tags.
            </p>
            {hasFilters && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSearchText('');
                    setSelectedTags([]);
                    setAiMatchResult(null);
                  }}
                  className="btn-primary text-xs uppercase tracking-wider py-2.5 px-6"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

