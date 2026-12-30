import { useRef, useState } from 'react';
import { CATEGORY_LABELS, DISTRICT_LABELS, UI_COPY } from '../../data/seed/seedData';
import { VALIDATION_LIMITS } from '../../types/forum';

export const AskQuestionCard = ({
  isExpanded,
  onToggleExpand,
  draft,
  onChangeDraft,
  onSubmit,
  isSubmitting,
  isSignedIn,
  onRequireSignIn,
  language,
  cardRef,
  titleInputRef,
}) => {
  const copy = UI_COPY[language];
  const fileInputRef = useRef(null);
  const bodyTextareaRef = useRef(null);
  const [validationError, setValidationError] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const insertSnippet = (snippet) => {
    const textarea = bodyTextareaRef.current;
    if (!textarea) {
      onChangeDraft({ ...draft, body: `${draft.body}${draft.body ? '\n' : ''}${snippet}` });
      return;
    }
    const start = textarea.selectionStart ?? draft.body.length;
    const end = textarea.selectionEnd ?? draft.body.length;
    const nextBody = draft.body.slice(0, start) + snippet + draft.body.slice(end);
    onChangeDraft({ ...draft, body: nextBody });
    setTimeout(() => {
      textarea.focus();
      const pos = start + snippet.length;
      textarea.setSelectionRange(pos, pos);
    }, 0);
  };

  const handleFiles = (files) => {
    if (!files || files.length === 0) return;
    const remainingSlots = VALIDATION_LIMITS.MAX_PHOTOS - draft.photoPreviews.length;
    if (remainingSlots <= 0) {
      setValidationError(`Maximum ${VALIDATION_LIMITS.MAX_PHOTOS} symptom photographs allowed.`);
      return;
    }
    const selected = Array.from(files).slice(0, remainingSlots);
    const nextPhotos = selected.map((file) => ({
      url: URL.createObjectURL(file),
      label: file.name.replace(/\.[^/.]+$/, '').slice(0, 22) || 'Symptom Photo',
    }));
    setValidationError(null);
    onChangeDraft({
      ...draft,
      photoPreviews: [...draft.photoPreviews, ...nextPhotos],
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setValidationError(null);

    const trimmedTitle = draft.title.trim();
    const trimmedBody = draft.body.trim();

    if (trimmedTitle.length < VALIDATION_LIMITS.TITLE_MIN) {
      setValidationError(
        `Please enter at least ${VALIDATION_LIMITS.TITLE_MIN} characters in the question headline.`,
      );
      return;
    }
    if (trimmedTitle.length > VALIDATION_LIMITS.TITLE_MAX) {
      setValidationError(
        `Headline must be ${VALIDATION_LIMITS.TITLE_MAX} characters or fewer.`,
      );
      return;
    }
    if (!draft.category) {
      setValidationError('Please select a category.');
      return;
    }
    if (!draft.district) {
      setValidationError('Please select your Upazila/District.');
      return;
    }
    if (trimmedBody.length < VALIDATION_LIMITS.BODY_MIN) {
      setValidationError(
        `Please provide at least ${VALIDATION_LIMITS.BODY_MIN} characters of clinical or crop observation.`,
      );
      return;
    }

    if (!isSignedIn) {
      onRequireSignIn();
      return;
    }

    const ok = await onSubmit(draft);
    if (ok) {
      setValidationError(null);
    }
  };

  return (
    <div
      ref={cardRef}
      id="ask-question-card"
      className="bg-surface-container-lowest rounded-xl shadow-md overflow-hidden transition-all duration-200 scroll-mt-24"
    >
      {/* Collapsible Header */}
      <button
        type="button"
        onClick={onToggleExpand}
        aria-expanded={isExpanded}
        className="w-full p-6 bg-surface-container-high/40 flex items-center justify-between text-left hover:bg-surface-container-high/60 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed shrink-0">
            <span className="material-symbols-outlined text-[22px]">contact_support</span>
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold text-on-surface">
              {copy.formHeader}
            </h3>
            <p className="text-sm text-on-surface-variant">{copy.formSubheader}</p>
          </div>
        </div>
        <span
          className={`material-symbols-outlined text-on-surface-variant transition-transform duration-200 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        >
          expand_more
        </span>
      </button>

      {/* Form Body */}
      {isExpanded && (
        <form onSubmit={handleFormSubmit} className="p-6 flex flex-col gap-4">
          {validationError && (
            <div className="p-3 rounded-lg bg-error-container text-on-error-container text-sm font-medium flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">warning</span>
              <span>{validationError}</span>
            </div>
          )}

          <div>
            <label
              htmlFor="question-title"
              className="block text-sm font-semibold text-on-surface mb-1.5"
            >
              What is the issue with your animal or crop? <span className="text-error">*</span>
            </label>
            <input
              ref={titleInputRef}
              id="question-title"
              type="text"
              maxLength={VALIDATION_LIMITS.TITLE_MAX}
              value={draft.title}
              onChange={(e) => onChangeDraft({ ...draft, title: e.target.value })}
              placeholder="e.g., Dairy cow swollen quarter & high fever; Rooftop lemon dropping young fruits"
              className="w-full px-4 py-2.5 rounded-lg bg-surface text-on-surface placeholder:text-outline text-base focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="question-category"
                className="block text-sm font-semibold text-on-surface mb-1.5"
              >
                Category <span className="text-error">*</span>
              </label>
              <div className="relative">
                <select
                  id="question-category"
                  value={draft.category}
                  onChange={(e) => onChangeDraft({ ...draft, category: e.target.value })}
                  className="w-full appearance-none px-4 py-2.5 rounded-lg bg-surface text-on-surface text-base focus:outline-none focus:ring-2 focus:ring-primary/40"
                >
                  <option value="" disabled>
                    Select category...
                  </option>
                  {Object.keys(CATEGORY_LABELS).map((key) => (
                    <option key={key} value={key}>
                      {CATEGORY_LABELS[key]}
                    </option>
                  ))}
                </select>
                <span className="material-symbols-outlined absolute right-3 top-3 pointer-events-none text-on-surface-variant text-[20px]">
                  arrow_drop_down
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="question-district"
                className="block text-sm font-semibold text-on-surface mb-1.5"
              >
                District (Bangladesh) <span className="text-error">*</span>
              </label>
              <div className="relative">
                <select
                  id="question-district"
                  value={draft.district}
                  onChange={(e) => onChangeDraft({ ...draft, district: e.target.value })}
                  className="w-full appearance-none px-4 py-2.5 rounded-lg bg-surface text-on-surface text-base focus:outline-none focus:ring-2 focus:ring-primary/40"
                >
                  <option value="" disabled>
                    Select Upazila/District...
                  </option>
                  {Object.keys(DISTRICT_LABELS).map((key) => (
                    <option key={key} value={key}>
                      {DISTRICT_LABELS[key]}
                    </option>
                  ))}
                </select>
                <span className="material-symbols-outlined absolute right-3 top-3 pointer-events-none text-on-surface-variant text-[20px]">
                  location_on
                </span>
              </div>
            </div>
          </div>

          {/* Description + Formatting Toolbar */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <label
                htmlFor="question-body"
                className="text-sm font-semibold text-on-surface"
              >
                Detailed Clinical / Growth Observation <span className="text-error">*</span>
              </label>
              <span className="text-outline text-xs font-medium">
                Minimum 40 words for fast vet response ({draft.body.length}/{VALIDATION_LIMITS.BODY_MAX})
              </span>
            </div>

            <div className="rounded-lg bg-surface p-2 flex flex-wrap items-center gap-1 mb-2 text-on-surface-variant">
              <button
                type="button"
                title="Bold emphasis"
                onClick={() => insertSnippet('**important observation** ')}
                className="p-1.5 rounded hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">format_bold</span>
              </button>
              <button
                type="button"
                title="Italic note"
                onClick={() => insertSnippet('_detail_ ')}
                className="p-1.5 rounded hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">format_italic</span>
              </button>
              <button
                type="button"
                title="Symptom bullet"
                onClick={() => insertSnippet('\n- Symptom: ')}
                className="p-1.5 rounded hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">format_list_bulleted</span>
              </button>
              <button
                type="button"
                title="Insert Vital Temperature Template"
                onClick={() => insertSnippet('Body Temperature: __°F | Appetite: ')}
                className="p-1.5 rounded hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">device_thermostat</span>
              </button>
              <button
                type="button"
                title="Insert Prior Treatment Template"
                onClick={() => insertSnippet('Prior medicine/spray given: ')}
                className="p-1.5 rounded hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">prescriptions</span>
              </button>
              <span className="w-px h-5 bg-outline-variant mx-1" />
              <span className="text-xs text-outline">
                Tip: Specify days since onset &amp; diet changes
              </span>
            </div>

            <textarea
              ref={bodyTextareaRef}
              id="question-body"
              rows={4}
              maxLength={VALIDATION_LIMITS.BODY_MAX}
              value={draft.body}
              onChange={(e) => onChangeDraft({ ...draft, body: e.target.value })}
              placeholder="Detail symptoms: animal body temperature, heart/rumen rate, discharge color, plant leaf spots, soil moisture, fertilizer used, etc..."
              className="w-full px-4 py-2.5 rounded-lg bg-surface text-on-surface placeholder:text-outline text-base focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          {/* Symptom Photographs Dropzone */}
          <div>
            <label className="block text-sm font-semibold text-on-surface mb-1.5">
              Symptom Photographs (Clear natural daylight photos yield 4x faster diagnosis)
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />
            <div
              role="button"
              tabIndex={0}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFiles(e.dataTransfer.files);
              }}
              className={`p-6 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer transition-colors group ${
                isDragging
                  ? 'bg-primary-fixed/30 ring-2 ring-primary'
                  : 'bg-surface hover:bg-surface-container'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-primary-fixed/50 flex items-center justify-center text-primary group-hover:scale-105 transition-transform mb-2">
                <span className="material-symbols-outlined text-[28px]">cloud_upload</span>
              </div>
              <p className="font-display text-sm font-semibold text-on-surface">
                Drag &amp; drop photos of leaf, pest, or animal symptoms
              </p>
              <p className="text-xs text-on-surface-variant mt-0.5">
                Click to select daylight images (JPG, PNG, WebP up to 12MB each)
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold text-on-surface-variant">
                <span>Macro Leaf Spot</span>
                <span aria-hidden="true">·</span>
                <span>Animal Eyes / Udder</span>
                <span aria-hidden="true">·</span>
                <span>Feces / Soil Texture</span>
              </div>
            </div>

            {draft.photoPreviews.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-3">
                {draft.photoPreviews.map((photo, idx) => (
                  <div
                    key={`${photo.label}-${idx}`}
                    className="relative rounded-lg overflow-hidden h-24 bg-surface-container group"
                  >
                    <img
                      src={photo.url}
                      alt={photo.label}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onChangeDraft({
                          ...draft,
                          photoPreviews: draft.photoPreviews.filter((_, i) => i !== idx),
                        })
                      }
                      aria-label={`Remove ${photo.label}`}
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-on-background/80 text-surface flex items-center justify-center hover:bg-error transition-colors"
                    >
                      <span className="material-symbols-outlined text-[14px]">close</span>
                    </button>
                    <span className="absolute bottom-1 left-1 right-1 truncate px-1.5 py-0.5 rounded bg-on-background/70 text-surface text-[10px]">
                      {photo.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Priority Checkbox */}
          <div className="p-4 rounded-lg bg-secondary-fixed/30 flex items-start gap-3">
            <input
              id="urgent-review-checkbox"
              type="checkbox"
              checked={draft.isUrgent}
              onChange={(e) => onChangeDraft({ ...draft, isUrgent: e.target.checked })}
              className="mt-1 w-4 h-4 rounded accent-secondary cursor-pointer"
            />
            <label htmlFor="urgent-review-checkbox" className="cursor-pointer">
              <span className="block text-sm font-semibold text-on-secondary-fixed-variant">
                Request urgent review from verified DVM Veterinary Doctor
              </span>
              <span className="block text-xs text-on-surface-variant mt-0.5">
                Flags the ticket for on-call livestock specialists in Sirajganj, Mymensingh &amp;
                Bogura. Emergency triage response prioritized.
              </span>
            </label>
          </div>

          {/* Submit Buttons */}
          <div className="flex items-center justify-between gap-3 pt-2">
            {!isSignedIn ? (
              <span className="text-xs text-on-surface-variant">
                Posting requires a quick account sign-in so vets can follow up.
              </span>
            ) : (
              <span className="text-xs text-primary font-medium">
                Ready to publish to 64-district feed
              </span>
            )}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onToggleExpand}
                className="px-4 py-2.5 rounded-lg bg-surface text-on-surface hover:bg-surface-container text-sm font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-lg bg-primary-container text-on-primary hover:bg-primary disabled:opacity-60 text-sm font-semibold shadow-sm transition-all whitespace-nowrap"
              >
                {isSubmitting
                  ? 'Publishing...'
                  : isSignedIn
                    ? 'Post to Community'
                    : 'Sign in & Post'}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
