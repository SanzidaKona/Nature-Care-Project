"use client";
import { useState } from 'react';
import { MaterialIcon } from './MaterialIcon';

export function PathologyRecordsView({ records, onUpdateStatus }) {
  const [speciesFilter, setSpeciesFilter] = useState('All');
  const [selectedRecord, setSelectedRecord] = useState(records[0] || null);

  const filtered = records.filter((r) => (speciesFilter === 'All' ? true : r.speciesCategory === speciesFilter));

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-outline-variant/25">
          <div>
            <h1 className="font-display text-2xl font-bold text-on-surface">
              Disease &amp; Pathology Diagnostic Registry
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              AI Vision leaf, gill, and livestock lesion classifications synced with CDIL &amp; DAE pathology laboratories.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 bg-surface-container rounded-lg p-1 self-start">
            {['All', 'Livestock', 'Poultry', 'Crop', 'Aquaculture'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSpeciesFilter(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  speciesFilter === cat
                    ? 'bg-surface-container-lowest text-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className="xl:col-span-8 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/30 text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  <th className="py-3 pr-4">Scan ID</th>
                  <th className="py-3 pr-4">Specimen &amp; Pathogen</th>
                  <th className="py-3 pr-4">Location</th>
                  <th className="py-3 pr-4">AI Conf.</th>
                  <th className="py-3 pr-4">Lab Status</th>
                  <th className="py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/20 text-sm">
                {filtered.map((rec) => (
                  <tr
                    key={rec.id}
                    onClick={() => setSelectedRecord(rec)}
                    className={`cursor-pointer transition-colors ${
                      selectedRecord?.id === rec.id ? 'bg-surface-container' : 'hover:bg-surface-container-low'
                    }`}
                  >
                    <td className="py-3.5 pr-4 font-data-tabular font-semibold text-primary whitespace-nowrap">
                      {rec.scanCode}
                    </td>
                    <td className="py-3.5 pr-4">
                      <div className="font-semibold text-on-surface">{rec.detectedPathogen}</div>
                      <div className="text-xs text-on-surface-variant">
                        {rec.speciesCategory} · {rec.specimen}
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-on-surface-variant whitespace-nowrap">
                      {rec.upazila}, {rec.district}
                    </td>
                    <td className="py-3.5 pr-4 font-data-tabular font-semibold whitespace-nowrap">
                      <span className={rec.aiConfidence >= 95 ? 'text-error' : 'text-primary'}>
                        {rec.aiConfidence.toFixed(1)}%
                      </span>
                    </td>
                    <td className="py-3.5 pr-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                          rec.labStatus === 'Containment Active'
                            ? 'bg-error-container text-on-error-container'
                            : rec.labStatus === 'Confirmed'
                              ? 'bg-primary-fixed text-on-primary-fixed'
                              : 'bg-secondary-fixed text-on-secondary-fixed-variant'
                        }`}
                      >
                        {rec.labStatus}
                      </span>
                    </td>
                    <td className="py-3.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedRecord(rec);
                        }}
                        className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="xl:col-span-4 bg-surface-container-low rounded-xl p-5 flex flex-col justify-between">
            {selectedRecord ? (
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-data-tabular text-xs font-semibold text-primary">
                    {selectedRecord.scanCode}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                      selectedRecord.severity === 'Critical'
                        ? 'bg-error text-on-error'
                        : selectedRecord.severity === 'Moderate'
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-primary text-on-primary'
                    }`}
                  >
                    {selectedRecord.severity} Priority
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-on-surface mt-2">
                  {selectedRecord.detectedPathogen}
                </h3>
                <p className="text-xs text-on-surface-variant mt-1">
                  {selectedRecord.specimen} · Reported by {selectedRecord.reportedBy}
                </p>

                <div className="mt-4 p-3 rounded-lg bg-surface-container-lowest space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">AI Vision Confidence</span>
                    <span className="font-data-tabular font-semibold text-on-surface">
                      {selectedRecord.aiConfidence}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                    <div
                      className="h-full bg-primary-container rounded-full"
                      style={{ width: `${selectedRecord.aiConfidence}%` }}
                    />
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-on-surface-variant">Location</span>
                    <span className="font-semibold text-on-surface">
                      {selectedRecord.upazila}, {selectedRecord.district}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">Logged</span>
                    <span className="font-data-tabular text-on-surface">{selectedRecord.timestamp}</span>
                  </div>
                </div>

                <div className="mt-4">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Recommended Field Protocol
                  </h4>
                  <p className="text-sm text-on-surface leading-relaxed bg-surface-container-lowest p-3 rounded-lg">
                    {selectedRecord.recommendedProtocol}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateStatus(selectedRecord.id, 'Confirmed')}
                    className="flex-1 px-3 py-2 rounded-lg bg-primary-container text-on-primary text-xs font-semibold hover:bg-primary transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <MaterialIcon name="fact_check" className="text-[16px]" />
                    <span>Confirm Lab</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateStatus(selectedRecord.id, 'Containment Active')}
                    className="flex-1 px-3 py-2 rounded-lg bg-error text-on-error text-xs font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <MaterialIcon name="shield" className="text-[16px]" />
                    <span>Activate Quarantine</span>
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-on-surface-variant">Select a pathology record to inspect details.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
