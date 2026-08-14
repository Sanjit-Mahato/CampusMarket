import { useState, useRef, type KeyboardEvent } from 'react';
import { X, Tag as TagIcon } from 'lucide-react';
import { POPULAR_TAGS } from '../lib/mockData';

interface TagInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  maxTags?: number;
}

export default function TagInput({
  tags,
  onChange,
  placeholder = 'Add course tags (e.g. CS201, calculus)...',
  maxTags = 10,
}: TagInputProps) {
  const [input, setInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestions =
    input.length > 0
      ? POPULAR_TAGS.filter(
          (t) =>
            t.toLowerCase().includes(input.toLowerCase()) && !tags.includes(t)
        ).slice(0, 8)
      : [];

  const addTag = (tag: string) => {
    const trimmed = tag.trim().toLowerCase();
    if (trimmed && !tags.includes(trimmed) && tags.length < maxTags) {
      onChange([...tags, trimmed]);
    }
    setInput('');
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const removeTag = (tag: string) => {
    onChange(tags.filter((t) => t !== tag));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === 'Enter' || e.key === ',') && input.trim()) {
      e.preventDefault();
      addTag(input);
    } else if (e.key === 'Backspace' && !input && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  return (
    <div className="relative">
      <div
        className="input-field flex flex-wrap items-center gap-2 min-h-[48px] bg-white border-[#E0D8CC] p-2.5 rounded-xl cursor-text focus-within:border-[#1A1817] focus-within:ring-2 focus-within:ring-[#1A1817]/10"
        onClick={() => inputRef.current?.focus()}
      >
        <TagIcon size={16} className="text-[#8A8175] ml-1 shrink-0" />
        
        {tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F3EDE2] text-[#1A1817] border border-[#E0D8CC]"
          >
            #{tag}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                removeTag(tag);
              }}
              className="p-0 bg-transparent border-none cursor-pointer text-[#8A8175] hover:text-[#C25741] transition-colors flex items-center"
            >
              <X size={12} />
            </button>
          </span>
        ))}

        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setShowSuggestions(true);
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          placeholder={tags.length === 0 ? placeholder : ''}
          className="flex-1 min-w-[120px] bg-transparent border-none outline-none text-sm text-[#1A1817] placeholder:text-[#9E9588]"
          disabled={tags.length >= maxTags}
        />
      </div>

      {/* Autocomplete Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute z-50 top-full left-0 right-0 mt-2 p-2 bg-white rounded-xl border border-[#E0D8CC] shadow-lg max-h-48 overflow-y-auto">
          <p className="text-[10px] uppercase font-bold tracking-wider text-[#8A8175] px-3 py-1">
            Suggested Tags
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1">
            {suggestions.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => addTag(tag)}
                className="text-left px-3 py-2 text-xs font-medium text-[#1A1817] hover:bg-[#F6F1E9] rounded-lg transition-colors cursor-pointer bg-transparent border-none"
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      )}

      {tags.length >= maxTags && (
        <p className="text-xs text-[#8A8175] mt-1.5 font-medium">
          Maximum of {maxTags} tags reached
        </p>
      )}
    </div>
  );
}
