"use client";
import { useMemo, useState } from 'react';

export const CommunityQAView = ({ posts, onUpvote, onOpenAskModal }) => {
  const [domainFilter, setDomainFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filteredPosts = useMemo(() => {
    const q = search.toLowerCase().trim();
    return posts.filter((p) => {
      if (domainFilter !== 'all' && p.domain !== domainFilter) return false;
      if (!q) return true;
      return `${p.title} ${p.body} ${p.targetName} ${p.location}`.toLowerCase().includes(q);
    });
  }, [posts, domainFilter, search]);

  return (
    <section className="w-full px-4 md:px-8 py-10">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-primary font-bold">
              Farmer-Expert Forum
            </span>
            <h1 className="font-display text-3xl font-bold text-on-surface mt-1">
              Community AgroVet Q&amp;A
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Real field cases from growers and dairy farmers reviewed by BARI &amp; DLS clinicians.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAskModal}
            className="px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors flex items-center gap-2 self-start cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]">add_comment</span>
            <span>Ask New Field Question</span>
          </button>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-surface-container-lowest p-4 rounded-xl shadow-sm">
          <div className="flex items-center gap-2">
            {['all', 'plant', 'animal'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setDomainFilter(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  domainFilter === tab
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {tab === 'all' ? 'All Cases' : tab === 'plant' ? 'Plant & Crops' : 'Livestock'}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions by crop, district, or symptom..."
            className="px-4 py-2 rounded-lg bg-surface-container-low text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40 sm:w-72"
          />
        </div>

        {/* Feed */}
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-surface-container-lowest rounded-xl p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-on-surface-variant">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-on-surface">{post.author}</span>
                  <span>•</span>
                  <span>{post.location}</span>
                  <span>•</span>
                  <span className="text-primary font-semibold">{post.targetName}</span>
                </div>
                <span>{post.timestamp}</span>
              </div>

              <div className="space-y-1.5">
                <h2 className="text-lg font-bold text-on-surface">{post.title}</h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">{post.body}</p>
              </div>

              {post.verifiedReply && (
                <div className="bg-primary-fixed/25 p-4 rounded-xl space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="material-symbols-outlined text-primary text-[16px]">
                      verified
                    </span>
                    <span className="font-bold text-primary">{post.verifiedReply.responder}</span>
                    <span className="text-on-surface-variant">
                      • {post.verifiedReply.credential}
                    </span>
                  </div>
                  <p className="text-sm text-on-surface leading-relaxed">
                    {post.verifiedReply.answer}
                  </p>
                </div>
              )}

              <div className="pt-2 border-t border-surface-container flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => onUpvote(post.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    post.isUpvoted
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">thumb_up</span>
                  <span className="tabular-nums">Helpful ({post.upvotes})</span>
                </button>
                <span className="text-xs text-on-surface-variant">
                  {post.verifiedReply ? 'Clinician Verified Answer' : 'Awaiting Officer Review'}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
