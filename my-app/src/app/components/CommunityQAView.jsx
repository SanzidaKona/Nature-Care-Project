import React, { useMemo, useState } from 'react';
import { SafeImage } from './SafeImage';

export const CommunityQAView = ({
  language,
  threads,
  upvotedIds,
  onToggleUpvote,
  onOpenAskModal,
  onOpenThread,
}) => {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredThreads = useMemo(() => {
    return threads.filter((t) => {
      const matchCat = categoryFilter === 'all' || t.categoryType === categoryFilter;
      const q = searchQuery.toLowerCase();
      const matchQ =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.body.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.location.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [threads, categoryFilter, searchQuery]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Peer &amp; Specialist Knowledge Exchange
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-on-surface pt-1">
            {language === 'bn'
              ? 'কৃষক ও বিশেষজ্ঞ প্রশ্নোত্তর কমিউনিটি'
              : 'Farmer & Specialist Community Q&A'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant pt-1 max-w-2xl">
            Ask in Bangla or English about crops, rooftop gardens, dairy cattle, goats, poultry,
            or pets—verified by DLS Livestock Officers and DAE Horticulturists.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAskModal}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary text-on-primary text-sm font-semibold shadow-sm hover:bg-primary-container transition-all shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">add_comment</span>
          <span>Ask Your Problem Now</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-surface-container-lowest p-4 rounded-xl shadow-sm">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All Topics' },
            { id: 'plant', label: 'Plants & Rooftop' },
            { id: 'livestock', label: 'Cattle & Goats' },
            { id: 'poultry', label: 'Poultry & Ducks' },
            { id: 'pet', label: 'Companion Pets' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategoryFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                categoryFilter === tab.id
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center bg-surface-container-low px-3 py-2 rounded-lg sm:w-72">
          <span className="material-symbols-outlined text-outline text-[18px] mr-2">search</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions or districts..."
            className="w-full bg-transparent text-sm text-on-surface focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredThreads.map((thread) => {
          const isUpvoted = upvotedIds.includes(thread.id);
          const badgeColor =
            thread.categoryType === 'livestock'
              ? 'bg-secondary-fixed text-on-secondary-fixed'
              : 'bg-primary-fixed text-on-primary-fixed-variant';

          return (
            <article
              key={thread.id}
              className="bg-surface-container-lowest rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col lg:flex-row gap-4 items-start">
                {thread.imageUrl && (
                  <div className="w-full lg:w-48 h-32 rounded-lg overflow-hidden shrink-0">
                    <SafeImage
                      src={thread.imageUrl}
                      alt={thread.imageAlt || thread.title}
                      className="w-full h-full object-cover"
                      fallbackIcon="forum"
                    />
                  </div>
                )}

                <div className="flex-1 space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeColor}`}>
                      {thread.category}
                    </span>
                    <span className="text-xs text-on-surface-variant font-medium">
                      • Asked by {thread.author}, {thread.location} • {thread.timeAgo}
                    </span>
                  </div>

                  <h2
                    onClick={() => onOpenThread(thread)}
                    className="font-display text-lg font-bold text-on-surface hover:text-primary cursor-pointer"
                  >
                    {thread.title}
                  </h2>
                  <p className="text-sm text-on-surface-variant">{thread.body}</p>

                  <div className="p-3 rounded-lg bg-surface-container-low flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0">
                      <span className="material-symbols-outlined text-[18px]">verified</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-on-surface">
                          {thread.expertAnswer.name}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-semibold">
                          {thread.expertAnswer.badge}
                        </span>
                      </div>
                      <p className="text-[13px] text-on-surface-variant pt-0.5">
                        {thread.expertAnswer.answer}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 text-xs font-semibold text-on-surface-variant">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onToggleUpvote(thread.id)}
                        className={`flex items-center gap-1 cursor-pointer ${
                          isUpvoted ? 'text-primary font-bold' : 'hover:text-primary'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[18px]">thumb_up</span>
                        <span className="tabular-nums">
                          {thread.upvotes + (isUpvoted ? 1 : 0)} Upvotes
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenThread(thread)}
                        className="flex items-center gap-1 hover:text-primary cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          chat_bubble_outline
                        </span>
                        <span className="tabular-nums">{thread.comments.length} Comments</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenThread(thread)}
                      className="text-primary font-bold hover:underline cursor-pointer"
                    >
                      Read Full Thread →
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
