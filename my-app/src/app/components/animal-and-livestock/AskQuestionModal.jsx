"use client";
import { useEffect, useState } from 'react';

export function AskQuestionModal({
  open,
  lang,
  onClose,
  onSubmitQuestion,
}) {
  const [category, setCategory] = useState('Cattle');
  const [district, setDistrict] = useState('Sirajganj');
  const [author, setAuthor] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      setError(
        lang === 'bn'
          ? 'অনুগ্রহ করে প্রশ্নের শিরোনাম ও বিস্তারিত বিবরণ লিখুন।'
          : 'Please provide both a question summary and symptom details.'
      );
      return;
    }

    onSubmitQuestion({
      category,
      district: district.trim() || 'Dhaka',
      author: author.trim() || (lang === 'bn' ? 'খামারি সদস্য' : 'Farmer Member'),
      title: title.trim(),
      body: body.trim(),
    });

    setTitle('');
    setBody('');
    setAuthor('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-on-surface/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="askModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-xl border border-outline-variant/50 space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-primary">
              NatureCare Vet &amp; Agronomy Desk
            </p>
            <h2 id="askModalTitle" className="font-display text-xl font-bold text-on-surface mt-0.5">
              {lang === 'bn' ? 'বিশেষজ্ঞের কাছে প্রশ্ন করুন' : 'Ask a Vet or Agronomist'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-error-container text-on-error-container text-xs font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-on-surface-variant">Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="Cattle">Cattle</option>
                <option value="Goat">Goat</option>
                <option value="Poultry">Poultry</option>
                <option value="Fisheries">Fisheries</option>
                <option value="Crops">Crops</option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-on-surface-variant">District</span>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="e.g. Pabna"
                className="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-on-surface-variant">
              Your Name (Optional)
            </span>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g. Md. Rafiqul Islam"
              className="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-on-surface-variant">
              Question Title
            </span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Black Bengal goat refusing feed after rain"
              className="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-on-surface-variant">
              Symptoms, Age &amp; Duration
            </span>
            <textarea
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Describe fever, feed intake, vaccination history, or crop stage..."
              className="w-full px-3.5 py-2 rounded-lg bg-surface-container-low border border-outline-variant/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </label>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg bg-surface-container text-on-surface text-sm font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors cursor-pointer"
            >
              Publish Question
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
