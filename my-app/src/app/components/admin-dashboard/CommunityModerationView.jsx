"use client";
import { useState } from 'react';
import { MaterialIcon } from './MaterialIcon';

const CATEGORIES = [
  { id: 'all', label: 'All Categories' },
  { id: 'poultry', label: 'Poultry' },
  { id: 'crop', label: 'Crops & Rooftop' },
  { id: 'cattle', label: 'Livestock' },
  { id: 'aquaculture', label: 'Aquaculture' },
];

function getSeverityBadgeClass(severity) {
  if (severity === 'level3') return 'bg-error text-on-error';
  if (severity === 'toxicity') return 'bg-secondary text-on-secondary';
  return 'bg-tertiary text-on-tertiary';
}

export function CommunityModerationView({ posts = [], onModeratePost = () => {} }) {
  const [categoryFilter, setCategoryFilter] = useState('all');

  const safePosts = Array.isArray(posts) ? posts : [];
  const filtered =
    categoryFilter === 'all'
      ? safePosts
      : safePosts.filter((p) => p.category === categoryFilter);

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-outline-variant/25">
          <div>
            <h1 className="font-display text-2xl font-bold text-on-surface">
              Community Q&amp;A &amp; Biosecurity Moderation Hub
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Review AI-flagged farmer queries for avian influenza, livestock epidemics, and hazardous pesticide dosing.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 bg-surface-container rounded-lg p-1 self-start">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  categoryFilter === cat.id
                    ? 'bg-surface-container-lowest text-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-6 py-12 text-center rounded-xl bg-surface-container-low">
            <p className="text-sm font-semibold text-on-surface-variant">
              No flagged posts found in this category.
            </p>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filtered.map((post) => {
              const isLevel3 = post.severity === 'level3';
              const isToxicity = post.severity === 'toxicity';

              return (
                <div
                  key={post.id}
                  className="p-5 rounded-xl bg-surface-container-low flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs font-semibold uppercase ${getSeverityBadgeClass(
                            post.severity,
                          )}`}
                        >
                          {post.severityLabel || post.severity}
                        </span>
                        <span className="text-xs font-semibold text-on-surface-variant font-data-tabular">
                          {post.postCode}
                        </span>
                        {post.status && post.status !== 'flagged' && (
                          <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-semibold">
                            Resolved: {String(post.status).replaceAll('_', ' ')}
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-data-tabular text-on-surface-variant">
                        {post.timeAgo}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-on-surface mt-3">{post.title}</h3>
                    <p className="text-sm text-on-surface-variant mt-1.5 leading-relaxed">
                      {post.bodyBengali}
                    </p>

                    <div className="mt-4 p-3 rounded-lg bg-surface-container-lowest flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                            isLevel3
                              ? 'bg-error-container/40 text-error'
                              : 'bg-secondary-fixed text-on-secondary-fixed-variant'
                          }`}
                        >
                          <MaterialIcon
                            name={isLevel3 ? 'coronavirus' : 'science'}
                            className="text-[20px]"
                          />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-on-surface">{post.flagTitle}</div>
                          <div
                            className={`text-xs font-semibold ${
                              isLevel3 ? 'text-error' : 'text-secondary'
                            }`}
                          >
                            {post.flagSubtitle}
                          </div>
                        </div>
                      </div>
                      <div className="text-xs font-semibold text-on-surface-variant flex items-center gap-1 shrink-0">
                        <MaterialIcon name="location_on" className="text-[16px] text-tertiary" />
                        <span>{post.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-outline-variant/20 flex flex-wrap items-center gap-2">
                    {isToxicity ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onModeratePost(post, 'hidden')}
                          className="px-3 py-1.5 bg-secondary-container text-on-secondary-container text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <MaterialIcon name="visibility_off" className="text-[16px]" />
                          <span>Hide &amp; Warn</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onModeratePost(post, 'routed_dae')}
                          className="px-3 py-1.5 bg-surface-container text-on-surface text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <MaterialIcon name="route" className="text-[16px]" />
                          <span>Route to DAE</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onModeratePost(post, 'replaced_organic')}
                          className="text-primary hover:underline text-xs font-semibold ml-auto cursor-pointer"
                        >
                          Replace With Organic Guide
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => onModeratePost(post, 'escalated')}
                          className="px-3 py-1.5 bg-error text-on-error text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <MaterialIcon name="notification_important" className="text-[16px]" />
                          <span>Escalate DLS Officer</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onModeratePost(post, 'notified')}
                          className="px-3 py-1.5 bg-surface-container text-on-surface text-xs font-semibold rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <MaterialIcon name="sensors" className="text-[16px]" />
                          <span>Notify District Surveillance</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onModeratePost(post, 'approved_quarantine')}
                          className="text-on-surface-variant hover:text-on-surface underline text-xs font-semibold ml-auto cursor-pointer"
                        >
                          Allow Under Quarantine Warning
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}