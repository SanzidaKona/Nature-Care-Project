"use client";
import { useEffect, useState } from 'react';
import { AskQuestionModal } from '../components/plant-guides/AskQuestionModal.jsx';
import { GuideModal } from '../components/plant-guides/GuideModal.jsx';
import { INITIAL_COMMUNITY_POSTS } from '../data/plant/natureCareData.js';
import { AnimalLivestockScreen } from '../components/plant-guides/AnimalLivestockScreen.jsx';
import { CommunityQAScreen } from '../components/plant-guides/CommunityQAScreen.jsx';
import { FindVetsScreen } from '../components/plant-guides/FindVetsScreen.jsx';
import { HomeScreen } from '../components/plant-guides/HomeScreen.jsx';
import { PlantGuidesScreen } from '../components/plant-guides/PlantGuidesScreen.jsx';
import { SymptomCheckerScreen } from '../components/plant-guides/SymptomCheckerScreen.jsx';

const POSTS_STORAGE_KEY = 'naturecare_community_posts_v1';

export default function App() {
  const [activePath, setActivePath] = useState('plant-guides');
  const [activeGuide, setActiveGuide] = useState(null);
  const [askModalOpen, setAskModalOpen] = useState(false);
  const [posts, setPosts] = useState(INITIAL_COMMUNITY_POSTS);
  const [isHydrated, setIsHydrated] = useState(false);

  const lang = 'en';

  // Client-side mount হওয়ার পর localStorage থেকে পোস্ট লোড করা (Hydration error এড়াতে)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(POSTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setPosts(parsed);
        }
      }
    } catch {
      // ignore storage errors
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // পোস্ট পরিবর্তন হলে localStorage-এ সেভ করা
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));
    } catch {
      // ignore storage errors
    }
  }, [posts, isHydrated]);

  const handleUpvote = (postId) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, upvotes: p.upvotes + 1 } : p))
    );
  };

  const handleAddReply = (postId, text) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              replies: [
                ...p.replies,
                {
                  author: 'Dr. Anjali Das',
                  role: 'Community Support Desk',
                  text,
                  timestamp: 'Just now',
                },
              ],
            }
          : p
      )
    );
  };

  const handleSubmitQuestion = (newPost) => {
    const created = {
      ...newPost,
      id: `post-${Date.now()}`,
      timestamp: 'Just now',
      upvotes: 1,
      replies: [],
    };
    setPosts((prev) => [created, ...prev]);
    setActivePath('community-qa');
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface font-body">
      <main className="w-full pt-20 flex-1">
        {activePath === 'home' && (
          <HomeScreen
            lang={lang}
            onNavigate={setActivePath}
            onOpenAskModal={() => setAskModalOpen(true)}
          />
        )}

        {activePath === 'plant-guides' && (
          <PlantGuidesScreen
            lang={lang}
            onNavigate={setActivePath}
            onOpenGuide={setActiveGuide}
          />
        )}

        {activePath === 'animal-and-livestock' && (
          <AnimalLivestockScreen onNavigate={setActivePath} onOpenGuide={setActiveGuide} />
        )}

        {activePath === 'disease-symptom-checker' && (
          <SymptomCheckerScreen onNavigate={setActivePath} onOpenGuide={setActiveGuide} />
        )}

        {activePath === 'find-vet-doctors' && <FindVetsScreen />}

        {activePath === 'community-qa' && (
          <CommunityQAScreen
            posts={posts}
            onUpvote={handleUpvote}
            onAddReply={handleAddReply}
            onOpenAskModal={() => setAskModalOpen(true)}
          />
        )}
      </main>

      <GuideModal
        guide={activeGuide}
        onClose={() => setActiveGuide(null)}
        onGoToSymptomChecker={() => setActivePath('disease-symptom-checker')}
      />

      <AskQuestionModal
        open={askModalOpen}
        onClose={() => setAskModalOpen(false)}
        onSubmitQuestion={handleSubmitQuestion}
      />
    </div>
  );
}