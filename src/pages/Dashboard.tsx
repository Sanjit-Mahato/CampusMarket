import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BookPlus, Trash2, Eye, Search, BookOpen, PackageOpen, Database, Copy, Check, CloudCheck } from 'lucide-react';
import { useApp } from '../lib/store';
import { SUPABASE_SQL_SCHEMA } from '../lib/supabase';
import ConditionBadge from '../components/ConditionBadge';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, isAuthenticated, listings, wantedRequests, deleteListing, deleteWantedRequest, updateListing, isSupabaseConfigured, showToast } = useApp();
  const [showSqlSchema, setShowSqlSchema] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  if (!isAuthenticated) {
    navigate('/auth');
    return null;
  }

  const myListings = listings.filter((l) => l.seller_id === user?.id);
  const myWanted = wantedRequests.filter((w) => w.user_id === user?.id);

  const totalValue = myListings
    .filter((l) => l.status === 'available')
    .reduce((sum, l) => sum + l.price, 0);

  const toggleStatus = (listing: typeof listings[0]) => {
    const nextStatus = listing.status === 'available' ? 'sold' : 'available';
    updateListing({ ...listing, status: nextStatus });
  };

  const copySql = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
      setCopiedSql(true);
      showToast('SQL Schema copied to clipboard!', 'success');
      setTimeout(() => setCopiedSql(false), 3000);
    }
  };

  return (
    <div className="page-enter min-h-screen pt-28 sm:pt-32 pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* User Hub Header */}
        <div className="p-8 rounded-3xl bg-[#F6F1E9] border border-[#E0D8CC] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#2F4538] text-white flex items-center justify-center font-serif text-2xl font-bold shadow-sm">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C25741]">
                  Verified Student Profile
                </span>
              </div>
              <h1 className="font-serif text-2xl sm:text-3xl text-[#1A1817] font-normal mt-0.5">
                {user?.name}
              </h1>
              <p className="text-xs text-[#8A8175]">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/sell" className="btn-primary no-underline text-xs tracking-wider uppercase py-3 px-6">
              <BookPlus size={14} /> New Listing
            </Link>
            <Link to="/wanted" className="btn-secondary no-underline text-xs tracking-wider uppercase py-3 px-6">
              <Search size={14} /> Post Request
            </Link>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E0D8CC] space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A8175]">
              Active Listings
            </span>
            <p className="font-serif text-3xl text-[#1A1817] font-normal">
              {myListings.length}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E0D8CC] space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A8175]">
              Total Potential Proceeds
            </span>
            <p className="font-serif text-3xl text-[#2F4538] font-normal">
              ${totalValue.toFixed(0)}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E0D8CC] space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A8175]">
              Active Search Requests
            </span>
            <p className="font-serif text-3xl text-[#C25741] font-normal">
              {myWanted.length}
            </p>
          </div>
        </div>

        {/* Supabase Cloud Connection & Schema Sync Info */}
        <div className="p-6 rounded-3xl bg-[#F6F1E9] border border-[#E0D8CC] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#2F4538] text-white flex items-center justify-center font-bold">
                <CloudCheck size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg text-[#1A1817] font-normal leading-tight">
                    Supabase Cloud Backend Active
                  </h3>
                  <span className="text-[10px] uppercase font-bold text-[#2F4538] bg-[#EDF3EF] px-2 py-0.5 rounded-full border border-[#D3E2D8]">
                    {isSupabaseConfigured ? 'Connected' : 'Local Mode'}
                  </span>
                </div>
                <p className="text-xs text-[#524C44]">
                  Session and transactions authenticated with Supabase. Click below for database table setup script.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowSqlSchema(!showSqlSchema)}
              className="btn-secondary text-xs uppercase tracking-wider py-2 px-4 flex items-center gap-1.5 self-start sm:self-center"
            >
              <Database size={14} />
              {showSqlSchema ? 'Hide SQL Script' : 'View SQL Schema'}
            </button>
          </div>

          {showSqlSchema && (
            <div className="pt-3 border-t border-[#E8E2D8] space-y-2 animate-fadeIn">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A8175]">
                  Run in Supabase SQL Editor:
                </span>
                <button
                  type="button"
                  onClick={copySql}
                  className="text-xs font-semibold text-[#1A1817] hover:text-[#C25741] flex items-center gap-1 bg-transparent border-none cursor-pointer"
                >
                  {copiedSql ? <Check size={13} className="text-[#2F4538]" /> : <Copy size={13} />}
                  {copiedSql ? 'Copied!' : 'Copy SQL'}
                </button>
              </div>
              <pre className="p-4 rounded-xl bg-[#1A1817] text-[#DFD8CE] font-mono text-[11px] overflow-x-auto max-h-48 leading-relaxed">
                {SUPABASE_SQL_SCHEMA}
              </pre>
            </div>
          )}
        </div>


        {/* My Listings Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E8E2D8]">
            <h2 className="font-serif text-2xl text-[#1A1817] font-normal flex items-center gap-2">
              <BookOpen size={20} className="text-[#C25741]" />
              My Textbook Listings
              <span className="text-sm font-sans text-[#8A8175] ml-1">({myListings.length})</span>
            </h2>
          </div>

          {myListings.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-white border border-[#E0D8CC] space-y-4">
              <PackageOpen size={36} className="text-[#8A8175] mx-auto" />
              <h3 className="font-serif text-xl text-[#1A1817]">No Active Listings</h3>
              <p className="text-xs text-[#524C44] max-w-sm mx-auto">
                Have books from previous terms? List them in 60 seconds with AI assistance.
              </p>
              <Link to="/sell" className="btn-primary no-underline text-xs uppercase tracking-wider py-2.5 px-6">
                <BookPlus size={14} /> Sell Your First Book
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {myListings.map((listing) => (
                <div
                  key={listing.id}
                  className="p-5 rounded-2xl bg-white border border-[#E0D8CC] flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all hover:border-[#1A1817]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-16 rounded-md bg-[#F6F1E9] border border-[#E0D8CC] flex items-center justify-center shrink-0">
                      <BookOpen size={20} className="text-[#8A8175]" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <h4 className="font-serif text-base text-[#1A1817] truncate">
                        {listing.title}
                      </h4>
                      <p className="text-xs text-[#8A8175] truncate">
                        {listing.author} • ${listing.price.toFixed(0)}
                      </p>
                      <div className="flex items-center gap-2 pt-0.5">
                        <ConditionBadge condition={listing.condition} size="sm" />
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          listing.status === 'available'
                            ? 'bg-[#EDF3EF] text-[#2F4538]'
                            : 'bg-[#F3EDE2] text-[#8A8175]'
                        }`}>
                          {listing.status === 'available' ? 'Active on Market' : 'Claimed / Sold'}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => toggleStatus(listing)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer border ${
                        listing.status === 'available'
                          ? 'bg-[#EDF3EF] text-[#2F4538] border-[#D3E2D8] hover:bg-[#D3E2D8]'
                          : 'bg-[#F3EDE2] text-[#1A1817] border-[#E0D8CC] hover:bg-[#EAE3D6]'
                      }`}
                    >
                      {listing.status === 'available' ? 'Mark as Sold' : 'Relist Book'}
                    </button>

                    <Link
                      to={`/listing/${listing.id}`}
                      title="View public listing"
                      className="p-2 rounded-full text-[#8A8175] hover:text-[#1A1817] hover:bg-[#F6F1E9] transition-all"
                    >
                      <Eye size={16} />
                    </Link>

                    <button
                      type="button"
                      onClick={() => deleteListing(listing.id)}
                      title="Delete listing"
                      className="p-2 rounded-full text-[#8A8175] hover:text-[#C25741] hover:bg-[#F8ECE8] transition-all cursor-pointer bg-transparent border-none"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* My Wanted Requests Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E8E2D8]">
            <h2 className="font-serif text-2xl text-[#1A1817] font-normal flex items-center gap-2">
              <Search size={20} className="text-[#2F4538]" />
              My "Looking For" Requests
              <span className="text-sm font-sans text-[#8A8175] ml-1">({myWanted.length})</span>
            </h2>
          </div>

          {myWanted.length === 0 ? (
            <div className="p-8 text-center rounded-3xl bg-white border border-[#E0D8CC] space-y-3">
              <h3 className="font-serif text-lg text-[#1A1817]">No Search Requests</h3>
              <p className="text-xs text-[#524C44]">
                Post the textbook titles or course codes you need, and sellers will be alerted when listing matches.
              </p>
              <Link to="/wanted" className="btn-secondary no-underline text-xs uppercase tracking-wider py-2 px-5">
                <Search size={13} /> Post a Wanted Request
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {myWanted.map((req) => (
                <div
                  key={req.id}
                  className="p-4 rounded-2xl bg-white border border-[#E0D8CC] flex items-center justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    {req.title && (
                      <h4 className="font-serif text-base text-[#1A1817] truncate">
                        {req.title}
                      </h4>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {req.tags.map((tag) => (
                        <span key={tag} className="tag-pill text-[10px] py-0.5 px-2">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteWantedRequest(req.id)}
                    title="Remove request"
                    className="p-2 rounded-full text-[#8A8175] hover:text-[#C25741] hover:bg-[#F8ECE8] transition-all cursor-pointer bg-transparent border-none shrink-0"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
