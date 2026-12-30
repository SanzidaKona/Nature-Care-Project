"use client";
import { api, restoreSession } from '../lib/api';
import { useEffect, useState } from 'react';
import { AnimalLivestockView } from '../components/animal-and-livestock/AnimalLivestockView';
import { AskQuestionModal } from '../components/animal-and-livestock/AskQuestionModal';
import { CommunityQAView } from '../components/animal-and-livestock/CommunityQAView';
import { FindVetDoctorsView } from '../components/animal-and-livestock/FindVetDoctorsView';
import { HomeView } from '../components/animal-and-livestock/HomeView';
import { PlantGuidesView } from '../components/animal-and-livestock/PlantGuidesView';
import { SymptomCheckerView } from '../components/animal-and-livestock/SymptomCheckerView';
import { INITIAL_CHECKLIST, INITIAL_COMMUNITY_POSTS } from '../data/nature/natureCareData';

function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState('animal-and-livestock');
  const [lang, setLang] = useState('en');
  const [askModalOpen, setAskModalOpen] = useState(false);

  const [posts, setPosts] = useState(() =>
    loadFromStorage('naturecare_posts_v1', INITIAL_COMMUNITY_POSTS)
  );
  const [appointments, setAppointments] = useState(() =>
    loadFromStorage('naturecare_appointments_v1', [])
  );
  const [checklist, setChecklist] = useState(() =>
    loadFromStorage('naturecare_checklist_v1', INITIAL_CHECKLIST)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem('naturecare_posts_v1', JSON.stringify(posts));
    } catch {
      // Ignore storage quota errors
    }
  }, [posts]);

  useEffect(() => {
    try {
      window.localStorage.setItem('naturecare_appointments_v1', JSON.stringify(appointments));
    } catch {
      // Ignore storage quota errors
    }
  }, [appointments]);

  useEffect(() => {
    try {
      window.localStorage.setItem('naturecare_checklist_v1', JSON.stringify(checklist));
    } catch {
      // Ignore storage quota errors
    }
  }, [checklist]);

  const handleNavigate = (route) => {
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpvotePost = (postId) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, helpfulCount: post.helpfulCount + 1 } : post
      )
    );
  };

  const handleAddReply = (postId, author, body) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              replies: [
                ...post.replies,
                {
                  id: `rep-${Date.now()}`,
                  author,
                  role: 'Community Contributor',
                  isVerifiedExpert: false,
                  body,
                  timestamp: 'Just now',
                },
              ],
            }
          : post
      )
    );
  };

  const handleCreatePost = (newPost) => {
    const created = {
      ...newPost,
      id: `post-${Date.now()}`,
      createdAt: 'Just now',
      helpfulCount: 1,
      replies: [],
    };
    setPosts((prev) => [created, ...prev]);
    handleNavigate('community-qa');
  };

  const handleBookAppointment = (appt) => {
    const created = {
      ...appt,
      id: `appt-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [created, ...prev]);
  };

  const handleCancelAppointment = (id) => {
    setAppointments((prev) => prev.filter((item) => item.id !== id));
  };

  // Signed-in users keep their checklist in the database; guests keep it in the browser
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    restoreSession()
      .then(() => api('/checklist'))
      .then(({ items }) => {
        setSignedIn(true);
        setChecklist(items.map((item) => ({ ...item, taskBn: item.task })));
      })
      .catch(() => {});
  }, []);

  const fail = (err) => window.alert(err.message);

  const handleToggleChecklist = async (id) => {
    const current = checklist.find((item) => item.id === id);
    if (signedIn) {
      try {
        await api(`/checklist/${id}`, { method: 'PATCH', body: { completed: !current.completed } });
      } catch (err) {
        return fail(err);
      }
    }
    setChecklist((prev) => prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)));
  };

  const handleAddChecklistItem = async (task, category, dueLabel) => {
    let id = `chk-${Date.now()}`;
    if (signedIn) {
      try {
        ({ item: { id } } = await api('/checklist', { method: 'POST', body: { task, category, dueLabel } }));
      } catch (err) {
        return fail(err);
      }
    }
    setChecklist((prev) => [{ id, task, taskBn: task, category, dueLabel, completed: false }, ...prev]);
  };

  const handleDeleteChecklistItem = async (id) => {
    if (signedIn) {
      try {
        await api(`/checklist/${id}`, { method: 'DELETE' });
      } catch (err) {
        return fail(err);
      }
    }
    setChecklist((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">

      <main className="flex-1 w-full pt-16">
        {activeRoute === 'home' && (
          <HomeView
            lang={lang}
            onNavigate={handleNavigate}
            checklist={checklist}
            onToggleChecklist={handleToggleChecklist}
            onAddChecklistItem={handleAddChecklistItem}
            onDeleteChecklistItem={handleDeleteChecklistItem}
            appointmentCount={appointments.length}
          />
        )}

        {activeRoute === 'plant-guides' && (
          <PlantGuidesView lang={lang} onNavigate={handleNavigate} />
        )}

        {activeRoute === 'animal-and-livestock' && (
          <AnimalLivestockView lang={lang} onNavigate={handleNavigate} />
        )}

        {activeRoute === 'disease-symptom-checker' && (
          <SymptomCheckerView lang={lang} onNavigate={handleNavigate} />
        )}

        {activeRoute === 'find-vet-doctors' && (
          <FindVetDoctorsView
            lang={lang}
            appointments={appointments}
            onBookAppointment={handleBookAppointment}
            onCancelAppointment={handleCancelAppointment}
          />
        )}

        {activeRoute === 'community-qa' && (
          <CommunityQAView
            lang={lang}
            posts={posts}
            onUpvotePost={handleUpvotePost}
            onAddReply={handleAddReply}
            onOpenAskModal={() => setAskModalOpen(true)}
          />
        )}
      </main>

      <AskQuestionModal
        open={askModalOpen}
        lang={lang}
        onClose={() => setAskModalOpen(false)}
        onSubmitQuestion={handleCreatePost}
      />
    </div>
  );
}
