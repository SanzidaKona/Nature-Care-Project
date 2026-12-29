"use client";
import { api, restoreSession } from '../lib/api';
import { useEffect, useState } from 'react';
import { AskQuestionModal } from '../components/disease-symptom-checker/AskQuestionModel.jsx';
import { CommunityQAView } from '../components/disease-symptom-checker/CommunityQAView.jsx';
import { DiagnosticWorkbench } from '../components/disease-symptom-checker/DiagnosticWorkbench.jsx';
import { DistrictForecast } from '../components/disease-symptom-checker/DistrictForecast.jsx';
import { FindVetDoctorsView } from '../components/disease-symptom-checker/FindVetDoctorsView.jsx';
import { PathologyDossierModal } from '../components/disease-symptom-checker/PathologyDossierModal.jsx';
import { PathologyEncyclopedia } from '../components/disease-symptom-checker/PathologyEncyclopedia.jsx';
import { SecondaryViews } from '../components/disease-symptom-checker/SecondaryViews.jsx';
import {
  ANATOMY_ZONES,
  DISEASES_CATALOG,
  INITIAL_COMMUNITY_POSTS,
  TARGET_OPTIONS,
  matchDiagnosticEngine,
} from '../data/disease/agroVetData.js';

const COMMUNITY_STORAGE_KEY = 'naturecare_community_posts_v1';

export default function DiseaseSymptomCheckerPage() {
  const [activePage, setActivePage] = useState('disease-symptom-checker');
  const [language, setLanguage] = useState('en');

  // Diagnostic Workbench State
  const [domain, setDomain] = useState('plant');
  const [selectedTargetId, setSelectedTargetId] = useState('potato');
  const [selectedZone, setSelectedZone] = useState('Foliage / Leaves');
  const [checkedSymptoms, setCheckedSymptoms] = useState([
    'water-soaked-lesions',
    'rapid-wilting',
  ]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [matchedResult, setMatchedResult] = useState(() =>
    matchDiagnosticEngine('plant', 'potato', 'Foliage / Leaves', [
      'water-soaked-lesions',
      'rapid-wilting',
    ])
  );

  // Modals & Deep Navigation Filters
  const [activeDossier, setActiveDossier] = useState(null);
  const [askModalOpen, setAskModalOpen] = useState(false);
  const [askContext, setAskContext] = useState({
    domain: 'plant',
    target: '',
    title: '',
  });
  const [doctorFilter, setDoctorFilter] = useState('All');

  // Community Q&A State (SSR & Hydration Safe)
  const [communityPosts, setCommunityPosts] = useState(INITIAL_COMMUNITY_POSTS);
  const [isPostsLoaded, setIsPostsLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(COMMUNITY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCommunityPosts(parsed);
        }
      }
    } catch {
      // Fallback to default seed posts
    } finally {
      setIsPostsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!isPostsLoaded) return;
    try {
      localStorage.setItem(COMMUNITY_STORAGE_KEY, JSON.stringify(communityPosts));
    } catch {
      // Ignore storage quota errors
    }
  }, [communityPosts, isPostsLoaded]);

  const triggerDiagnosticEvaluation = (nextDomain, nextTarget, nextZone, nextSymptoms) => {
    setIsAnalyzing(true);
    window.setTimeout(() => {
      setMatchedResult(matchDiagnosticEngine(nextDomain, nextTarget, nextZone, nextSymptoms));
      setIsAnalyzing(false);
    }, 180);
  };

  const handleSwitchDomain = (nextDomain) => {
    setDomain(nextDomain);
    const defaultTarget = TARGET_OPTIONS[nextDomain][0].id;
    const defaultZone = ANATOMY_ZONES[nextDomain][0].en;
    const defaultSymptoms =
      nextDomain === 'plant'
        ? ['water-soaked-lesions', 'rapid-wilting']
        : ['ropy-salivation', 'high-pyrexia'];

    setSelectedTargetId(defaultTarget);
    setSelectedZone(defaultZone);
    setCheckedSymptoms(defaultSymptoms);
    triggerDiagnosticEvaluation(nextDomain, defaultTarget, defaultZone, defaultSymptoms);
  };

  const handleSelectTarget = (targetId) => {
    setSelectedTargetId(targetId);
    triggerDiagnosticEvaluation(domain, targetId, selectedZone, checkedSymptoms);
  };

  const handleSelectZone = (zone) => {
    setSelectedZone(zone);
    triggerDiagnosticEvaluation(domain, selectedTargetId, zone, checkedSymptoms);
  };

  const handleToggleSymptom = (symptomId) => {
    const next = checkedSymptoms.includes(symptomId)
      ? checkedSymptoms.filter((id) => id !== symptomId)
      : [...checkedSymptoms, symptomId];
    setCheckedSymptoms(next);
  };

  const handleRunDiagnostics = () => {
    triggerDiagnosticEvaluation(domain, selectedTargetId, selectedZone, checkedSymptoms);
    // Save a report for signed-in users; the result on screen does not depend on it
    if (!checkedSymptoms.length) return;
    restoreSession()
      .then(() =>
        api('/diagnosis', {
          method: 'POST',
          body: { engine: 'workbench', domain, targetId: selectedTargetId, zone: selectedZone, symptoms: [...checkedSymptoms] },
        }),
      )
      .catch(() => {}); // guests and offline users keep the on-screen result only
  };

  const handleLoadDiseaseInChecker = (disease) => {
    setActivePage('disease-symptom-checker');
    const nextDomain = disease.domain;
    const nextTarget = disease.targetIds[0] || TARGET_OPTIONS[nextDomain][0].id;
    const nextZone = disease.zones[0] || ANATOMY_ZONES[nextDomain][0].en;
    const nextSymptoms =
      disease.symptomIds.length > 0 ? disease.symptomIds : ['water-soaked-lesions'];

    setDomain(nextDomain);
    setSelectedTargetId(nextTarget);
    setSelectedZone(nextZone);
    setCheckedSymptoms(nextSymptoms);
    setMatchedResult({ disease, confidence: disease.baseConfidence });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDistrictAlert = (alert) => {
    const linked = DISEASES_CATALOG.find((d) => d.id === alert.linkedDiseaseId);
    if (linked) {
      handleLoadDiseaseInChecker(linked);
    }
  };

  const handleConsultDoctor = (consultDomain) => {
    setDoctorFilter(consultDomain === 'plant' ? 'Plant Pathology' : 'Livestock & Dairy');
    setActivePage('find-vet-doctors');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCommunityWithDisease = (disease) => {
    setAskContext({
      domain: disease.domain,
      target: disease.primaryHost.replace('Primary host: ', ''),
      title: `Field advisory needed for suspected ${disease.title} (${disease.titleBn})`,
    });
    setActivePage('community-qa');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page) => {
    if (page === 'find-vet-doctors') {
      setDoctorFilter('All');
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePublishQuestion = (payload) => {
    const newPost = {
      id: `post-${Date.now()}`,
      author: payload.author,
      location: payload.location,
      domain: payload.domain,
      targetName: payload.targetName,
      title: payload.title,
      body: payload.body,
      timestamp: 'Just now',
      upvotes: 1,
      isUpvoted: true,
    };
    setCommunityPosts((prev) => [newPost, ...prev]);
    setActivePage('community-qa');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpvotePost = (postId) => {
    setCommunityPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const already = Boolean(post.isUpvoted);
        return {
          ...post,
          isUpvoted: !already,
          upvotes: already ? Math.max(0, post.upvotes - 1) : post.upvotes + 1,
        };
      })
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <main className="w-full pt-20 flex-1 bg-surface">
        {/* Top Ambient Banner & Meteorological Risk Alert Bar */}
        <section className="relative w-full bg-surface-container-high px-4 md:px-8 py-4">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container shrink-0">
                <span className="material-symbols-outlined text-[20px]">warning</span>
              </span>
              <div className="text-sm">
                <span className="font-semibold text-on-surface">
                  {language === 'bn'
                    ? '৬৪ জেলা উদ্ভিদ-স্বাস্থ্য সতর্কবার্তা:'
                    : '64 Districts Phytosanitary Alert:'}
                </span>
                <span className="text-on-surface-variant ml-1">
                  {language === 'bn'
                    ? 'রংপুর, বগুড়া ও মুন্সিগঞ্জে ঘন কুয়াশা (>৮৮% আর্দ্রতা) আলুর নাবী ধসা রোগের ঝুঁকি বাড়াচ্ছে।'
                    : 'High Fog >88% RH Triggering Potato Late Blight in Rangpur, Bogura & Munshiganj zones.'}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0 self-end md:self-auto">
              {/* Language Switcher Pill */}
              <button
                type="button"
                onClick={() => setLanguage((prev) => (prev === 'en' ? 'bn' : 'en'))}
                className="px-2.5 py-1 rounded-md bg-surface-container-lowest text-xs font-semibold text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
              >
                {language === 'en' ? 'বাংলা' : 'English'}
              </button>
              <span className="font-mono text-xs font-medium text-on-surface-variant">
                Live AgroMet Model v4.2
              </span>
              <span className="inline-block w-2 h-2 rounded-full bg-tertiary-container animate-pulse" />
            </div>
          </div>
        </section>

        {/* Active Page View */}
        {activePage === 'disease-symptom-checker' && (
          <div className="flex flex-col w-full">
            <DiagnosticWorkbench
              domain={domain}
              onSwitchDomain={handleSwitchDomain}
              selectedTargetId={selectedTargetId}
              onSelectTarget={handleSelectTarget}
              selectedZone={selectedZone}
              onSelectZone={handleSelectZone}
              checkedSymptoms={checkedSymptoms}
              onToggleSymptom={handleToggleSymptom}
              onRunDiagnostics={handleRunDiagnostics}
              isAnalyzing={isAnalyzing}
              matchedResult={matchedResult}
              language={language}
              onConsultDoctor={handleConsultDoctor}
              onOpenCommunityWithDisease={handleOpenCommunityWithDisease}
              onOpenDossier={(d) => setActiveDossier(d)}
            />

            <DistrictForecast
              language={language}
              onSelectDistrictAlert={handleSelectDistrictAlert}
            />

            <PathologyEncyclopedia
              language={language}
              onOpenDossier={(d) => setActiveDossier(d)}
            />
          </div>
        )}

        {(activePage === 'home' ||
          activePage === 'plant-guides' ||
          activePage === 'animal-and-livestock') && (
          <SecondaryViews
            page={activePage}
            onNavigate={handleNavigate}
            onStartTriage={(targetDomain) => {
              handleSwitchDomain(targetDomain);
              setActivePage('disease-symptom-checker');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenDossier={(d) => setActiveDossier(d)}
          />
        )}

        {activePage === 'find-vet-doctors' && (
          <FindVetDoctorsView initialSpecialtyFilter={doctorFilter} />
        )}

        {activePage === 'community-qa' && (
          <CommunityQAView
            posts={communityPosts}
            onUpvote={handleUpvotePost}
            onOpenAskModal={() => {
              setAskContext({ domain, target: '', title: '' });
              setAskModalOpen(true);
            }}
          />
        )}
      </main>

      <PathologyDossierModal
        disease={activeDossier}
        onClose={() => setActiveDossier(null)}
        onConsultDoctor={handleConsultDoctor}
        onLoadInChecker={handleLoadDiseaseInChecker}
      />

      <AskQuestionModal
        isOpen={askModalOpen}
        onClose={() => setAskModalOpen(false)}
        defaultDomain={askContext.domain}
        defaultTarget={askContext.target}
        defaultTitle={askContext.title}
        onSubmitQuestion={handlePublishQuestion}
      />
    </div>
  );
}