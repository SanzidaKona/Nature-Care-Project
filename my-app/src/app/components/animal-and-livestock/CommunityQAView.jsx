"use client";
import { useMemo, useState } from 'react';

export function CommunityQAView({
  lang,
  posts,
  onUpvotePost,
  onAddReply,
  onOpenAskModal,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [replyDrafts, setReplyDrafts] = useState({});
  const [openReplyId, setOpenReplyId] = useState(null);

  const categories = ['All', 'Cattle', 'Goat', 'Poultry', 'Fisheries', 'Crops'];

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchCat = selectedCategory === 'All' || post.category === selectedCategory;
      const text = `${post.title} ${post.body} ${post.district} ${post.author}`.toLowerCase();
      return matchCat && (!q || text.includes(q));
    });
  }, [posts, selectedCategory, searchQuery]);

  const handleReplySubmit = (e, postId) => {
    e.preventDefault();
    const draft = replyDrafts[postId];
    if (!draft || !draft.body.trim()) return;
    onAddReply(postId, draft.author.trim() || 'Community Member', draft.body.trim());
    setReplyDrafts((prev) => ({ ...prev, [postId]: { author: '', body: '' } }));
    setOpenReplyId(null);
  };

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-gradient-to-b from-surface-container-low/70 via-surface to-surface px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <span className="material-symbols-outlined text-[16px]">forum</span>
              <span>
                {lang === 'bn'
                  ? 'খামারি ও বিশেষজ্ঞ প্রশ্নোত্তর ফোরাম'
                  : 'Farmer-Expert Veterinary & Agronomy Forum'}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-on-surface text-balance">
              {lang === 'bn' ? 'কমিউনিটি প্রশ্নোত্তর' : 'Community Q&A'}
            </h1>
            <p className="text-base text-on-surface-variant max-w-2xl leading-relaxed">
              {lang === 'bn'
                ? 'সারা বাংলাদেশের খামারিদের প্রশ্ন এবং নিবন্ধিত ভেটেরিনারি ও কৃষি কর্মকর্তাদের যাচাইকৃত উত্তর পড়ুন।'
                : 'Browse real farm questions answered by verified DLS veterinarians, aquaculture specialists, and DAE agronomists.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAskModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors cursor-pointer whitespace-nowrap self-start"
          >
            <span className="material-symbols-outlined text-[18px]">edit_note</span>
            <span>{lang === 'bn' ? 'নতুন প্রশ্ন করুন' : 'Ask a Question'}</span>
          </button>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/40 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${
                    active
                      ? 'bg-primary text-on-primary font-semibold'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center bg-surface-container-low px-3.5 py-2 rounded-lg border border-outline-variant/60 lg:w-72">
            <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search forum discussions..."
              className="w-full bg-transparent text-sm text-on-surface focus:outline-none placeholder:text-outline"
            />
          </div>
        </div>
      </section>

      {/* Posts List */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-6 pb-12">
        <div className="max-w-7xl mx-auto space-y-5">
          {filteredPosts.map((post) => {
            const draft = replyDrafts[post.id] || { author: '', body: '' };
            const isReplying = openReplyId === post.id;

            return (
              <article
                key={post.id}
                className="bg-surface-container-lowest rounded-xl border border-outline-variant/40 p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant">
                  <span className="font-semibold text-secondary">{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.district}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.author}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.createdAt}</span>
                </div>

                <h2 className="font-display text-lg sm:text-xl font-bold text-on-surface leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">{post.body}</p>

                {/* Replies */}
                {post.replies.length > 0 && (
                  <div className="space-y-3 pt-2">
                    {post.replies.map((reply) => (
                      <div
                        key={reply.id}
                        className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/30 space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-on-surface">{reply.author}</span>
                          {reply.isVerifiedExpert && (
                            <span className="text-primary font-semibold flex items-center gap-1">
                              <span className="material-symbols-outlined text-[14px]">
                                verified
                              </span>
                              {reply.role}
                            </span>
                          )}
                          <span aria-hidden="true" className="text-outline">·</span>
                          <span className="text-on-surface-variant">{reply.timestamp}</span>
                        </div>
                        <p className="text-sm text-on-surface leading-relaxed">{reply.body}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="pt-3 border-t border-surface-container flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onUpvotePost(post.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface text-xs font-semibold hover:bg-surface-container-high transition-colors cursor-pointer tabular-nums"
                  >
                    <span className="material-symbols-outlined text-[16px] text-primary">
                      thumb_up
                    </span>
                    <span>Helpful ({post.helpfulCount})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOpenReplyId(isReplying ? null : post.id)}
                    className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    {isReplying ? 'Close Reply Form' : 'Write a Reply'}
                  </button>
                </div>

                {isReplying && (
                  <form
                    onSubmit={(e) => handleReplySubmit(e, post.id)}
                    className="pt-3 space-y-3 border-t border-surface-container"
                  >
                    <input
                      type="text"
                      value={draft.author}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({
                          ...prev,
                          [post.id]: { ...draft, author: e.target.value },
                        }))
                      }
                      placeholder="Your name (e.g. Kamal Hossain, Bogura)"
                      className="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <textarea
                      rows={2}
                      value={draft.body}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({
                          ...prev,
                          [post.id]: { ...draft, body: e.target.value },
                        }))
                      }
                      placeholder="Share practical experience or advice..."
                      className="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container transition-colors cursor-pointer"
                      >
                        Post Reply
                      </button>
                    </div>
                  </form>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
