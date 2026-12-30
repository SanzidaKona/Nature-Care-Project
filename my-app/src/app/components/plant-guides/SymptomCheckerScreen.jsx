"use client";
import { useContent } from '../../lib/useContent';
import { useMemo, useState } from "react";
import { ANIMAL_GUIDES as ANIMAL_GUIDES_DATA, PLANT_GUIDES as PLANT_GUIDES_DATA, SYMPTOM_RULES as SYMPTOM_RULES_DATA } from "../../data/plant/natureCareData.js";

export const SymptomCheckerScreen = ({ onNavigate, onOpenGuide }) => {
  const ANIMAL_GUIDES = useContent('animal-guides', ANIMAL_GUIDES_DATA);
  const PLANT_GUIDES = useContent('plant-guides', PLANT_GUIDES_DATA);
  const SYMPTOM_RULES = useContent('symptom-rules', SYMPTOM_RULES_DATA);
  const [domain, setDomain] = useState("plant");
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [photoName, setPhotoName] = useState("");

  const availableRules = useMemo(
    () => SYMPTOM_RULES.filter((r) => r.domain === domain),
    [SYMPTOM_RULES, domain]
  );

  const allSymptoms = useMemo(() => {
    const set = new Set();
    availableRules.forEach((r) => r.symptoms.forEach((s) => set.add(s)));
    return Array.from(set);
  }, [availableRules]);

  const toggleSymptom = (symptom) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptom) ? prev.filter((s) => s !== symptom) : [...prev, symptom]
    );
  };

  const resetPhoto = () => {
    setPhotoPreview(null);
    setPhotoName("");
  };

  const matchedResults = useMemo(() => {
    if (selectedSymptoms.length === 0) return [];
    return availableRules
      .map((rule) => {
        const hits = rule.symptoms.filter((s) => selectedSymptoms.includes(s)).length;
        return { rule, hits };
      })
      .filter((x) => x.hits > 0)
      .sort((a, b) => b.hits - a.hits);
  }, [availableRules, selectedSymptoms]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const openLinkedGuide = (guideId) => {
    if (!guideId) return;
    const pGuide = PLANT_GUIDES.find((g) => g.id === guideId);
    if (pGuide) {
      onOpenGuide({
        badge: pGuide.categoryLabel,
        title: pGuide.title,
        imageUrl: pGuide.imageUrl,
        imageAlt: pGuide.imageAlt || pGuide.title,
        steps: pGuide.steps,
        dosageNote: pGuide.dosageNote,
        domain: "plant",
      });
      return;
    }
    const aGuide = ANIMAL_GUIDES.find((g) => g.id === guideId);
    if (aGuide) {
      onOpenGuide({
        badge: aGuide.categoryLabel,
        title: aGuide.title,
        imageUrl: aGuide.imageUrl,
        imageAlt: aGuide.imageAlt || aGuide.title,
        steps: aGuide.steps,
        dosageNote: aGuide.dosageNote,
        domain: "animal",
      });
    }
  };

  return (
    <div className="flex flex-col w-full">
      <section className="w-full bg-gradient-to-b from-surface-container-low/70 via-surface to-surface px-4 md:px-8 pt-8 pb-6 border-b border-outline-variant/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
              <span className="material-symbols-outlined text-[17px]">document_scanner</span>
              <span>BARI &amp; DLS Clinical Triage Matrix</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-on-surface">
              Disease Symptom Checker
            </h1>
            <p className="text-sm md:text-base text-on-surface-variant max-w-2xl">
              Select observed symptoms below to narrow down fungal blights, pest damage, nutrient
              deficiencies, or urgent livestock conditions before applying treatments.
            </p>
          </div>

          <div className="inline-flex bg-surface-container-high p-1 rounded-xl shrink-0 self-start">
            <button
              type="button"
              onClick={() => {
                setDomain("plant");
                setSelectedSymptoms([]);
                resetPhoto();
              }}
              className={`px-4 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                domain === "plant"
                  ? "bg-primary text-on-primary shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">eco</span>
              <span>Plant &amp; Crop</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setDomain("animal");
                setSelectedSymptoms([]);
                resetPhoto();
              }}
              className={`px-4 py-2 rounded-lg text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                domain === "animal"
                  ? "bg-primary text-on-primary shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">pets</span>
              <span>Livestock &amp; Poultry</span>
            </button>
          </div>
        </div>
      </section>

      <section className="w-full px-4 md:px-8 py-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/40 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-on-surface">
                  1. Select Observed Signs
                </h2>
                {selectedSymptoms.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedSymptoms([])}
                    className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Clear ({selectedSymptoms.length})
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {allSymptoms.map((symptom) => {
                  const checked = selectedSymptoms.includes(symptom);
                  return (
                    <button
                      key={symptom}
                      type="button"
                      onClick={() => toggleSymptom(symptom)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        checked
                          ? "bg-primary-fixed/45 border-primary text-on-primary-fixed font-semibold"
                          : "bg-surface-container-low/60 border-outline-variant/40 text-on-surface hover:bg-surface-container"
                      }`}
                    >
                      <span>{symptom}</span>
                      <span className="material-symbols-outlined text-[20px] shrink-0">
                        {checked ? "check_box" : "check_box_outline_blank"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/40 shadow-sm space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-semibold text-on-surface">
                  2. Attach Field Photo (Optional for Vet/Forum Review)
                </h2>
                {photoPreview && (
                  <button
                    type="button"
                    onClick={resetPhoto}
                    className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-outline-variant rounded-xl p-5 bg-surface-container-low/40 hover:bg-surface-container-low transition-colors cursor-pointer text-center">
                <span className="material-symbols-outlined text-[28px] text-primary mb-1">
                  add_a_photo
                </span>
                <span className="text-sm font-medium text-on-surface">
                  {photoName ? `Attached: ${photoName}` : "Upload leaf or symptom photo"}
                </span>
                <span className="text-xs text-on-surface-variant mt-0.5">
                  JPG or PNG stored locally for reference
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
              {photoPreview && (
                <div className="relative rounded-lg overflow-hidden border border-outline-variant/40 h-40">
                  <img
                    src={photoPreview}
                    alt="Uploaded symptom preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/40 shadow-sm space-y-4">
              <h2 className="font-display text-lg font-semibold text-on-surface">
                Triage Assessment
              </h2>

              {matchedResults.length === 0 ? (
                <div className="p-8 rounded-xl bg-surface-container-low/60 text-center space-y-2">
                  <span className="material-symbols-outlined text-[36px] text-primary">
                    fact_check
                  </span>
                  <div className="font-semibold text-on-surface text-sm">
                    Select one or more symptoms on the left
                  </div>
                  <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
                    Matching BARI/DLS conditions, severity flags, and safe immediate next steps will
                    appear here.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {matchedResults.map(({ rule, hits }) => (
                    <div
                      key={rule.id}
                      className="p-5 rounded-xl bg-surface-container-low/70 border border-outline-variant/50 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-on-surface-variant">
                          {rule.subject} · {hits} matching sign{hits > 1 ? "s" : ""}
                        </span>
                        <span
                          className={`text-xs font-bold inline-flex items-center gap-1 ${
                            rule.severity === "High Risk" ? "text-error" : "text-primary"
                          }`}
                        >
                          <span className="material-symbols-outlined text-[15px]">
                            {rule.severity === "High Risk" ? "warning" : "info"}
                          </span>
                          {rule.severity}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-on-surface">
                        {rule.condition}
                      </h3>

                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        <strong className="text-on-surface">Immediate Action: </strong>
                        {rule.immediateAction}
                      </p>

                      <div className="pt-2 flex flex-wrap gap-3">
                        {rule.linkedGuideId && (
                          <button
                            type="button"
                            onClick={() => openLinkedGuide(rule.linkedGuideId)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary text-on-primary text-xs font-semibold hover:bg-primary-container cursor-pointer"
                          >
                            <span>Open Full Protocol</span>
                            <span className="material-symbols-outlined text-[16px]">
                              arrow_forward
                            </span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onNavigate("find-vet-doctors")}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant text-on-surface text-xs font-semibold hover:bg-surface-container cursor-pointer"
                        >
                          <span>Consult Specialist</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
