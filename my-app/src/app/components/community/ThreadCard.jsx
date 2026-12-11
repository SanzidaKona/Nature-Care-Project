import { useState } from 'react';
import { CATEGORY_LABELS } from '../../data/seed/seedData';
import { VALIDATION_LIMITS } from '../../types/forum';
import { SafeImage } from './SafeImage';

export const ThreadCard = ({
  thread,
  isUpvoted,
  isBookmarked,
  helpfulReplyIds,
  onToggleUpvote,
  onToggleBookmark,
  onMarkHelpful,
  onSubmitReply,
  onShare,
  onOpenPhotos,
  onOpenTelehealth,
  isSignedIn,
  onRequireSignIn,
  onSelectTag,
}) => {
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [replyError, setReplyError] = useState(null);
  const [submittingReply, setSubmittingReply] = useState(false);

  const verifiedReplies = thread.replies.filter((r) => r.isVerifiedExpert);
  const peerReplies = thread.replies.filter((r) => !r.isVerifiedExpert);

  const handleReplyForm = async (e) => {
    e.preventDefault();
    setReplyError(null);
    const trimmed = replyText.trim();
    if (trimmed.length < VALIDATION_LIMITS.REPLY_MIN) {
      setReplyError(`Reply must be at least ${VALIDATION_LIMITS.REPLY_MIN} characters.`);
      return;
    }
    if (!isSignedIn && thread.source === 'firestore') {
      onRequireSignIn();
      return;
    }
    setSubmittingReply(true);
    const ok = await onSubmitReply(thread, trimmed);
    setSubmittingReply(false);
    if (ok) {
      setReplyText('');
      setReplyOpen(false);
    }
  };

  const initials = thread.authorName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() || '')
    .join('');

  return (
    <article className="bg-surface-container-lowest rounded-xl shadow-sm p-6 flex flex-col gap-4 transition-all hover:shadow-md">
      {/* Author Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <SafeImage
            src={thread.authorAvatar}
            alt={thread.authorName}
            className="w-11 h-11 rounded-full object-cover shadow-xs shrink-0"
            fallbackText={initials || 'NC'}
          />
          <div className="flex flex-col">
            <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-xs">
              <span className="text-sm font-bold text-on-surface">{thread.authorName}</span>
              <span className="text-on-surface-variant font-medium">{thread.authorRole}</span>
              <span aria-hidden="true" className="text-outline">
                ·
              </span>
              <span className="text-outline">{thread.authorDistrict}</span>
            </div>
            <span className="font-tabular text-xs text-outline mt-0.5">
              {thread.createdAtLabel}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {thread.isUrgent ? (
            <span className="px-2.5 py-1 rounded-md bg-error-container text-on-error-container text-[11px] font-bold tracking-wide flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">emergency</span>
              {thread.urgencyBadge || 'Urgent Livestock'}
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-md bg-surface-container text-primary text-[11px] font-semibold flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">eco</span>
              {thread.categoryBadge || CATEGORY_LABELS[thread.category]}
            </span>
          )}
        </div>
      </div>

      {/* Question Body */}
      <div className="space-y-2">
        <h2 className="font-display text-lg sm:text-xl font-bold text-on-surface leading-snug">
          {thread.title}
        </h2>
        <p className="text-base text-on-surface-variant leading-relaxed whitespace-pre-line">
          {thread.body}
        </p>
      </div>

      {/* Attached Symptom Photos */}
      {thread.photos.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
          {thread.photos.map((photo, idx) => (
            <button
              key={`${photo.label}-${idx}`}
              type="button"
              onClick={() => onOpenPhotos(thread.photos, idx)}
              className="relative group rounded-lg overflow-hidden h-24 sm:h-28 bg-surface-container text-left focus-visible:outline-2 focus-visible:outline-primary"
            >
              <SafeImage
                src={photo.url}
                alt={photo.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                fallbackIcon="photo_camera"
              />
              <div className="absolute inset-0 bg-on-background/15 group-hover:bg-transparent transition-colors" />
              <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-on-background/75 text-surface text-[10px] font-semibold">
                {photo.label}
              </span>
            </button>
          ))}
          {thread.photos.length >= 3 && (
            <button
              type="button"
              onClick={() => onOpenPhotos(thread.photos, 0)}
              className="rounded-lg bg-surface-container flex flex-col items-center justify-center text-center p-2 text-on-surface-variant hover:bg-surface-container-high transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">zoom_in</span>
              <span className="text-[11px] font-semibold mt-0.5">
                View {thread.photos.length} Photos Full Resolution
              </span>
            </button>
          )}
        </div>
      )}

      {/* Clean Clickable Topic Tags */}
      {thread.tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-primary font-semibold">
          {thread.tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => onSelectTag(tag)}
              className="hover:underline focus-visible:outline-2 focus-visible:outline-primary rounded"
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      {/* Engagement Controls */}
      <div className="flex items-center justify-between pt-2 border-t border-surface-container text-on-surface-variant">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleUpvote(thread)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-tabular text-xs font-semibold transition-colors ${
              isUpvoted
                ? 'bg-primary-fixed text-primary'
                : 'bg-surface hover:bg-primary-fixed/40 hover:text-primary'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">thumb_up</span>
            <span>{thread.upvoteCount} Upvotes</span>
          </button>

          <button
            type="button"
            onClick={() => setReplyOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface hover:bg-surface-container transition-colors text-xs font-semibold"
          >
            <span className="material-symbols-outlined text-[18px]">chat_bubble_outline</span>
            <span className="font-tabular">
              {Math.max(thread.replyCount, thread.replies.length)} Replies
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onShare(thread)}
            title="Share Question"
            className="p-2 rounded-lg hover:bg-surface-container text-outline hover:text-on-surface transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">share</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleBookmark(thread)}
            title={isBookmarked ? 'Remove Bookmark' : 'Bookmark for Reference'}
            className={`p-2 rounded-lg hover:bg-surface-container transition-colors ${
              isBookmarked ? 'text-primary' : 'text-outline hover:text-on-surface'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">
              {isBookmarked ? 'bookmark' : 'bookmark_border'}
            </span>
          </button>
        </div>
      </div>

      {/* Verified Doctor / Agronomist Answer Highlight */}
      {verifiedReplies.map((reply) => {
        const isAgronomist = reply.expertBadge.toLowerCase().includes('agronomist');
        const hasVotedHelpful = helpfulReplyIds.has(reply.id);
        return (
          <div
            key={reply.id}
            className="rounded-xl bg-surface-container-low p-4 sm:p-6 flex flex-col gap-3 relative overflow-hidden"
          >
            <div
              className={`absolute top-0 left-0 right-0 h-1 ${
                isAgronomist ? 'bg-tertiary-container' : 'bg-tertiary'
              }`}
            />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <SafeImage
                  src={reply.authorAvatar}
                  alt={reply.authorName}
                  className={`w-10 h-10 rounded-full object-cover ring-2 shrink-0 ${
                    isAgronomist ? 'ring-tertiary-container' : 'ring-tertiary'
                  }`}
                  fallbackIcon="medical_services"
                />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold text-on-surface">{reply.authorName}</span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                        isAgronomist
                          ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                          : 'bg-primary-fixed text-on-primary-fixed'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[14px]">
                        {isAgronomist ? 'psychology' : 'verified'}
                      </span>
                      {reply.expertBadge}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant">{reply.authorRole}</p>
                </div>
              </div>
              <span className="font-tabular text-xs text-outline shrink-0">
                {reply.createdAtLabel}
              </span>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-on-surface pl-0 sm:pl-12">
              {reply.clinicalAssessment && !isAgronomist && (
                <div className="p-2.5 rounded-lg bg-primary-fixed/30 text-on-primary-fixed-variant font-semibold text-sm flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    medical_services
                  </span>
                  <span>{reply.clinicalAssessment}</span>
                </div>
              )}

              <p className="leading-relaxed">{reply.body}</p>

              {reply.protocolSteps && reply.protocolSteps.length > 0 && (
                isAgronomist ? (
                  <div className="p-3.5 rounded-lg bg-surface-container-lowest text-on-surface text-sm space-y-1.5">
                    {reply.clinicalAssessment && (
                      <p className="font-semibold text-primary">{reply.clinicalAssessment}</p>
                    )}
                    {reply.protocolSteps.map((step, i) => (
                      <p key={i} className="leading-relaxed">
                        {step.title && <strong>{step.title} </strong>}
                        {step.detail}
                      </p>
                    ))}
                  </div>
                ) : (
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-on-surface-variant">
                    {reply.protocolSteps.map((step, i) => (
                      <li key={i}>
                        {step.title && (
                          <strong className="text-on-surface">{step.title} </strong>
                        )}
                        {step.detail}
                      </li>
                    ))}
                  </ul>
                )
              )}

              {reply.telehealthDoctorId && reply.telehealthDoctorName ? (
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenTelehealth(
                        reply.telehealthDoctorId,
                        reply.telehealthDoctorName,
                        thread.id,
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-tertiary-container text-on-tertiary hover:bg-tertiary text-xs sm:text-sm font-semibold transition-colors shadow-sm"
                  >
                    <span className="material-symbols-outlined text-[18px]">videocam</span>
                    <span>Open Emergency Telehealth Slot with {reply.telehealthDoctorName}</span>
                  </button>
                  {reply.telehealthNote && (
                    <span className="text-outline text-xs">{reply.telehealthNote}</span>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onMarkHelpful(reply.id)}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                      hasVotedHelpful
                        ? 'text-tertiary font-bold'
                        : 'text-primary hover:text-tertiary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[18px]">thumb_up</span>
                    <span className="font-tabular">
                      Helpful Solution ({reply.helpfulCount + (hasVotedHelpful ? 1 : 0)})
                    </span>
                  </button>
                  <span aria-hidden="true" className="text-outline">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => setReplyOpen(true)}
                    className="text-on-surface-variant hover:text-on-surface text-xs font-semibold"
                  >
                    Ask Follow-up
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Peer Farmer Nested Replies */}
      {peerReplies.length > 0 && (
        <div className="pt-2 border-t border-surface-container space-y-2.5 pl-0 sm:pl-6">
          {peerReplies.map((peer) => {
            const peerInitials = peer.authorName
              .split(' ')
              .filter(Boolean)
              .slice(0, 2)
              .map((w) => w[0]?.toUpperCase() || '')
              .join('');
            return (
              <div key={peer.id} className="flex items-start gap-2.5 text-on-surface">
                <div className="w-7 h-7 rounded-full bg-surface-container flex items-center justify-center text-[11px] shrink-0 font-bold text-primary">
                  {peerInitials || 'FM'}
                </div>
                <div className="bg-surface rounded-lg p-3 text-sm w-full">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="text-xs font-semibold text-on-surface">
                      {peer.authorName}
                    </span>
                    <span className="text-[11px] text-outline font-tabular shrink-0">
                      {peer.createdAtLabel}
                    </span>
                  </div>
                  <p className="text-on-surface-variant text-sm leading-relaxed">{peer.body}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Inline Reply / Follow-up Composer */}
      {replyOpen && (
        <form
          onSubmit={handleReplyForm}
          className="pt-2 border-t border-surface-container flex flex-col gap-2.5"
        >
          {replyError && (
            <p className="text-xs text-error font-medium">{replyError}</p>
          )}
          <textarea
            rows={2}
            maxLength={VALIDATION_LIMITS.REPLY_MAX}
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Share a follow-up question, temperature reading, or field experience..."
            className="w-full px-3.5 py-2 rounded-lg bg-surface text-on-surface placeholder:text-outline text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setReplyOpen(false);
                setReplyError(null);
              }}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-on-surface-variant hover:bg-surface-container"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submittingReply}
              className="px-4 py-1.5 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary disabled:opacity-60"
            >
              {submittingReply ? 'Posting...' : 'Post Reply'}
            </button>
          </div>
        </form>
      )}
    </article>
  );
};
