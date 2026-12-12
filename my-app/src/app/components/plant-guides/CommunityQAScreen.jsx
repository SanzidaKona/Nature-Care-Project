"use client";
import { useMemo, useState } from 'react';

export const CommunityQAScreen = ({ posts, onUpvote, onAddReply, onOpenAskModal }) => {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [replyDrafts, setReplyDrafts] = useState({});

  const filteredPosts = useMemo(() => {
    if (categoryFilter === 'All') return posts;
    return posts.filter((p) => p.category === categoryFilter);
  }, [posts, categoryFilter]);

  const categories = ['All', 'Crops', 'Orchards & Rooftop', 'Livestock', 'Poultry & Pets'];

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-gradient-to-b from-surface-container-low/70 via-surface to-surface px-4 md:px-8 pt-8 pb-6 border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
              <span className="material-symbols-outlined text-[17px]">forum</span>
              <span>Farmer-Expert Knowledge Exchange</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
              Community Q&amp;A Forum
            </h1>
            <p className="text-sm md:text-base text-on-surface-variant max-w-2xl">
              Browse real field cases answered by DAE agronomists and BVC veterinarians, or post
              your own crop or livestock question.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAskModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors self-start cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">edit_square</span>
            <span>Ask New Question</span>
          </button>
        </div>
      </section>

      <section className="w-full px-4 md:px-8 py-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Posts Feed */}
          <div className="space-y-5">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 shadow-sm p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-on-surface-variant">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-primary">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-on-surface">{post.author}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.location}</span>
                  </div>
                  <span>{post.timestamp}</span>
                </div>

                <div className="space-y-1.5">
                  <h2 className="font-display text-lg font-bold text-on-surface">{post.title}</h2>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{post.body}</p>
                </div>

                <div className="flex items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => onUpvote(post.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-xs font-semibold text-on-surface cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px] text-primary">
                      thumb_up
                    </span>
                    <span className="tabular-nums">Helpful ({post.upvotes})</span>
                  </button>
                  <span className="text-xs text-on-surface-variant tabular-nums">
                    {post.replies.length} expert repl{post.replies.length === 1 ? 'y' : 'ies'}
                  </span>
                </div>

                {/* Replies */}
                {post.replies.length > 0 && (
                  <div className="space-y-3 pt-2 border-t border-surface-container">
                    {post.replies.map((reply, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-primary-fixed/25 border border-primary/15 space-y-1"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-primary">
                            {reply.author} · {reply.role}
                          </span>
                          <span className="text-on-surface-variant">{reply.timestamp}</span>
                        </div>
                        <p className="text-sm text-on-surface leading-relaxed">{reply.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Quick Reply Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const draft = (replyDrafts[post.id] || '').trim();
                    if (!draft) return;
                    onAddReply(post.id, draft);
                    setReplyDrafts((prev) => ({ ...prev, [post.id]: '' }));
                  }}
                  className="flex flex-col sm:flex-row gap-2 pt-2"
                >
                  <input
                    type="text"
                    value={replyDrafts[post.id] || ''}
                    onChange={(e) =>
                      setReplyDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                    }
                    placeholder="Add a field tip or follow-up comment..."
                    className="flex-1 px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high cursor-pointer shrink-0"
                  >
                    Post Reply
                  </button>
                </form>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
