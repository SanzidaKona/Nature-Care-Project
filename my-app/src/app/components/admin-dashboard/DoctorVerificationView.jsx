"use client";
import { useMemo, useState } from 'react';
import { MaterialIcon } from './MaterialIcon';

export function DoctorVerificationView({
  doctors,
  onApproveDoctor,
  onRequestDoctorReview,
  onRejectDoctor,
  onViewCredentials,
  onViewAuditTrail,
  onAddDoctor,
}) {
  const [statusTab, setStatusTab] = useState('all');
  const [districtFilter, setDistrictFilter] = useState('all');
  const [localSearch, setLocalSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const [newName, setNewName] = useState('');
  const [newBvcId, setNewBvcId] = useState('');
  const [newUniversity, setNewUniversity] = useState('BAU Mymensingh');
  const [newSpecialty, setNewSpecialty] = useState('');
  const [newDistrict, setNewDistrict] = useState('Dhaka');
  const [newPhone, setNewPhone] = useState('+880 17');
  const [newExp, setNewExp] = useState(4);

  const districts = useMemo(
    () => Array.from(new Set(doctors.map((d) => d.district))).sort(),
    [doctors]
  );

  const filtered = useMemo(() => {
    const q = localSearch.trim().toLowerCase();
    return doctors.filter((d) => {
      if (statusTab !== 'all' && d.status !== statusTab) return false;
      if (districtFilter !== 'all' && d.district !== districtFilter) return false;
      if (
        q &&
        !d.name.toLowerCase().includes(q) &&
        !d.bvcId.toLowerCase().includes(q) &&
        !d.specialty.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [doctors, statusTab, districtFilter, localSearch]);

  const counts = useMemo(
    () => ({
      all: doctors.length,
      pending: doctors.filter((d) => d.status === 'pending').length,
      review: doctors.filter((d) => d.status === 'review').length,
      approved: doctors.filter((d) => d.status === 'approved').length,
      rejected: doctors.filter((d) => d.status === 'rejected').length,
    }),
    [doctors]
  );

  const handleSubmitNew = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newBvcId.trim() || !newSpecialty.trim()) return;
    onAddDoctor({
      name: newName.trim(),
      bvcId: newBvcId.trim().toUpperCase(),
      university: newUniversity.trim(),
      specialty: newSpecialty.trim(),
      district: newDistrict,
      phone: newPhone.trim(),
      experienceYears: newExp,
    });
    setNewName('');
    setNewBvcId('');
    setNewSpecialty('');
    setShowAddForm(false);
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-outline-variant/25">
          <div>
            <h1 className="font-display text-2xl font-bold text-on-surface">
              Doctor Verification &amp; BVC Licensing Ledger
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              Verify Bangladesh Veterinary Council (BVC) &amp; DAE registrations before provisioning live telehealth desks.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors inline-flex items-center gap-1.5 self-start cursor-pointer"
          >
            <MaterialIcon name={showAddForm ? 'close' : 'person_add'} className="text-[18px]" />
            <span>{showAddForm ? 'Cancel Entry' : 'Register BVC Practitioner'}</span>
          </button>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleSubmitNew}
            className="mt-5 p-5 rounded-xl bg-surface-container-low grid grid-cols-1 md:grid-cols-3 gap-4 border border-outline-variant/30"
          >
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Full Name &amp; Degree</label>
              <input
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Dr. Farhana Yasmin, DVM"
                className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm text-on-surface outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">BVC / DAE License ID</label>
              <input
                required
                value={newBvcId}
                onChange={(e) => setNewBvcId(e.target.value)}
                placeholder="BVC-11420"
                className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm text-on-surface font-data-tabular outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">University</label>
              <select
                value={newUniversity}
                onChange={(e) => setNewUniversity(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm text-on-surface outline-none focus:border-primary"
              >
                <option value="BAU Mymensingh">BAU Mymensingh</option>
                <option value="CVASU Chittagong">CVASU Chittagong</option>
                <option value="SAU Sylhet">SAU Sylhet</option>
                <option value="SAU Dhaka">SAU Dhaka</option>
                <option value="PSTU Patuakhali">PSTU Patuakhali</option>
                <option value="HSTU Dinajpur">HSTU Dinajpur</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Clinical Specialty</label>
              <input
                required
                value={newSpecialty}
                onChange={(e) => setNewSpecialty(e.target.value)}
                placeholder="Dairy Herd Health & Quarantine"
                className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm text-on-surface outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Assigned District</label>
              <input
                required
                value={newDistrict}
                onChange={(e) => setNewDistrict(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm text-on-surface outline-none focus:border-primary"
              />
            </div>
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Years Exp.</label>
                <input
                  type="number"
                  min={1}
                  max={45}
                  value={newExp}
                  onChange={(e) => setNewExp(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm text-on-surface font-data-tabular outline-none focus:border-primary"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary transition-colors cursor-pointer"
              >
                Add to Queue
              </button>
            </div>
          </form>
        )}

        <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 bg-surface-container rounded-lg p-1">
            {[
              { id: 'all', label: `All (${counts.all})` },
              { id: 'pending', label: `Pending (${counts.pending})` },
              { id: 'review', label: `Reviewing (${counts.review})` },
              { id: 'approved', label: `Approved (${counts.approved})` },
              { id: 'rejected', label: `Rejected (${counts.rejected})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusTab(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  statusTab === tab.id
                    ? 'bg-surface-container-lowest text-primary shadow-xs'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              aria-label="Filter by district"
              className="px-3 py-2 rounded-lg bg-surface-container-low text-xs font-semibold text-on-surface border border-outline-variant/30 outline-none"
            >
              <option value="all">All Districts</option>
              {districts.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
            <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-lg border border-outline-variant/30">
              <MaterialIcon name="search" className="text-[16px] text-on-surface-variant" />
              <input
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Filter doctor or BVC..."
                className="bg-transparent text-xs text-on-surface outline-none w-44"
              />
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {filtered.length === 0 ? (
            <div className="p-10 rounded-xl bg-surface-container-low text-center">
              <p className="text-sm text-on-surface-variant">No veterinary applicants match the selected filters.</p>
            </div>
          ) : (
            filtered.map((doc) => (
              <div
                key={doc.id}
                className="p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-colors flex flex-col xl:flex-row xl:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-xl shrink-0 flex items-center justify-center font-display text-lg font-semibold ${
                      doc.avatarTone === 'primary'
                        ? 'bg-primary-container text-on-primary-container'
                        : doc.avatarTone === 'secondary'
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-tertiary-container text-on-tertiary'
                    }`}
                  >
                    {doc.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-on-surface">{doc.name}</h3>
                      <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-semibold font-data-tabular">
                        {doc.bvcId}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface-variant text-xs font-semibold">
                        {doc.university}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${
                          doc.status === 'approved'
                            ? 'bg-primary-fixed text-on-primary-fixed'
                            : doc.status === 'rejected'
                              ? 'bg-error-container text-on-error-container'
                              : doc.status === 'review'
                                ? 'bg-secondary-fixed text-on-secondary-fixed-variant'
                                : 'bg-surface-container-high text-on-surface'
                        }`}
                      >
                        {doc.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-sm text-on-surface-variant">
                      <span className="flex items-center gap-1">
                        <MaterialIcon name={doc.specialtyIcon} className="text-[16px] text-primary" />
                        <span>{doc.specialty}</span>
                      </span>
                      <span className="text-xs font-medium">
                        {doc.district} · {doc.experienceYears} yrs exp · {doc.phone}
                      </span>
                    </div>
                    <div className="text-xs text-on-surface-variant mt-1">
                      Submitted {doc.submittedAt} · {doc.metaDetail}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {doc.status !== 'approved' && (
                    <button
                      type="button"
                      onClick={() => onApproveDoctor(doc)}
                      className="px-3.5 py-1.5 bg-primary-container text-on-primary text-xs font-semibold rounded-lg hover:bg-primary transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <MaterialIcon name="check_circle" className="text-[16px]" />
                      <span>Approve BVC</span>
                    </button>
                  )}
                  {doc.status === 'pending' && (
                    <button
                      type="button"
                      onClick={() => onRequestDoctorReview(doc)}
                      className="px-3 py-1.5 bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <MaterialIcon name="quick_reference" className="text-[16px]" />
                      <span>Request Inspection</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onViewCredentials(doc)}
                    className="px-3 py-1.5 bg-surface-container-lowest hover:bg-surface-container-high text-on-surface text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <MaterialIcon name="visibility" className="text-[16px]" />
                    <span>Credentials</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onViewAuditTrail(doc)}
                    className="px-3 py-1.5 bg-surface-container-lowest hover:bg-surface-container-high text-on-surface text-xs font-semibold rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <MaterialIcon name="history_edu" className="text-[16px]" />
                    <span>Audit ({doc.auditTrail.length})</span>
                  </button>
                  {doc.status === 'pending' && (
                    <button
                      type="button"
                      onClick={() => onRejectDoctor(doc)}
                      title="Reject Application"
                      className="p-1.5 text-error hover:bg-error-container/40 rounded-lg transition-colors cursor-pointer"
                    >
                      <MaterialIcon name="cancel" className="text-[20px]" />
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
