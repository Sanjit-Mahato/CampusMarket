import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Loader2,
  BookPlus,
  AlertCircle,
  Eye,
  CheckCircle2,
  BookOpen,
  DollarSign,
  TrendingDown,
  Wand2,
} from 'lucide-react';
import { useApp } from '../lib/store';
import { generateDescription, suggestCourseTags, estimateFairPrice } from '../lib/ai';
import { getMatchingWantedRequests } from '../lib/matching';
import TagInput from '../components/TagInput';
import ConditionBadge from '../components/ConditionBadge';
import type { BookCondition, DescriptionTone, Listing, PriceEstimateResult } from '../types';

export default function Sell() {
  const navigate = useNavigate();
  const { addListing, user, isAuthenticated, wantedRequests, showToast } = useApp();

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [isbn, setIsbn] = useState('');
  const [condition, setCondition] = useState<BookCondition>('good');
  const [price, setPrice] = useState('');
  const [tags, setTags] = useState<string[]>(['CS201', 'semester-3']);
  const [tone, setTone] = useState<DescriptionTone>('friendly');
  const [extraNotes, setExtraNotes] = useState('');
  const [description, setDescription] = useState('');

  const [isGenerating, setIsGenerating] = useState(false);
  const [isSuggestingTags, setIsSuggestingTags] = useState(false);
  const [isEstimatingPrice, setIsEstimatingPrice] = useState(false);
  const [priceEstimate, setPriceEstimate] = useState<PriceEstimateResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Live match checking
  const matchingWanted =
    title.trim() || tags.length > 0
      ? getMatchingWantedRequests(tags, title, wantedRequests)
      : [];

  const handleGenerate = async () => {
    if (!title.trim() || !author.trim()) {
      showToast('Please enter both the Book Title and Author first.', 'error');
      return;
    }

    setIsGenerating(true);
    try {
      const desc = await generateDescription({
        title: title.trim(),
        author: author.trim(),
        condition,
        tags,
        tone,
        extraNotes: extraNotes.trim(),
      });
      setDescription(desc);
      showToast('✨ AI Description generated successfully!', 'success');
    } catch {
      showToast('Error generating AI description. Using fallback.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSuggestTags = async () => {
    if (!title.trim() && !author.trim()) {
      showToast('Please enter title or author to suggest tags.', 'error');
      return;
    }

    setIsSuggestingTags(true);
    try {
      const suggested = await suggestCourseTags(title.trim(), author.trim());
      if (suggested.length > 0) {
        const merged = [...new Set([...tags, ...suggested])];
        setTags(merged);
        showToast(`✨ Added ${suggested.length} course tags via Gemini AI!`, 'success');
      }
    } finally {
      setIsSuggestingTags(false);
    }
  };

  const handleEstimatePrice = async () => {
    if (!title.trim() || !author.trim()) {
      showToast('Please enter title and author to evaluate price.', 'error');
      return;
    }

    setIsEstimatingPrice(true);
    try {
      const result = await estimateFairPrice(
        title.trim(),
        author.trim(),
        condition,
        price ? parseFloat(price) : undefined
      );
      setPriceEstimate(result);
      if (!price) {
        setPrice(String(result.recommendedPrice));
      }
      showToast(`🎯 Fair campus resale estimated at $${result.recommendedPrice}`, 'success');
    } finally {
      setIsEstimatingPrice(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !author.trim() || !price || !description.trim()) {
      showToast('Please complete all required fields.', 'error');
      return;
    }

    if (!isAuthenticated) {
      showToast('Please sign in to publish your listing.', 'error');
      navigate('/auth');
      return;
    }

    setIsSubmitting(true);

    const listing: Listing = {
      id: crypto.randomUUID(),
      title: title.trim(),
      author: author.trim(),
      isbn: isbn.trim() || undefined,
      condition,
      price: parseFloat(price),
      tags,
      description: description.trim(),
      seller_id: user!.id,
      seller_name: user!.name,
      created_at: new Date().toISOString(),
      status: 'available',
    };

    try {
      await addListing(listing);
      navigate('/dashboard');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-enter min-h-screen pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Studio Form Header */}
        <div className="mb-10 pb-6 border-b border-[#E8E2D8]">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C25741] block mb-1">
            Studio Listing
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#1A1817] font-normal tracking-tight">
            List a Textbook on Campus
          </h1>
          <p className="text-sm text-[#524C44] mt-2">
            Powered by Google Gemini 3.7 AI — generate student-to-student descriptions, tag courses, and price fairly.
          </p>
        </div>

        {/* Live Matching Demand Alert */}
        {matchingWanted.length > 0 && (
          <div className="p-4 rounded-2xl bg-[#F8ECE8] border border-[#EED0C8] mb-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#C25741] text-white flex items-center justify-center font-bold text-sm shrink-0">
                🎯
              </div>
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#9C3E29]">
                  Instant Match: {matchingWanted.length} Peer Buyer{matchingWanted.length !== 1 ? 's' : ''} in Search!
                </h5>
                <p className="text-xs text-[#524C44] mt-0.5">
                  {matchingWanted.map((w) => w.user_name).join(', ')} posted wanted requests with matching tags.
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Main Form Column */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-white border border-[#E0D8CC] space-y-6 shadow-sm">
              
              {/* Title Input */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817] mb-2">
                  Book Title <span className="text-[#C25741]">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Introduction to Algorithms (4th Edition)"
                  className="input-field"
                  required
                />
              </div>

              {/* Author & ISBN Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817] mb-2">
                    Author(s) <span className="text-[#C25741]">*</span>
                  </label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Thomas H. Cormen"
                    className="input-field"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817] mb-2">
                    ISBN <span className="text-[#8A8175] font-normal">(optional)</span>
                  </label>
                  <input
                    type="text"
                    value={isbn}
                    onChange={(e) => setIsbn(e.target.value)}
                    placeholder="e.g. 978-0262033848"
                    className="input-field"
                  />
                </div>
              </div>

              {/* Condition & Price Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817] mb-2">
                    Book Condition <span className="text-[#C25741]">*</span>
                  </label>
                  <select
                    value={condition}
                    onChange={(e) => setCondition(e.target.value as BookCondition)}
                    className="input-field appearance-none cursor-pointer bg-white"
                  >
                    <option value="new">Brand New (Unopened)</option>
                    <option value="like-new">Like New (Clean pages)</option>
                    <option value="good">Good (Minor highlights)</option>
                    <option value="fair">Fair (Usable with wear)</option>
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817]">
                      Price ($ USD) <span className="text-[#C25741]">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={handleEstimatePrice}
                      disabled={isEstimatingPrice || !title.trim()}
                      className="text-[11px] font-bold text-[#2F4538] hover:text-[#1A1817] flex items-center gap-1 bg-transparent border-none cursor-pointer p-0 disabled:opacity-40"
                    >
                      {isEstimatingPrice ? (
                        <Loader2 size={12} className="animate-spin" />
                      ) : (
                        <Sparkles size={12} className="text-[#BD8E36]" />
                      )}
                      <span>AI Price Valuation</span>
                    </button>
                  </div>
                  <input
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="45.00"
                    min="0"
                    step="0.01"
                    className="input-field"
                    required
                  />
                </div>
              </div>

              {/* Price Estimate Card (if requested) */}
              {priceEstimate && (
                <div className="p-4 rounded-2xl bg-[#EDF3EF] border border-[#D3E2D8] space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2F4538] flex items-center gap-1.5">
                      <DollarSign size={14} /> Recommended Price: ${priceEstimate.recommendedPrice}
                    </span>
                    <span className="text-xs font-bold text-[#2F4538] bg-white px-2 py-0.5 rounded-md border border-[#D3E2D8] flex items-center gap-1">
                      <TrendingDown size={12} /> {priceEstimate.savingsPercentage}% Student Savings
                    </span>
                  </div>
                  <p className="text-xs text-[#524C44] leading-relaxed">
                    {priceEstimate.reasoning} Range: ${priceEstimate.minPrice} – ${priceEstimate.maxPrice} (MSRP: ${priceEstimate.estimatedRetail}).
                  </p>
                </div>
              )}

              {/* Tags Multi-Input with AI Suggester */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817]">
                    Course & Semester Tags
                  </label>
                  <button
                    type="button"
                    onClick={handleSuggestTags}
                    disabled={isSuggestingTags || (!title.trim() && !author.trim())}
                    className="text-[11px] font-bold text-[#C25741] hover:text-[#9C3E29] flex items-center gap-1 bg-transparent border-none cursor-pointer p-0 disabled:opacity-40"
                  >
                    {isSuggestingTags ? (
                      <Loader2 size={12} className="animate-spin" />
                    ) : (
                      <Wand2 size={12} />
                    )}
                    <span>Suggest Tags with AI</span>
                  </button>
                </div>
                <TagInput
                  tags={tags}
                  onChange={setTags}
                  placeholder="Type course codes like CS201, calculus..."
                />
              </div>

              {/* AI Tone Selector */}
              <div className="space-y-2 pt-2 border-t border-[#F0EBE1]">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817]">
                  AI Description Voice / Tone
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { key: 'friendly', label: 'Peer Friendly' },
                    { key: 'academic', label: 'Academic & Clean' },
                    { key: 'concise', label: 'Concise & Short' },
                    { key: 'exam', label: 'Exam / Prep Focus' },
                  ].map((t) => (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => setTone(t.key as DescriptionTone)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold tracking-wider uppercase border transition-all cursor-pointer ${
                        tone === t.key
                          ? 'bg-[#1A1817] text-[#FAF7F2] border-[#1A1817]'
                          : 'bg-[#FAF7F2] text-[#6E665A] border-[#E0D8CC] hover:border-[#1A1817]'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Extra Notes for AI */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817] mb-1.5">
                  Extra Details for AI <span className="text-[#8A8175] font-normal">(optional highlights/notes)</span>
                </label>
                <input
                  type="text"
                  value={extraNotes}
                  onChange={(e) => setExtraNotes(e.target.value)}
                  placeholder="e.g. Includes unmarked problem set solutions; saved my grade in Prof. Smith's class"
                  className="input-field"
                />
              </div>

              {/* AI Description Generator */}
              <div className="space-y-2">
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817]">
                    Marketplace Description <span className="text-[#C25741]">*</span>
                  </label>
                  
                  <button
                    type="button"
                    onClick={handleGenerate}
                    disabled={isGenerating || !title.trim() || !author.trim()}
                    className="btn-terracotta text-xs py-2 px-4 flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 size={13} className="animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles size={13} />
                        Generate with AI
                      </>
                    )}
                  </button>
                </div>

                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your book's condition, any notes/highlights, and semester relevance..."
                  rows={4}
                  className="input-field resize-y min-h-[110px]"
                  required
                />
                <p className="text-[11px] text-[#8A8175] flex items-center gap-1">
                  <AlertCircle size={12} />
                  AI drafts can be customized freely before publishing.
                </p>
              </div>

              {/* Submit Action */}
              <button
                type="submit"
                disabled={isSubmitting || !title.trim() || !author.trim() || !price || !description.trim()}
                className="btn-primary w-full py-4 text-xs uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Publishing to Campus Collection...
                  </>
                ) : (
                  <>
                    <BookPlus size={16} />
                    Publish Listing
                  </>
                )}
              </button>

              {!isAuthenticated && (
                <p className="text-center text-xs text-[#8A8175]">
                  Please{' '}
                  <a href="/auth" className="text-[#C25741] font-bold hover:underline">
                    sign in
                  </a>{' '}
                  to publish your listing.
                </p>
              )}
            </form>
          </div>

          {/* Right Column: Live Interactive Card Preview */}
          <div className="lg:col-span-5 sticky top-32 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8A8175]">
              <Eye size={14} />
              <span>Live Marketplace Preview</span>
            </div>

            <div className="elevare-card p-0 overflow-hidden bg-white shadow-md">
              {/* Preview Image Frame */}
              <div className="h-52 bg-[#F6F1E9] p-4 flex items-center justify-center relative border-b border-[#E8E2D8]">
                <div className="w-24 h-36 rounded-r-md rounded-l-[2px] bg-gradient-to-br from-[#2F4538] to-[#1E2E25] shadow-md p-2.5 flex flex-col justify-between">
                  <div className="border-b border-white/20 pb-1">
                    <span className="text-[6px] uppercase tracking-widest text-white/80 font-bold">PREVIEW</span>
                    <p className="font-serif text-[9px] text-white leading-tight mt-0.5 line-clamp-2">
                      {title || 'Book Title Preview'}
                    </p>
                  </div>
                  <BookOpen size={12} className="text-white/60 self-end" />
                </div>

                <div className="absolute bottom-3 left-3">
                  <ConditionBadge condition={condition} size="sm" />
                </div>

                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/90 border border-[#E0D8CC] text-xs font-serif font-bold text-[#1A1817]">
                  ${price ? parseFloat(price).toFixed(0) : '0'}
                </div>
              </div>

              {/* Preview Content */}
              <div className="p-5 space-y-2">
                <h4 className="font-serif text-base text-[#1A1817] leading-snug line-clamp-2">
                  {title || 'Your Textbook Title Will Appear Here'}
                </h4>
                <p className="text-xs text-[#8A8175] truncate">
                  {author || 'Author Name'}
                </p>

                {description && (
                  <p className="text-xs text-[#524C44] line-clamp-2 italic font-serif pt-1 border-t border-[#F0EBE1]">
                    "{description}"
                  </p>
                )}

                <div className="pt-2 flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <span key={tag} className="tag-pill text-[10px] py-0.5 px-2">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F6F1E9] border border-[#E0D8CC] space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-[#1A1817] flex items-center gap-1.5">
                <CheckCircle2 size={13} className="text-[#2F4538]" />
                Direct Peer Guarantee
              </h5>
              <p className="text-xs text-[#524C44] leading-relaxed">
                CampusMarket charges 0% commission. You keep 100% of the sale proceeds upon handoff.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

