"use client";
import { useEffect, useState } from 'react';

export const AskQuestionModal = ({ open, onClose, onSubmitQuestion }) => {
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('Crops');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!author.trim() || !title.trim() || !body.trim()) {
      setError('Please fill in your name, question title, and symptoms/details.');
      return;
    }
    onSubmitQuestion({
      author: author.trim(),
      location: location.trim() || 'Bangladesh',
      category,
      title: title.trim(),
      body: body.trim(),
    });
    setAuthor('');
    setLocation('');
    setTitle('');
    setBody('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="askModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest rounded-2xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-xl border border-outline-variant/50 p-6 md:p-8 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-primary">
              DAE Agronomists &amp; BVC Vet Roster
            </span>
            <h3 id="askModalTitle" className="font-display text-xl font-bold text-on-surface mt-0.5">
              Ask a Digital Plant or Vet Question
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant cursor-pointer"
            aria-label="Close modal"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">
                Your Name *
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Karim Uddin"
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface mb-1">
                District / Upazila
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Bogura · Sherpur"
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="Crops">Field Crops (Paddy, Potato, Wheat)</option>
              <option value="Orchards & Rooftop">Orchards &amp; Rooftop Garden</option>
              <option value="Livestock">Livestock &amp; Dairy (Cattle, Goat)</option>
              <option value="Poultry & Pets">Poultry &amp; Companion Pets</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1">
              Question Summary *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Yellowing spots on Boro paddy leaves after rain"
              className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-on-surface mb-1">
              Observed Symptoms, Crop Age, or Fever/Feed Notes *
            </label>
            <textarea
              rows={4}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Describe leaf color, pest sightings, recent fertilizers, or animal symptoms..."
              className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-error-container text-on-error-container text-xs font-medium">
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-surface-container text-on-surface text-sm font-semibold hover:bg-surface-container-high cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container cursor-pointer"
            >
              Post to Community Forum
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
