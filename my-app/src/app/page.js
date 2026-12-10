/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
"use client";
import React, { useEffect, useState } from 'react';
import {
  BIOSECURITY_ALERTS,
  INITIAL_COMMUNITY_THREADS,
  VET_DOCTORS,
} from './data/naturecareData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeHub } from './components/HomeHub';
import { PlantGuidesView } from './components/PlantGuidesView';
import { LivestockView } from './components/LivestockView';
import { SymptomCheckerView } from './components/SymptomCheckerView';
import { VetDirectoryView } from './components/VetDirectoryView';
import { CommunityQAView } from './components/CommunityQAView';
import {
  AlertProtocolModal,
  AskQuestionModal,
  InfoDialogModal,
  SampleReportsModal,
  ThreadDetailModal,
  VideoConsultModal,
} from './components/Modals';

const THREADS_STORAGE_KEY = 'naturecare_community_threads_v1';
const UPVOTES_STORAGE_KEY = 'naturecare_upvoted_ids_v1';

export default function App() {
  const [activeRoute, setActiveRoute] = useState('home');
  const [language, setLanguage] = useState('en');
  const [searchIntent, setSearchIntent] = useState(null);

  const [threads, setThreads] = useState(() => {
    try {
      const saved = localStorage.getItem(THREADS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_COMMUNITY_THREADS;
    } catch {
      return INITIAL_COMMUNITY_THREADS;
    }
  });

  const [upvotedIds, setUpvotedIds] = useState(() => {
    try {
      const saved = localStorage.getItem(UPVOTES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(THREADS_STORAGE_KEY, JSON.stringify(threads));
    } catch {
      // ignore storage errors
    }
  }, [threads]);

  useEffect(() => {
    try {
      localStorage.setItem(UPVOTES_STORAGE_KEY, JSON.stringify(upvotedIds));
    } catch {
      // ignore storage errors
    }
  }, [upvotedIds]);

  const [selectedAlert, setSelectedAlert] = useState(null);
  const [bookingDoctor, setBookingDoctor] = useState(null);
  const [askModalOpen, setAskModalOpen] = useState(false);
  const [activeThreadId, setActiveThreadId] = useState(null);
  const [sampleReportsOpen, setSampleReportsOpen] = useState(false);
  const [infoTopic, setInfoTopic] = useState(null);

  const activeThread = threads.find((t) => t.id === activeThreadId) || null;

  const handleNavigate = (route, intent) => {
    setSearchIntent(intent || null);
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleUpvote = (id) => {
    setUpvotedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleCreateQuestion = (payload) => {
    const newThread = {
      id: `thread-${Date.now()}`,
      category: payload.category,
      categoryType: payload.categoryType,
      author: payload.author,
      location: payload.location,
      timeAgo: 'Just now',
      title: payload.title,
      body: payload.body,
      expertAnswer: {
        name:
          payload.categoryType === 'plant'
            ? 'Kazi Farhan (Horticulturist, DAE)'
            : 'Dr. Anjali Das (Upazila Livestock Officer)',
        designation:
          payload.categoryType === 'plant'
            ? 'Department of Agricultural Extension'
            : 'DLS Bangladesh',
        badge: 'Triage Queue Assigned',
        answer:
          'আপনার প্রশ্নটি আমাদের যাচাইকৃত বিশেষজ্ঞ প্যানেলে পাঠানো হয়েছে। জরুরি প্রয়োজনে ১৬১২৩ নম্বরে কল করুন অথবা নিকটস্থ ভেট ডাক্তারের সাথে ভিডিও পরামর্শ বুক করুন।',
      },
      upvotes: 1,
      comments: [],
    };
    setThreads((prev) => [newThread, ...prev]);
    setActiveRoute('community-qa');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddComment = (threadId, author, body) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              comments: [
                ...t.comments,
                {
                  id: `c-${Date.now()}`,
                  author,
                  role: 'Community Member',
                  timestamp: 'Just now',
                  body,
                },
              ],
            }
          : t,
      ),
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        activeRoute={activeRoute}
        onNavigate={(r) => handleNavigate(r)}
        language={language}
        onToggleLanguage={() => setLanguage((l) => (l === 'en' ? 'bn' : 'en'))}
        onOpenAskModal={() => setAskModalOpen(true)}
        alerts={BIOSECURITY_ALERTS}
        onSelectAlert={(a) => setSelectedAlert(a)}
      />

      <main className="w-full pt-20 flex-1 bg-surface">
        {activeRoute === 'home' && (
          <HomeHub
            language={language}
            alerts={BIOSECURITY_ALERTS}
            doctors={VET_DOCTORS}
            threads={threads}
            upvotedIds={upvotedIds}
            onToggleUpvote={handleToggleUpvote}
            onNavigate={handleNavigate}
            onSelectAlert={(a) => setSelectedAlert(a)}
            onBookVideoConsult={(doc) => setBookingDoctor(doc)}
            onOpenAskModal={() => setAskModalOpen(true)}
            onOpenThread={(t) => setActiveThreadId(t.id)}
            onOpenSampleReports={() => setSampleReportsOpen(true)}
            onOpenTelehealthInfo={(topic) => setInfoTopic(topic)}
          />
        )}

        {activeRoute === 'plant-guides' && (
          <PlantGuidesView
            language={language}
            initialIntent={searchIntent}
            onOpenAskModal={() => setAskModalOpen(true)}
          />
        )}

        {activeRoute === 'animal-and-livestock' && (
          <LivestockView language={language} onNavigate={(r) => handleNavigate(r)} />
        )}

        {activeRoute === 'disease-symptom-checker' && (
          <SymptomCheckerView language={language} onNavigate={(r) => handleNavigate(r)} />
        )}

        {activeRoute === 'find-vet-doctors' && (
          <VetDirectoryView
            language={language}
            doctors={VET_DOCTORS}
            initialIntent={searchIntent}
            onBookVideoConsult={(doc) => setBookingDoctor(doc)}
          />
        )}

        {activeRoute === 'community-qa' && (
          <CommunityQAView
            language={language}
            threads={threads}
            upvotedIds={upvotedIds}
            onToggleUpvote={handleToggleUpvote}
            onOpenAskModal={() => setAskModalOpen(true)}
            onOpenThread={(t) => setActiveThreadId(t.id)}
          />
        )}
      </main>

      <Footer
        language={language}
        onNavigate={(r) => handleNavigate(r)}
        onOpenAskModal={() => setAskModalOpen(true)}
        onOpenInfoModal={(topic) => setInfoTopic(topic)}
      />

      <AlertProtocolModal
        alert={selectedAlert}
        onClose={() => setSelectedAlert(null)}
        onBookVet={() => handleNavigate('find-vet-doctors')}
      />
      <VideoConsultModal
        doctor={bookingDoctor}
        onClose={() => setBookingDoctor(null)}
      />
      <AskQuestionModal
        open={askModalOpen}
        onClose={() => setAskModalOpen(false)}
        onSubmitQuestion={handleCreateQuestion}
      />
      <ThreadDetailModal
        thread={activeThread}
        onClose={() => setActiveThreadId(null)}
        onAddComment={handleAddComment}
      />
      <SampleReportsModal
        open={sampleReportsOpen}
        onClose={() => setSampleReportsOpen(false)}
      />
      <InfoDialogModal topic={infoTopic} onClose={() => setInfoTopic(null)} />
    </div>
  );
}
