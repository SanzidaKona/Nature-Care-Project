
"use client";
import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { AskQuestionCard } from '../components/community/AskQuestionCard';
import { ErrorBoundary } from '../components/community/ErrorBoundary';
import { InfoDialogModal, PhotoLightboxModal, TelehealthModal } from '../components/community/Modals';
import { Sidebar } from '../components/community/Sidebar';
import { ThreadCard } from '../components/community/ThreadCard';
import {
  DISTRICT_SHORT,
  FEATURED_THREADS,
  UI_COPY,
} from '../data/seed/seedData';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from './firebase';
import { VALIDATION_LIMITS } from '../types/forum';

const INITIAL_DRAFT = {
  title: '',
  category: '',
  district: '',
  body: '',
  isUrgent: false,
  photoPreviews: [],
};

const PAGE_SIZE = 3;

function formatRelativeTime(ts) {
  if (!ts || typeof ts.toMillis !== 'function') {
    return { label: 'Just now', ms: Date.now() };
  }
  const ms = ts.toMillis();
  const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1000));
  if (diffSec < 60) return { label: 'Posted just now', ms };
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return { label: `Posted ${diffMin} min${diffMin > 1 ? 's' : ''} ago`, ms };
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return { label: `Posted ${diffHr} hr${diffHr > 1 ? 's' : ''} ago`, ms };
  const diffDay = Math.floor(diffHr / 24);
  return { label: `Posted ${diffDay} day${diffDay > 1 ? 's' : ''} ago`, ms };
}

function NatureCareCommunityPage() {
  const [language, setLanguage] = useState('en');

  // Auth State
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  // Forum Data State
  const [featuredThreads, setFeaturedThreads] = useState(FEATURED_THREADS);
  const [firestoreThreads, setFirestoreThreads] = useState([]);
  const [loadingThreads, setLoadingThreads] = useState(true);

  // Interaction State
  const [featuredUpvotes, setFeaturedUpvotes] = useState(() => {
    try {
      const saved = localStorage.getItem('nc_featured_upvotes');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });
  const [firestoreUpvotes, setFirestoreUpvotes] = useState(new Set());
  const [localBookmarks, setLocalBookmarks] = useState(() => {
    try {
      const saved = localStorage.getItem('nc_bookmarks');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });
  const [firestoreBookmarks, setFirestoreBookmarks] = useState(new Set());
  const [helpfulReplies, setHelpfulReplies] = useState(new Set());

  // Filter, Search & Sort State
  const [searchInput, setSearchInput] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [districtFilter, setDistrictFilter] = useState('all');
  const [urgentOnly, setUrgentOnly] = useState(false);
  const [filterPopoverOpen, setFilterPopoverOpen] = useState(false);
  const [sortBy, setSortBy] = useState('recent');
  const [currentPage, setCurrentPage] = useState(1);

  // Ask Question Form State
  const [isAskExpanded, setIsAskExpanded] = useState(true);
  const [draft, setDraft] = useState(INITIAL_DRAFT);
  const [isSubmittingQuestion, setIsSubmittingQuestion] = useState(false);

  // Modals & Lightbox State
  const [lightbox, setLightbox] = useState(null);
  const [telehealthTarget, setTelehealthTarget] = useState(null);
  const [infoDialog, setInfoDialog] = useState(null);

  // Toast State
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const askCardRef = useRef(null);
  const titleInputRef = useRef(null);

  const showToast = useCallback((title, body) => {
    setToast({ title, body });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3500);
  }, []);

  // Auth subscription & profile initialization
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);

      if (nextUser && nextUser.emailVerified) {
        const userRef = doc(db, 'users', nextUser.uid);
        try {
          const snap = await getDoc(userRef);
          if (!snap.exists()) {
            const safeName = (nextUser.displayName || 'Community Member')
              .trim()
              .slice(0, VALIDATION_LIMITS.AUTHOR_NAME_MAX);
            await setDoc(userRef, {
              uid: nextUser.uid,
              displayName: safeName.length >= 2 ? safeName : 'Community Member',
              roleLabel: 'Farmer & Member',
              district: 'Dhaka',
              ...(nextUser.photoURL ? { avatarUrl: nextUser.photoURL.slice(0, 500) } : {}),
              points: 0,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          handleFirestoreError(err, OperationType.GET, `users/${nextUser.uid}`);
        }
      }
    });
    return unsub;
  }, []);

  // Live public questions listener
  useEffect(() => {
    const path = 'questions';
    const q = query(
      collection(db, path),
      where('visibility', '==', 'public'),
      limit(40),
    );

    const unsub = onSnapshot(
      q,
      async (snapshot) => {
        const items = [];
        for (const docSnap of snapshot.docs) {
          const d = docSnap.data();
          const { label, ms } = formatRelativeTime(d.createdAt);

          let loadedReplies = [];
          try {
            const repliesSnap = await getDocs(
              query(
                collection(db, 'questions', docSnap.id, 'replies'),
                orderBy('createdAt', 'asc'),
                limit(30),
              ),
            );
            loadedReplies = repliesSnap.docs.map((rDoc) => {
              const r = rDoc.data();
              const rTime = formatRelativeTime(r.createdAt);
              return {
                id: rDoc.id,
                questionId: docSnap.id,
                authorId: String(r.authorId || ''),
                authorName: String(r.authorName || 'Member'),
                authorRole: String(r.authorRole || 'Community Member'),
                authorAvatar: r.authorAvatar ? String(r.authorAvatar) : undefined,
                body: String(r.body || ''),
                isVerifiedExpert: Boolean(r.isVerifiedExpert),
                expertBadge: String(r.expertBadge || ''),
                helpfulCount: Number(r.helpfulCount || 0),
                createdAtLabel: rTime.label,
                createdAtMs: rTime.ms,
              };
            });
          } catch {
            loadedReplies = [];
          }

          const rawPhotos = Array.isArray(d.photoUrls) ? d.photoUrls : [];
          items.push({
            id: docSnap.id,
            source: 'firestore',
            authorId: String(d.authorId || ''),
            authorName: String(d.authorName || 'Community Farmer'),
            authorRole: String(d.authorRole || 'Community Member'),
            authorDistrict: String(d.authorDistrict || 'Bangladesh'),
            authorAvatar: d.authorAvatar ? String(d.authorAvatar) : undefined,
            title: String(d.title || ''),
            body: String(d.body || ''),
            category: d.category || 'other',
            district: d.district || 'dhaka',
            tags: Array.isArray(d.tags) ? d.tags : [],
            photos: rawPhotos.map((url, idx) => ({
              url,
              label: `Symptom Photo ${idx + 1}`,
              alt: `Field symptom photograph ${idx + 1} for ${String(d.title || 'thread')}`,
            })),
            isUrgent: Boolean(d.isUrgent),
            urgencyBadge: d.isUrgent ? 'Urgent Review' : undefined,
            visibility: d.visibility || 'public',
            status: d.status || 'open',
            hasVerifiedAnswer: Boolean(d.hasVerifiedAnswer),
            upvoteCount: Number(d.upvoteCount || 0),
            replyCount: Number(d.replyCount || 0),
            createdAtLabel: label,
            createdAtMs: ms,
            replies: loadedReplies,
          });
        }
        setFirestoreThreads(items);
        setLoadingThreads(false);
      },
      (error) => {
        setLoadingThreads(false);
        handleFirestoreError(error, OperationType.LIST, path);
      },
    );

    return unsub;
  }, []);

  // Load signed-in user bookmarks
  useEffect(() => {
    const uid = user?.uid;
    if (!authReady || !uid) {
      setFirestoreBookmarks(new Set());
      setFirestoreUpvotes(new Set());
      return;
    }

    const bookmarksPath = `users/${uid}/bookmarks`;
    const unsubBookmarks = onSnapshot(
      query(collection(db, bookmarksPath), where('userId', '==', uid), limit(50)),
      (snap) => {
        setFirestoreBookmarks(new Set(snap.docs.map((d) => d.id)));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, bookmarksPath),
    );

    return () => {
      unsubBookmarks();
    };
  }, [authReady, user?.uid]);

  // Check upvote status for live Firestore threads when signed in
  useEffect(() => {
    const uid = user?.uid;
    if (!authReady || !uid || firestoreThreads.length === 0) return;

    let cancelled = false;
    (async () => {
      const upvotedIds = new Set();
      await Promise.all(
        firestoreThreads.map(async (t) => {
          try {
            const snap = await getDoc(doc(db, 'questions', t.id, 'upvotes', uid));
            if (snap.exists()) upvotedIds.add(t.id);
          } catch {
            // Ignore per-doc read if offline
          }
        }),
      );
      if (!cancelled) setFirestoreUpvotes(upvotedIds);
    })();

    return () => {
      cancelled = true;
    };
  }, [authReady, user?.uid, firestoreThreads]);

  const handleSignIn = async () => {
    try {
      const signedInUser = await signInWithGoogle();
      showToast('Welcome to NatureCare', `Signed in as ${signedInUser.displayName || 'Member'}`);
    } catch {
      showToast('Sign-in Cancelled', 'Please complete Google sign-in to publish or book.');
    }
  };

  const scrollToAskForm = useCallback((prefill) => {
    if (prefill) {
      setDraft((prev) => ({ ...prev, ...prefill }));
    }
    setIsAskExpanded(true);
    setTimeout(() => {
      askCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      titleInputRef.current?.focus();
    }, 80);
  }, []);

  // Combined threads (live Firestore + featured knowledge threads)
  const allThreads = useMemo(() => {
    return [...firestoreThreads, ...featuredThreads];
  }, [firestoreThreads, featuredThreads]);

  const combinedBookmarks = useMemo(() => {
    return new Set([...localBookmarks, ...firestoreBookmarks]);
  }, [localBookmarks, firestoreBookmarks]);

  const unansweredCount = useMemo(
    () => allThreads.filter((t) => t.replyCount === 0 && t.replies.length === 0).length,
    [allThreads],
  );

  // Filtered & Sorted Threads
  const filteredThreads = useMemo(() => {
    const q = appliedSearch.trim().toLowerCase();

    const matched = allThreads.filter((t) => {
      if (activeFilter === 'unanswered' && (t.replyCount > 0 || t.replies.length > 0)) {
        return false;
      }
      if (activeFilter === 'verified' && !t.hasVerifiedAnswer) {
        return false;
      }
      if (activeFilter === 'plants' && t.category !== 'plant' && t.category !== 'garden') {
        return false;
      }
      if (
        activeFilter === 'livestock' &&
        t.category !== 'cattle' &&
        t.category !== 'goat' &&
        t.category !== 'pet'
      ) {
        return false;
      }
      if (activeFilter === 'poultry' && t.category !== 'poultry') {
        return false;
      }
      if (activeFilter === 'bookmarked' && !combinedBookmarks.has(t.id)) {
        return false;
      }
      if (districtFilter !== 'all' && t.district !== districtFilter) {
        return false;
      }
      if (urgentOnly && !t.isUrgent) {
        return false;
      }
      if (q) {
        const haystack = [
          t.title,
          t.body,
          t.authorName,
          t.authorDistrict,
          ...t.tags,
          ...t.replies.map((r) => `${r.authorName} ${r.body}`),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'upvoted') return b.upvoteCount - a.upvoteCount;
      if (sortBy === 'awaiting') {
        if (a.hasVerifiedAnswer !== b.hasVerifiedAnswer) {
          return a.hasVerifiedAnswer ? 1 : -1;
        }
        return b.createdAtMs - a.createdAtMs;
      }
      return b.createdAtMs - a.createdAtMs;
    });
  }, [
    allThreads,
    activeFilter,
    districtFilter,
    urgentOnly,
    appliedSearch,
    sortBy,
    combinedBookmarks,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredThreads.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedThreads = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredThreads.slice(start, start + PAGE_SIZE);
  }, [filteredThreads, safePage]);

  // Publish New Question to Firestore
  const handlePostQuestion = async (submittedDraft) => {
    if (!user || !user.emailVerified) {
      await handleSignIn();
      return false;
    }
    if (!submittedDraft.category || !submittedDraft.district) return false;

    setIsSubmittingQuestion(true);
    const questionRef = doc(collection(db, 'questions'));
    const path = `questions/${questionRef.id}`;

    const safePhotoUrls = submittedDraft.photoPreviews
      .map((p) => p.url)
      .filter((u) => u.startsWith('https://') && u.length <= 600)
      .slice(0, VALIDATION_LIMITS.MAX_PHOTOS);

    const rawAuthorName = (user.displayName || 'Community Farmer').trim();
    const authorName =
      rawAuthorName.length >= 2
        ? rawAuthorName.slice(0, VALIDATION_LIMITS.AUTHOR_NAME_MAX)
        : 'Community Farmer';

    const autoTags = [
      submittedDraft.category.charAt(0).toUpperCase() + submittedDraft.category.slice(1),
      DISTRICT_SHORT[submittedDraft.district],
      submittedDraft.isUrgent ? 'UrgentTriage' : 'CommunityHelp',
    ];

    try {
      await setDoc(questionRef, {
        authorId: user.uid,
        authorName,
        authorRole: 'Community Member',
        authorDistrict: DISTRICT_SHORT[submittedDraft.district],
        ...(user.photoURL && user.photoURL.length <= 500 ? { authorAvatar: user.photoURL } : {}),
        title: submittedDraft.title.trim().slice(0, VALIDATION_LIMITS.TITLE_MAX),
        body: submittedDraft.body.trim().slice(0, VALIDATION_LIMITS.BODY_MAX),
        category: submittedDraft.category,
        district: submittedDraft.district,
        tags: autoTags,
        photoUrls: safePhotoUrls,
        isUrgent: submittedDraft.isUrgent,
        visibility: 'public',
        status: 'open',
        hasVerifiedAnswer: false,
        upvoteCount: 0,
        replyCount: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setDraft(INITIAL_DRAFT);
      setIsAskExpanded(false);
      setActiveFilter('all');
      setCurrentPage(1);
      showToast(
        'Question Published!',
        `Notified veterinarians in ${DISTRICT_SHORT[submittedDraft.district]}.`,
      );
      setIsSubmittingQuestion(false);
      return true;
    } catch (error) {
      setIsSubmittingQuestion(false);
      handleFirestoreError(error, OperationType.CREATE, path);
      return false;
    }
  };

  // Upvote Toggle
  const handleToggleUpvote = async (thread) => {
    if (thread.source === 'featured') {
      const hasUpvoted = featuredUpvotes.has(thread.id);
      const nextSet = new Set(featuredUpvotes);
      if (hasUpvoted) nextSet.delete(thread.id);
      else nextSet.add(thread.id);

      setFeaturedUpvotes(nextSet);
      localStorage.setItem('nc_featured_upvotes', JSON.stringify([...nextSet]));
      setFeaturedThreads((prev) =>
        prev.map((t) =>
          t.id === thread.id
            ? { ...t, upvoteCount: Math.max(0, t.upvoteCount + (hasUpvoted ? -1 : 1)) }
            : t,
        ),
      );
      if (!hasUpvoted) {
        showToast('Feedback Logged', 'Thank you for ranking helpful advice.');
      }
      return;
    }

    if (!user || !user.emailVerified) {
      await handleSignIn();
      return;
    }

    const hasUpvoted = firestoreUpvotes.has(thread.id);
    const questionRef = doc(db, 'questions', thread.id);
    const upvoteRef = doc(db, 'questions', thread.id, 'upvotes', user.uid);
    const batch = writeBatch(db);

    if (hasUpvoted) {
      batch.delete(upvoteRef);
      batch.update(questionRef, {
        upvoteCount: Math.max(0, thread.upvoteCount - 1),
        updatedAt: serverTimestamp(),
      });
    } else {
      batch.set(upvoteRef, {
        questionId: thread.id,
        userId: user.uid,
        createdAt: serverTimestamp(),
      });
      batch.update(questionRef, {
        upvoteCount: thread.upvoteCount + 1,
        updatedAt: serverTimestamp(),
      });
    }

    try {
      await batch.commit();
      setFirestoreUpvotes((prev) => {
        const next = new Set(prev);
        if (hasUpvoted) next.delete(thread.id);
        else next.add(thread.id);
        return next;
      });
      if (!hasUpvoted) {
        showToast('Feedback Logged', 'Thank you for ranking helpful advice.');
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `questions/${thread.id}/upvotes/${user.uid}`);
    }
  };

  // Bookmark Toggle
  const handleToggleBookmark = async (thread) => {
    const isSaved = combinedBookmarks.has(thread.id);

    if (thread.source === 'firestore' && user && user.emailVerified) {
      const bmRef = doc(db, 'users', user.uid, 'bookmarks', thread.id);
      try {
        if (isSaved) {
          await deleteDoc(bmRef);
          showToast('Bookmark Removed', 'Removed from your saved reference threads.');
        } else {
          await setDoc(bmRef, {
            userId: user.uid,
            questionId: thread.id,
            title: thread.title.slice(0, VALIDATION_LIMITS.TITLE_MAX),
            createdAt: serverTimestamp(),
          });
          showToast('Saved for Reference', 'Added to your Saved Reference Threads.');
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}/bookmarks/${thread.id}`);
      }
      return;
    }

    const next = new Set(localBookmarks);
    if (isSaved) {
      next.delete(thread.id);
      showToast('Bookmark Removed', 'Removed from your saved reference threads.');
    } else {
      next.add(thread.id);
      showToast('Saved for Reference', 'Added to your Saved Reference Threads.');
    }
    setLocalBookmarks(next);
    localStorage.setItem('nc_bookmarks', JSON.stringify([...next]));
  };

  // Submit Reply
  const handleSubmitReply = async (thread, body) => {
    if (thread.source === 'featured') {
      const newReply = {
        id: `local-reply-${Date.now()}`,
        questionId: thread.id,
        authorId: user?.uid || 'guest-farmer',
        authorName: user?.displayName || 'Community Member',
        authorRole: 'Peer Farmer',
        body,
        isVerifiedExpert: false,
        expertBadge: '',
        helpfulCount: 0,
        createdAtLabel: 'Just now',
        createdAtMs: Date.now(),
      };
      setFeaturedThreads((prev) =>
        prev.map((t) =>
          t.id === thread.id
            ? {
                ...t,
                replyCount: t.replyCount + 1,
                status: 'answered',
                replies: [...t.replies, newReply],
              }
            : t,
        ),
      );
      showToast('Reply Posted', 'Your field observation has been added to the thread.');
      return true;
    }

    if (!user || !user.emailVerified) {
      await handleSignIn();
      return false;
    }

    const replyRef = doc(collection(db, 'questions', thread.id, 'replies'));
    const questionRef = doc(db, 'questions', thread.id);
    const batch = writeBatch(db);

    const safeAuthorName = (user.displayName || 'Community Member')
      .trim()
      .slice(0, VALIDATION_LIMITS.AUTHOR_NAME_MAX);

    batch.set(replyRef, {
      questionId: thread.id,
      authorId: user.uid,
      authorName: safeAuthorName.length >= 2 ? safeAuthorName : 'Community Member',
      authorRole: 'Community Member',
      ...(user.photoURL && user.photoURL.length <= 500 ? { authorAvatar: user.photoURL } : {}),
      body: body.slice(0, VALIDATION_LIMITS.REPLY_MAX),
      isVerifiedExpert: false,
      expertBadge: '',
      helpfulCount: 0,
      createdAt: serverTimestamp(),
    });

    batch.update(questionRef, {
      replyCount: thread.replyCount + 1,
      status: thread.status === 'open' ? 'answered' : thread.status,
      lastReplyId: replyRef.id,
      updatedAt: serverTimestamp(),
    });

    try {
      await batch.commit();
      showToast('Reply Posted', 'Your follow-up observation is live.');
      return true;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `questions/${thread.id}/replies/${replyRef.id}`);
      return false;
    }
  };

  // Telehealth Booking
  const handleConfirmTelehealth = async (slotLabel, notes) => {
    if (!telehealthTarget) return;
    if (!user || !user.emailVerified) {
      await handleSignIn();
      return;
    }
    const bookingRef = doc(collection(db, 'telehealthBookings'));
    try {
      await setDoc(bookingRef, {
        userId: user.uid,
        doctorId: telehealthTarget.doctorId,
        doctorName: telehealthTarget.doctorName,
        ...(telehealthTarget.questionId ? { questionId: telehealthTarget.questionId } : {}),
        slotLabel,
        notes,
        status: 'scheduled',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      showToast(
        'Telehealth Slot Confirmed',
        `${telehealthTarget.doctorName} · ${slotLabel}`,
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `telehealthBookings/${bookingRef.id}`);
    }
  };

  const handleShareThread = async (thread) => {
    const shareText = `${thread.title} — NatureCare Community Q&A`;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
      }
      showToast('Link Copied', 'Discussion link copied to clipboard for WhatsApp or SMS.');
    } catch {
      showToast('Share Ready', thread.title);
    }
  };

  const copy = UI_COPY[language];

  const filterTabs = [
    { id: 'all', label: language === 'bn' ? 'জনপ্রিয় আলোচনা' : 'Trending Topics' },
    {
      id: 'unanswered',
      label:
        language === 'bn'
          ? `উত্তরহীন (${unansweredCount})`
          : `Unanswered (${unansweredCount})`,
    },
    { id: 'verified', label: language === 'bn' ? 'ডাক্তার যাচাইকৃত' : 'Doctor Verified Answers' },
    { id: 'plants', label: language === 'bn' ? 'উদ্ভিদ ও ফসল' : 'Plant Care' },
    { id: 'livestock', label: language === 'bn' ? 'গবাদিপশু' : 'Animal & Livestock' },
    { id: 'poultry', label: language === 'bn' ? 'পোল্ট্রি' : 'Poultry Flocks' },
  ];

  if (combinedBookmarks.size > 0) {
    filterTabs.push({
      id: 'bookmarked',
      label: `Saved (${combinedBookmarks.size})`,
    });
  }

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface antialiased">
      <main className="w-full pt-20 flex-1 bg-surface">
        <div className="flex flex-col w-full">
          {/* Top Ambient Glow Banner */}
          <div className="relative w-full bg-surface-container-low px-4 sm:px-8 py-8 overflow-hidden">
            <div className="absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-primary-fixed/20 blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 -left-20 w-80 h-80 rounded-full bg-secondary-fixed/20 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col gap-6">
              {/* Breadcrumb & Active Practitioners */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-on-surface-variant text-xs font-semibold">
                  <Link href="/" className="hover:text-primary transition-colors">
                    Community Hub
                  </Link>
                  <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                  <span className="text-primary font-semibold">Q&amp;A Knowledge Exchange</span>
                  <span aria-hidden="true" className="text-outline">
                    ·
                  </span>
                  <span className="font-tabular text-on-primary-fixed font-semibold">
                    64 Districts Connected
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-surface-container-lowest shadow-sm text-on-surface text-xs font-semibold font-tabular">
                  <span className="material-symbols-outlined text-[15px] text-primary">
                    medical_services
                  </span>
                  <span>248 AgroVets Online Right Now</span>
                </div>
              </div>

              {/* Hero Header Content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                <div className="lg:col-span-8 space-y-2">
                  <div className="uppercase tracking-wider text-primary text-xs font-bold">
                    {copy.heroKicker}
                  </div>
                  <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface leading-tight tracking-tight text-balance">
                    {copy.heroTitle}
                  </h1>
                  <p className="text-base text-on-surface-variant max-w-2xl leading-relaxed">
                    {copy.heroSubtitle}
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => scrollToAskForm()}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary shadow-md hover:shadow-lg transition-all active:scale-[0.99] whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      add_photo_alternate
                    </span>
                    <span>{copy.askCta}</span>
                  </button>
                  <div className="flex items-center justify-between text-on-surface-variant text-xs font-semibold px-1">
                    <span className="flex items-center gap-1 font-tabular">
                      <span className="material-symbols-outlined text-[16px] text-tertiary">
                        bolt
                      </span>
                      Avg reply: 28 mins
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px] text-secondary">
                        verified
                      </span>
                      100% Free Triage
                    </span>
                  </div>
                </div>
              </div>

              {/* Universal Search & Topic Filters */}
              <div className="flex flex-col gap-3 pt-1">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setAppliedSearch(searchInput);
                    setCurrentPage(1);
                  }}
                  className="relative w-full shadow-sm rounded-xl bg-surface-container-lowest"
                >
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-on-surface-variant">
                    <span className="material-symbols-outlined text-[22px]">search</span>
                  </span>
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => {
                      setSearchInput(e.target.value);
                      setAppliedSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder={copy.searchPlaceholder}
                    className="w-full pl-12 pr-44 py-3.5 rounded-xl bg-surface-container-lowest text-on-surface placeholder:text-outline text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                  />
                  <div className="absolute inset-y-0 right-1.5 flex items-center pr-1 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setFilterPopoverOpen((v) => !v)}
                      className={`hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        districtFilter !== 'all' || urgentOnly
                          ? 'bg-primary-fixed text-on-primary-fixed'
                          : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]">tune</span>
                      Filters
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors"
                    >
                      {copy.searchBtn}
                    </button>
                  </div>
                </form>

                {/* District & Urgency Popover Bar */}
                {filterPopoverOpen && (
                  <div className="bg-surface-container-lowest rounded-xl p-4 shadow-md flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <label className="text-xs font-semibold text-on-surface">
                        District:
                        <select
                          value={districtFilter}
                          onChange={(e) => {
                            setDistrictFilter(e.target.value);
                            setCurrentPage(1);
                          }}
                          className="ml-2 px-3 py-1.5 rounded-lg bg-surface-container text-xs font-semibold text-on-surface"
                        >
                          <option value="all">All 64 Districts</option>
                          {Object.keys(DISTRICT_SHORT).map((key) => (
                            <option key={key} value={key}>
                              {DISTRICT_SHORT[key]}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="inline-flex items-center gap-2 text-xs font-semibold text-on-surface cursor-pointer">
                        <input
                          type="checkbox"
                          checked={urgentOnly}
                          onChange={(e) => {
                            setUrgentOnly(e.target.checked);
                            setCurrentPage(1);
                          }}
                          className="accent-secondary"
                        />
                        Urgent Livestock / Triage Only
                      </label>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setDistrictFilter('all');
                        setUrgentOnly(false);
                        setSearchInput('');
                        setAppliedSearch('');
                        setActiveFilter('all');
                        setCurrentPage(1);
                      }}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      Reset All Filters
                    </button>
                  </div>
                )}

                {/* Filter Tabs Horizontal Bar */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                  {filterTabs.map((tab) => {
                    const isActive = activeFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setActiveFilter(tab.id);
                          setCurrentPage(1);
                        }}
                        className={`shrink-0 px-4 py-2 rounded-lg text-xs font-semibold shadow-sm transition-all whitespace-nowrap ${
                          isActive
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container-lowest text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Main Body Area: 12-Column Grid */}
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Primary Stream Column (8 Cols) */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                <AskQuestionCard
                  isExpanded={isAskExpanded}
                  onToggleExpand={() => setIsAskExpanded((v) => !v)}
                  draft={draft}
                  onChangeDraft={setDraft}
                  onSubmit={handlePostQuestion}
                  isSubmitting={isSubmittingQuestion}
                  isSignedIn={Boolean(user)}
                  onRequireSignIn={handleSignIn}
                  language={language}
                  cardRef={askCardRef}
                  titleInputRef={titleInputRef}
                />

                {/* Section Bar / Sort Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-lg font-bold text-on-surface">
                      {copy.feedTitle}
                    </span>
                    <span className="text-xs font-tabular text-on-surface-variant font-semibold">
                      · Showing {(2405 + filteredThreads.length).toLocaleString()} active threads
                      ({filteredThreads.length} matched)
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant">
                    <span>Sort by:</span>
                    <select
                      value={sortBy}
                      onChange={(e) => {
                        setSortBy(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="bg-surface-container rounded-lg px-2.5 py-1.5 text-on-surface focus:outline-none"
                    >
                      <option value="recent">Most Recent Activity</option>
                      <option value="upvoted">Highest Upvoted</option>
                      <option value="awaiting">Awaiting Doctor Review</option>
                    </select>
                  </div>
                </div>

                {/* Active Search Chip Reset */}
                {appliedSearch && (
                  <div className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-surface-container-low text-xs">
                    <span>
                      Showing results for <strong>“{appliedSearch}”</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchInput('');
                        setAppliedSearch('');
                      }}
                      className="font-semibold text-primary hover:underline"
                    >
                      Clear Search
                    </button>
                  </div>
                )}

                {/* Loading Skeleton or Thread Feed */}
                {loadingThreads && paginatedThreads.length === 0 ? (
                  <div className="space-y-4">
                    {[1, 2].map((n) => (
                      <div
                        key={n}
                        className="bg-surface-container-lowest rounded-xl p-6 space-y-3 animate-pulse"
                      >
                        <div className="h-4 w-1/3 bg-surface-container rounded" />
                        <div className="h-6 w-3/4 bg-surface-container rounded" />
                        <div className="h-16 w-full bg-surface-container-low rounded" />
                      </div>
                    ))}
                  </div>
                ) : paginatedThreads.length === 0 ? (
                  <div className="bg-surface-container-lowest rounded-xl shadow-sm p-8 text-center space-y-3">
                    <span className="material-symbols-outlined text-[36px] text-outline">
                      forum
                    </span>
                    <h3 className="font-display text-lg font-bold text-on-surface">
                      No discussions matched your filters
                    </h3>
                    <p className="text-sm text-on-surface-variant max-w-md mx-auto">
                      Try clearing your search query or switching back to Trending Topics to view
                      all clinical livestock and plant threads.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveFilter('all');
                        setDistrictFilter('all');
                        setUrgentOnly(false);
                        setSearchInput('');
                        setAppliedSearch('');
                      }}
                      className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  paginatedThreads.map((thread) => (
                    <ThreadCard
                      key={thread.id}
                      thread={thread}
                      isUpvoted={
                        thread.source === 'featured'
                          ? featuredUpvotes.has(thread.id)
                          : firestoreUpvotes.has(thread.id)
                      }
                      isBookmarked={combinedBookmarks.has(thread.id)}
                      helpfulReplyIds={helpfulReplies}
                      onToggleUpvote={handleToggleUpvote}
                      onToggleBookmark={handleToggleBookmark}
                      onMarkHelpful={(replyId) => {
                        setHelpfulReplies((prev) => {
                          const next = new Set(prev);
                          if (next.has(replyId)) next.delete(replyId);
                          else {
                            next.add(replyId);
                            showToast('Marked Helpful', 'Added your verification vote.');
                          }
                          return next;
                        });
                      }}
                      onSubmitReply={handleSubmitReply}
                      onShare={handleShareThread}
                      onOpenPhotos={(photos, index) => setLightbox({ photos, index })}
                      onOpenTelehealth={(doctorId, doctorName, questionId) =>
                        setTelehealthTarget({ doctorId, doctorName, questionId })
                      }
                      isSignedIn={Boolean(user)}
                      onRequireSignIn={handleSignIn}
                      onSelectTag={(tag) => {
                        setSearchInput(tag);
                        setAppliedSearch(tag);
                        setCurrentPage(1);
                      }}
                    />
                  ))
                )}

                {/* Pagination / Stream Navigation */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-lowest shadow-sm">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-surface hover:bg-surface-container disabled:opacity-45 text-on-surface-variant text-xs font-semibold transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                    Previous
                  </button>

                  <div className="flex items-center gap-1 font-tabular text-xs">
                    {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold transition-colors ${
                          safePage === pageNum
                            ? 'bg-primary text-on-primary'
                            : 'hover:bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        {pageNum}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-lg bg-surface hover:bg-surface-container disabled:opacity-45 text-on-surface text-xs font-semibold transition-colors"
                  >
                    Next
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                </div>
              </div>

              {/* Right Community Sidebar (4 Cols) */}
              <Sidebar
                onOpenLeaderboard={() => setInfoDialog('leaderboard')}
                onOpenCharter={() => setInfoDialog('charter')}
                onOpenHelpline={() => setInfoDialog('helpline')}
                onFilterByExpertName={(name) => {
                  const firstPart = name.split(' ').slice(0, 2).join(' ');
                  setSearchInput(firstPart);
                  setAppliedSearch(firstPart);
                  setCurrentPage(1);
                  showToast('Expert Filter Applied', `Showing discussions involving ${name}`);
                }}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Modals & Lightbox */}
      {lightbox && (
        <PhotoLightboxModal
          photos={lightbox.photos}
          initialIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}

      {telehealthTarget && (
        <TelehealthModal
          doctorId={telehealthTarget.doctorId}
          doctorName={telehealthTarget.doctorName}
          questionId={telehealthTarget.questionId}
          isSignedIn={Boolean(user)}
          onRequireSignIn={handleSignIn}
          onConfirmBooking={handleConfirmTelehealth}
          onClose={() => setTelehealthTarget(null)}
        />
      )}

      {infoDialog && (
        <InfoDialogModal mode={infoDialog} onClose={() => setInfoDialog(null)} />
      )}

      {/* Toast Notification Container */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 transition-all duration-200"
        >
          <div className="px-4 py-3 rounded-xl bg-primary text-on-primary shadow-xl flex items-center gap-3">
            <span className="material-symbols-outlined text-[22px]">check_circle</span>
            <div>
              <p className="text-xs font-bold">{toast.title}</p>
              <p className="text-xs text-on-primary-container">{toast.body}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CommunityPage() {
  return (
    <ErrorBoundary>
      <NatureCareCommunityPage />
    </ErrorBoundary>
  );
}