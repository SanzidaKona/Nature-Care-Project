"use client";
import { useEffect, useState } from 'react';

export const AskQuestionModal = ({
  isOpen,
  onClose,
  defaultDomain = 'plant',
  defaultTarget = '',
  defaultTitle = '',
  onSubmitQuestion,
}) => {
  const [author, setAuthor] = useState('Farmer Rafiq');
  const [location, setLocation] = useState('Shibganj, Bogura');
  const [domain, setDomain] = useState(defaultDomain);
  const [targetName, setTargetName] = useState(defaultTarget);
  const [title, setTitle] = useState(defaultTitle);
  const [body, setBody] = useState('');

  useEffect(() => {
    if (isOpen) {
      setDomain(defaultDomain);
      setTargetName(defaultTarget);
      setTitle(defaultTitle);
    }
  }, [isOpen, defaultDomain, defaultTarget, defaultTitle]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    onSubmitQuestion({
      author: author.trim() || 'Farmer Member',
      location: location.trim() || 'Bangladesh',
      domain,
      targetName: targetName.trim() || (domain === 'plant' ? 'Field Crop' : 'Livestock Herd'),
      title: title.trim(),
      body: body.trim(),
    });
    setBody('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ask-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-surface-container-low border-b border-surface-container flex items-center justify-between">
          <div>
            <h2 id="ask-modal-title" className="font-display text-xl font-bold text-on-surface">
              Ask Agro-Veterinary Question
            </h2>
            <p className="text-xs text-on-surface-variant">
              Routed to verified DLS Veterinary Surgeons &amp; BARI/DAE Agronomists
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant cursor-pointer"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">Your Name</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">
                Upazila / District
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">Domain</label>
              <select
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
              >
                <option value="plant">Plant &amp; Crops</option>
                <option value="animal">Animal &amp; Livestock</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">
                Crop or Animal Species
              </label>
              <input
                type="text"
                value={targetName}
                onChange={(e) => setTargetName(e.target.value)}
                placeholder="e.g. Potato (Asterix) or Dairy Cow"
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1">
              Symptom Summary Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Describe the primary symptom you observed..."
              className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1">
              Field Observations &amp; Timeline
            </label>
            <textarea
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
              placeholder="Include onset day, weather/fog conditions, temperature, or previous sprays/vaccines..."
              className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary cursor-pointer"
            >
              Publish to Forum
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
