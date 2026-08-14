import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Loader2, CheckCircle2, Layers, Wand2 } from 'lucide-react';
import { useApp } from '../lib/store';
import { suggestCourseTags } from '../lib/ai';
import TagInput from '../components/TagInput';
import type { WantedRequest } from '../types';

export default function WantedForm() {
  const navigate = useNavigate();
  const { addWantedRequest, user, isAuthenticated, showToast } = useApp();
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState<string[]>(['CS301', 'semester-4']);
  const [isSuggestingTags, setIsSuggestingTags] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSuggestTags = async () => {
    if (!title.trim()) {
      showToast('Please enter a book title or subject first.', 'error');
      return;
    }

    setIsSuggestingTags(true);
    try {
      const suggested = await suggestCourseTags(title.trim(), '');
      if (suggested.length > 0) {
        const merged = [...new Set([...tags, ...suggested])];
        setTags(merged);
        showToast(`✨ Suggested ${suggested.length} tags via Gemini AI!`, 'success');
      }
    } finally {
      setIsSuggestingTags(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (tags.length === 0 && !title.trim()) {
      showToast('Please specify at least a book title or relevant course tags.', 'error');
      return;
    }

    if (!isAuthenticated) {
      showToast('Please sign in to post a wanted request.', 'error');
      navigate('/auth');
      return;
    }

    setIsSubmitting(true);

    const request: WantedRequest = {
      id: crypto.randomUUID(),
      user_id: user!.id,
      user_name: user!.name,
      title: title.trim() || undefined,
      tags,
      created_at: new Date().toISOString(),
    };

    try {
      await addWantedRequest(request);
      navigate('/dashboard');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-enter min-h-screen pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-10 pb-6 border-b border-[#E8E2D8]">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2F4538] block mb-1">
            Buyer Request Hub
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#1A1817] font-normal tracking-tight">
            Post a "Looking For" Request
          </h1>
          <p className="text-sm text-[#524C44] mt-2">
            Searching for a specific textbook or preparing for next semester? Post your tags and sellers will be notified when matching books are listed.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-white border border-[#E0D8CC] space-y-6 shadow-sm">
          
          {/* Title input */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817]">
                Book Title <span className="text-[#8A8175] font-normal">(optional if tags provided)</span>
              </label>
              <button
                type="button"
                onClick={handleSuggestTags}
                disabled={isSuggestingTags || !title.trim()}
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
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Operating System Concepts (Silberschatz)"
              className="input-field"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817] mb-2">
              Target Course & Subject Tags <span className="text-[#C25741]">*</span>
            </label>
            <TagInput
              tags={tags}
              onChange={setTags}
              placeholder="Add course codes (e.g. CS301, operating-systems)..."
            />
            <p className="text-[11px] text-[#8A8175] mt-1.5">
              Add course codes like CS301 or subject tags like databases, algorithms, semester-4.
            </p>
          </div>

          {/* How Matching Works Card */}
          <div className="p-5 rounded-2xl bg-[#F6F1E9] border border-[#E0D8CC] space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#1A1817] flex items-center gap-1.5">
              <Layers size={14} className="text-[#2F4538]" />
              How Smart Matching Alerts Work
            </h4>
            <ul className="space-y-2 text-xs text-[#524C44] list-none p-0 m-0">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-[#2F4538] shrink-0 mt-0.5" />
                <span>Your request enters the campus matching engine with your target tags.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-[#2F4538] shrink-0 mt-0.5" />
                <span>When any seller lists a textbook with matching tags, they are immediately shown your request banner.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-[#2F4538] shrink-0 mt-0.5" />
                <span>Listings matching your active requests are ranked highest on your Browse view.</span>
              </li>
            </ul>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting || (tags.length === 0 && !title.trim())}
            className="btn-primary w-full py-4 text-xs uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Posting Request to Campus Engine...
              </>
            ) : (
              <>
                <Search size={15} />
                Publish "Looking For" Request
              </>
            )}
          </button>

          {!isAuthenticated && (
            <p className="text-center text-xs text-[#8A8175]">
              Please{' '}
              <a href="/auth" className="text-[#C25741] font-bold hover:underline">
                sign in
              </a>{' '}
              to post a search request.
            </p>
          )}
        </form>

      </div>
    </div>
  );
}

