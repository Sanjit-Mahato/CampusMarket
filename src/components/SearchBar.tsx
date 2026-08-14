import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { POPULAR_TAGS } from '../lib/mockData';

interface SearchBarProps {
  searchText: string;
  onSearchChange: (text: string) => void;
  selectedTags: string[];
  onTagsChange: (tags: string[]) => void;
}

const QUICK_TAGS = [
  'CS101', 'CS201', 'CS301', 'engineering', 'math', 'calculus', 'algorithms',
  'semester-1', 'semester-2', 'semester-3', 'semester-4'
];

export default function SearchBar({
  searchText,
  onSearchChange,
  selectedTags,
  onTagsChange,
}: SearchBarProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      onTagsChange(selectedTags.filter((t) => t !== tag));
    } else {
      onTagsChange([...selectedTags, tag]);
    }
  };

  const clearAll = () => {
    onSearchChange('');
    onTagsChange([]);
  };

  const hasFilters = searchText.trim().length > 0 || selectedTags.length > 0;

  return (
    <div className="w-full">
      {/* Search Input and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A8175] pointer-events-none"
          />
          <input
            type="text"
            value={searchText}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title, author, course code (e.g. CS201), or topic..."
            className="input-field pl-12 pr-10 py-3.5 bg-white border-[#E0D8CC] shadow-sm rounded-full text-[#1A1817] placeholder:text-[#9E9588] focus:border-[#1A1817]"
          />
          {searchText && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8A8175] hover:text-[#1A1817] bg-transparent border-none cursor-pointer"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFiltersOpen(!filtersOpen)}
            className={`flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer border ${
              filtersOpen || selectedTags.length > 0
                ? 'bg-[#1A1817] text-[#FAF7F2] border-[#1A1817]'
                : 'bg-white text-[#524C44] border-[#E0D8CC] hover:bg-[#F6F1E9]'
            }`}
          >
            <SlidersHorizontal size={14} />
            <span>Course & Subject Filters</span>
            {selectedTags.length > 0 && (
              <span className="w-5 h-5 rounded-full text-[10px] font-bold bg-[#C25741] text-white flex items-center justify-center">
                {selectedTags.length}
              </span>
            )}
          </button>

          {hasFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="px-4 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#8A8175] hover:text-[#C25741] bg-white border border-[#E0D8CC] hover:border-[#C25741]/40 transition-all cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Expandable Filter Drawer Panel */}
      {filtersOpen && (
        <div className="mt-4 p-6 rounded-2xl bg-white border border-[#E0D8CC] shadow-sm animate-fadeIn">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#F0EBE1]">
            <div>
              <h4 className="font-serif text-base text-[#1A1817]">Filter by Department & Semester</h4>
              <p className="text-xs text-[#8A8175] mt-0.5">Select tags to narrow down textbooks by course requirement</p>
            </div>
            {selectedTags.length > 0 && (
              <button
                type="button"
                onClick={() => onTagsChange([])}
                className="text-xs font-semibold uppercase tracking-wider text-[#C25741] hover:underline bg-transparent border-none cursor-pointer"
              >
                Clear all tags
              </button>
            )}
          </div>

          {/* Quick Curated Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {QUICK_TAGS.map((tag) => {
              const active = selectedTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`tag-pill py-1.5 px-3.5 text-xs transition-all ${
                    active ? 'active' : ''
                  }`}
                >
                  #{tag}
                </button>
              );
            })}
          </div>

          {/* All Tags Collapsible Section */}
          <details className="mt-2 group">
            <summary className="text-xs font-semibold uppercase tracking-wider text-[#8A8175] hover:text-[#1A1817] cursor-pointer transition-colors py-1 flex items-center gap-1.5">
              <span>View All Subject Tags ({POPULAR_TAGS.length})</span>
            </summary>
            <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-[#F0EBE1]">
              {POPULAR_TAGS.filter((t) => !QUICK_TAGS.includes(t)).map((tag) => {
                const active = selectedTags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleTag(tag)}
                    className={`tag-pill text-[11px] py-1 px-2.5 ${active ? 'active' : ''}`}
                  >
                    #{tag}
                  </button>
                );
              })}
            </div>
          </details>
        </div>
      )}

      {/* Active Filter Chips Summary */}
      {selectedTags.length > 0 && !filtersOpen && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#8A8175] mr-1">
            Active Filters:
          </span>
          {selectedTags.map((tag) => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className="tag-pill active text-xs py-1 px-3 flex items-center gap-1.5"
            >
              #{tag}
              <X size={12} className="opacity-80 hover:opacity-100" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
