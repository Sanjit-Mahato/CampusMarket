import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, Mail, User as UserIcon, Lock, Sparkles, BookOpen, Loader2, KeyRound, Building, CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '../lib/store';

type AuthTab = 'signin' | 'signup' | 'magic';

export default function Auth() {
  const navigate = useNavigate();
  const { signInWithEmail, signUpWithEmail, signInWithMagicLink, loginAsMock, isAuthenticated } = useApp();

  const [tab, setTab] = useState<AuthTab>('signin');
  const [name, setName] = useState('');
  const [campus, setCampus] = useState('Main Campus');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  if (isAuthenticated) {
    navigate('/dashboard');
    return null;
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    setErrorMsg(null);
    setSuccessMsg(null);
    setIsLoading(true);

    const { error } = await signInWithEmail(email.trim(), password);
    setIsLoading(false);

    if (error) {
      setErrorMsg(error);
    } else {
      navigate('/dashboard');
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) return;

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    setErrorMsg(null);
    setSuccessMsg(null);
    setIsLoading(true);

    const { error } = await signUpWithEmail(email.trim(), password, name.trim(), campus.trim());
    setIsLoading(false);

    if (error) {
      setErrorMsg(error);
    } else {
      setSuccessMsg('Account created successfully! If email confirmation is required, check your inbox.');
      setTimeout(() => navigate('/dashboard'), 1000);
    }
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setErrorMsg(null);
    setSuccessMsg(null);
    setIsLoading(true);

    const { error } = await signInWithMagicLink(email.trim());
    setIsLoading(false);

    if (error) {
      setErrorMsg(error);
    } else {
      setSuccessMsg('✨ One-click sign-in link sent to your email. Check your inbox!');
    }
  };

  return (
    <div className="page-enter min-h-screen pt-32 pb-24 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-[#E0D8CC] shadow-md space-y-6 text-left">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-[#1A1817] text-[#FAF7F2] flex items-center justify-center mx-auto shadow-sm">
              <BookOpen size={22} />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C25741] block">
              Campus Academic Exchange
            </span>
            <h1 className="font-serif text-3xl text-[#1A1817] font-normal">
              {tab === 'signin' && 'Sign In to Campus'}
              {tab === 'signup' && 'Create Student Account'}
              {tab === 'magic' && 'Passwordless Magic Link'}
            </h1>
            <p className="text-xs text-[#524C44]">
              Connect with campus peers for direct textbook exchanges and AI assistance.
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex rounded-xl bg-[#F6F1E9] p-1 border border-[#E0D8CC]">
            <button
              type="button"
              onClick={() => { setTab('signin'); setErrorMsg(null); setSuccessMsg(null); }}
              className={`flex-1 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all border-none cursor-pointer ${
                tab === 'signin'
                  ? 'bg-white text-[#1A1817] shadow-sm'
                  : 'text-[#8A8175] hover:text-[#1A1817] bg-transparent'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setTab('signup'); setErrorMsg(null); setSuccessMsg(null); }}
              className={`flex-1 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all border-none cursor-pointer ${
                tab === 'signup'
                  ? 'bg-white text-[#1A1817] shadow-sm'
                  : 'text-[#8A8175] hover:text-[#1A1817] bg-transparent'
              }`}
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => { setTab('magic'); setErrorMsg(null); setSuccessMsg(null); }}
              className={`flex-1 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all border-none cursor-pointer ${
                tab === 'magic'
                  ? 'bg-white text-[#1A1817] shadow-sm'
                  : 'text-[#8A8175] hover:text-[#1A1817] bg-transparent'
              }`}
            >
              Magic Link
            </button>
          </div>

          {/* Alert Messages */}
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5">
              <AlertCircle size={15} className="shrink-0 mt-0.5 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2.5">
              <CheckCircle2 size={15} className="shrink-0 mt-0.5 text-emerald-600" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Form Content */}
          {tab === 'signin' && (
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817] mb-1.5">
                  University Email Address
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8175]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@university.edu"
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8175]" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || !email.trim() || !password.trim()}
                className="btn-primary w-full py-3.5 text-xs uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed mt-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Authenticating with Supabase...
                  </>
                ) : (
                  <>
                    <LogIn size={15} />
                    Sign In with Password
                  </>
                )}
              </button>
            </form>
          )}

          {tab === 'signup' && (
            <form onSubmit={handleSignUp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817] mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8175]" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817] mb-1.5">
                  Campus / University
                </label>
                <div className="relative">
                  <Building size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8175]" />
                  <input
                    type="text"
                    value={campus}
                    onChange={(e) => setCampus(e.target.value)}
                    placeholder="e.g. UC Berkeley / Main Campus"
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817] mb-1.5">
                  University Email
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8175]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@university.edu"
                    className="input-field pl-10"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817] mb-1.5">
                  Create Password (min 6 chars)
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8175]" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-field pl-10"
                    minLength={6}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || !name.trim() || !email.trim() || !password.trim()}
                className="btn-primary w-full py-3.5 text-xs uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed mt-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Creating Supabase Account...
                  </>
                ) : (
                  <>
                    <KeyRound size={15} />
                    Create Student Account
                  </>
                )}
              </button>
            </form>
          )}

          {tab === 'magic' && (
            <form onSubmit={handleMagicLink} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A1817] mb-1.5">
                  University Email Address
                </label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8A8175]" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@university.edu"
                    className="input-field pl-10"
                    required
                  />
                </div>
                <p className="text-[11px] text-[#8A8175] mt-1.5 leading-relaxed">
                  We'll email you a secure link for instant passwordless sign-in directly to your browser.
                </p>
              </div>

              <button
                type="submit"
                disabled={isLoading || !email.trim()}
                className="btn-primary w-full py-3.5 text-xs uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed mt-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending Magic Link...
                  </>
                ) : (
                  <>
                    <Sparkles size={15} className="text-[#BD8E36]" />
                    Send Magic Link
                  </>
                )}
              </button>
            </form>
          )}

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-[#E8E2D8]" />
            <span className="flex-shrink mx-3 text-[10px] uppercase tracking-wider font-semibold text-[#8A8175]">
              Or Instant Demo Access
            </span>
            <div className="flex-grow border-t border-[#E8E2D8]" />
          </div>

          <button
            type="button"
            onClick={loginAsMock}
            className="btn-secondary w-full py-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <Sparkles size={14} className="text-[#BD8E36]" />
            Sign in as Demo Student (Priya)
          </button>

          <div className="flex items-center justify-center gap-2 pt-2 text-[10px] uppercase font-bold tracking-wider text-[#2F4538]">
            <CheckCircle2 size={13} />
            <span>Supabase Authenticated & Encrypted</span>
          </div>

        </div>
      </div>
    </div>
  );
}

