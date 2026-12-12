"use client";
import { useMemo, useState } from 'react';
import { MaterialIcon } from './MaterialIcon';

export function FarmerRegistryView({ farmers, onToggleDlsVerification, onAddFarmer }) {
  const [search, setSearch] = useState('');
  const [farmTypeFilter, setFarmTypeFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);

  const [name, setName] = useState('');
  const [district, setDistrict] = useState('Sirajganj');
  const [upazila, setUpazila] = useState('');
  const [farmType, setFarmType] = useState('Dairy & Cattle');
  const [herdOrAcreage, setHerdOrAcreage] = useState('');
  const [phone, setPhone] = useState('+880 17');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return farmers.filter((f) => {
      if (farmTypeFilter !== 'All' && f.farmType !== farmTypeFilter) return false;
      if (
        q &&
        !f.name.toLowerCase().includes(q) &&
        !f.farmerCode.toLowerCase().includes(q) &&
        !f.district.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [farmers, search, farmTypeFilter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !upazila.trim() || !herdOrAcreage.trim()) return;
    onAddFarmer({
      name: name.trim(),
      district: district.trim(),
      upazila: upazila.trim(),
      farmType,
      herdOrAcreage: herdOrAcreage.trim(),
      phone: phone.trim(),
      verifiedDls: true,
      subsidyReceivedBdt: 0,
    });
    setName('');
    setUpazila('');
    setHerdOrAcreage('');
    setShowAdd(false);
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-outline-variant/25">
          <div>
            <h1 className="font-display text-2xl font-bold text-on-surface">
              Farmer &amp; Agro-Grower National Registry
            </h1>
            <p className="text-sm text-on-surface-variant mt-1">
              DLS-linked grower profiles, herd/acreage telemetry, and Govt Agro Fund telehealth subsidy tracking.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAdd((p) => !p)}
            className="px-4 py-2 rounded-lg bg-primary text-on-primary text-sm font-semibold hover:bg-primary-container transition-colors inline-flex items-center gap-1.5 self-start cursor-pointer"
          >
            <MaterialIcon name={showAdd ? 'close' : 'person_add'} className="text-[18px]" />
            <span>{showAdd ? 'Cancel' : 'Register Farmer / Grower'}</span>
          </button>
        </div>

        {showAdd && (
          <form
            onSubmit={handleSubmit}
            className="mt-5 p-5 rounded-xl bg-surface-container-low grid grid-cols-1 md:grid-cols-3 gap-4 border border-outline-variant/30"
          >
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Farmer Full Name</label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Md. Tariqul Islam"
                className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">District</label>
              <input
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Upazila</label>
              <input
                required
                value={upazila}
                onChange={(e) => setUpazila(e.target.value)}
                placeholder="Ullapara"
                className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Farm Category</label>
              <select
                value={farmType}
                onChange={(e) => setFarmType(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm outline-none focus:border-primary"
              >
                <option value="Dairy & Cattle">Dairy &amp; Cattle</option>
                <option value="Commercial Poultry">Commercial Poultry</option>
                <option value="Crop & Vegetable">Crop &amp; Vegetable</option>
                <option value="Haor Aquaculture">Haor Aquaculture</option>
                <option value="Urban Rooftop">Urban Rooftop</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-on-surface-variant mb-1">Herd Size / Acreage</label>
              <input
                required
                value={herdOrAcreage}
                onChange={(e) => setHerdOrAcreage(e.target.value)}
                placeholder="14 Dairy Cows"
                className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm outline-none focus:border-primary"
              />
            </div>
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <label className="block text-xs font-semibold text-on-surface-variant mb-1">Mobile (BD)</label>
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/50 text-sm font-data-tabular outline-none focus:border-primary"
                />
              </div>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-primary-container text-on-primary text-sm font-semibold hover:bg-primary cursor-pointer"
              >
                Save
              </button>
            </div>
          </form>
        )}

        <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1 bg-surface-container rounded-lg p-1">
            {['All', 'Dairy & Cattle', 'Commercial Poultry', 'Crop & Vegetable', 'Haor Aquaculture', 'Urban Rooftop'].map(
              (type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFarmTypeFilter(type)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    farmTypeFilter === type
                      ? 'bg-surface-container-lowest text-primary shadow-xs'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {type}
                </button>
              )
            )}
          </div>
          <div className="flex items-center gap-1.5 bg-surface-container-low px-3 py-1.5 rounded-lg border border-outline-variant/30">
            <MaterialIcon name="search" className="text-[16px] text-on-surface-variant" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search farmer ID or district..."
              className="bg-transparent text-xs text-on-surface outline-none w-48"
            />
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant/30 text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                <th className="py-3 pr-4">Farmer ID</th>
                <th className="py-3 pr-4">Grower &amp; Upazila</th>
                <th className="py-3 pr-4">Operation &amp; Scale</th>
                <th className="py-3 pr-4">Consultations</th>
                <th className="py-3 pr-4">Subsidy (BDT)</th>
                <th className="py-3 pr-4">DLS KYC</th>
                <th className="py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/20 text-sm">
              {filtered.map((farmer) => (
                <tr key={farmer.id} className="hover:bg-surface-container-low transition-colors">
                  <td className="py-3.5 pr-4 font-data-tabular font-semibold text-primary whitespace-nowrap">
                    {farmer.farmerCode}
                  </td>
                  <td className="py-3.5 pr-4">
                    <div className="font-semibold text-on-surface">{farmer.name}</div>
                    <div className="text-xs text-on-surface-variant">
                      {farmer.upazila}, {farmer.district} · <span className="font-data-tabular">{farmer.phone}</span>
                    </div>
                  </td>
                  <td className="py-3.5 pr-4">
                    <div className="font-medium text-on-surface">{farmer.farmType}</div>
                    <div className="text-xs text-on-surface-variant">{farmer.herdOrAcreage}</div>
                  </td>
                  <td className="py-3.5 pr-4 font-data-tabular font-semibold text-on-surface">
                    {farmer.consultationsCount}
                  </td>
                  <td className="py-3.5 pr-4 font-data-tabular font-semibold text-primary">
                    ৳{farmer.subsidyReceivedBdt.toLocaleString()}
                  </td>
                  <td className="py-3.5 pr-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onToggleDlsVerification(farmer.id)}
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                        farmer.verifiedDls
                          ? 'bg-primary-fixed text-on-primary-fixed hover:bg-primary-fixed-dim'
                          : 'bg-secondary-fixed text-on-secondary-fixed-variant hover:bg-secondary-fixed-dim'
                      }`}
                    >
                      {farmer.verifiedDls ? 'DLS Verified' : 'Verify KYC'}
                    </button>
                  </td>
                  <td className="py-3.5 text-right text-xs text-on-surface-variant whitespace-nowrap">
                    {farmer.lastActive}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
