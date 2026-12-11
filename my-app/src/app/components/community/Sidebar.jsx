import { EXPERT_LEADERBOARD } from '../../data/seed/seedData';
import { SafeImage } from './SafeImage';

export const Sidebar = ({
  onOpenLeaderboard,
  onOpenCharter,
  onOpenHelpline,
  onFilterByExpertName,
}) => {
  const topFour = EXPERT_LEADERBOARD.slice(0, 4);

  return (
    <aside className="lg:col-span-4 flex flex-col gap-6 w-full">
      {/* Live Platform Impact Metric Widget */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-on-surface">
            Forum Resolution Rate
          </h3>
          <span className="material-symbols-outlined text-primary text-[22px]">insights</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-lg bg-primary-fixed/30 flex flex-col">
            <span className="font-display font-tabular text-2xl sm:text-3xl text-primary font-bold">
              14,200+
            </span>
            <span className="text-xs font-medium text-on-surface-variant mt-0.5">
              Solved Clinical Questions
            </span>
          </div>
          <div className="p-4 rounded-lg bg-secondary-fixed/40 flex flex-col">
            <span className="font-display font-tabular text-2xl sm:text-3xl text-secondary font-bold">
              92%
            </span>
            <span className="text-xs font-medium text-on-secondary-fixed-variant mt-0.5">
              Replied in &lt;30 Mins
            </span>
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <div className="flex justify-between text-xs font-semibold text-on-surface-variant">
            <span>Weekly Medical Triage Accuracy</span>
            <span className="font-tabular font-bold text-primary">98.4%</span>
          </div>
          <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
            <div className="h-full bg-primary rounded-full w-[98.4%]" />
          </div>
          <div className="flex items-center justify-between text-[11px] font-tabular text-outline pt-1">
            <span>Active DLS Officers: 184</span>
            <span>DAE Field Agents: 312</span>
          </div>
        </div>
      </div>

      {/* Expert Leaderboard */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-on-surface">Expert Leaderboard</h3>
            <p className="text-xs text-on-surface-variant">Top contributors this month</p>
          </div>
          <span className="text-xs font-semibold text-on-surface-variant">Monthly</span>
        </div>

        <div className="space-y-3.5">
          {topFour.map((expert) => (
            <button
              key={expert.name}
              type="button"
              onClick={() => onFilterByExpertName(expert.name)}
              className="w-full flex items-center justify-between gap-2 text-left rounded-lg p-1.5 -mx-1.5 hover:bg-surface-container-low transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="relative shrink-0">
                  <SafeImage
                    src={expert.avatarUrl}
                    alt={expert.name}
                    className="w-10 h-10 rounded-full object-cover"
                    fallbackIcon="person"
                  />
                  <span
                    className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full text-[10px] font-tabular font-bold flex items-center justify-center ${
                      expert.rank === 1
                        ? 'bg-secondary text-surface'
                        : expert.rank === 2
                          ? 'bg-outline text-surface'
                          : expert.rank === 3
                            ? 'bg-outline-variant text-on-surface'
                            : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    {expert.rank}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-on-surface">{expert.name}</span>
                    <span
                      className={`material-symbols-outlined text-[14px] ${
                        expert.badgeType === 'vet'
                          ? 'text-primary'
                          : expert.badgeType === 'agronomist'
                            ? 'text-tertiary-container'
                            : 'text-tertiary'
                      }`}
                    >
                      {expert.badgeType === 'vet'
                        ? 'verified'
                        : expert.badgeType === 'agronomist'
                          ? 'psychology'
                          : 'potted_plant'}
                    </span>
                  </div>
                  <span className="text-[11px] text-on-surface-variant">{expert.role}</span>
                </div>
              </div>

              <span
                className={`px-2 py-1 rounded font-tabular text-xs font-bold shrink-0 ${
                  expert.rank === 1
                    ? 'bg-primary-fixed/40 text-primary'
                    : 'bg-surface-container text-on-surface'
                }`}
              >
                +{expert.points.toLocaleString()} pts
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenLeaderboard}
          className="inline-flex items-center justify-center gap-1 pt-1 text-primary hover:text-tertiary font-semibold text-xs transition-colors"
        >
          <span>View Full District Leaderboard</span>
          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
        </button>
      </div>

      {/* Community Safety Protocol */}
      <div className="bg-surface-container-low rounded-xl border border-outline-variant/40 p-6 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">policy</span>
          <h4 className="font-display text-base font-bold text-on-surface">
            Community Safety Protocol
          </h4>
        </div>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          NatureCare enforces zero tolerance for unlicensed antibiotic misuse or hazardous unverified
          chemicals:
        </p>
        <ul className="space-y-2 text-xs text-on-surface-variant pt-1">
          <li className="flex items-start gap-2">
            <span className="material-symbols-outlined text-[16px] text-primary shrink-0 mt-0.5">
              check_circle
            </span>
            <span>
              <strong className="text-on-surface">Clear Evidence:</strong> Upload clear photos under
              daylight. Blur obscures pathology.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="material-symbols-outlined text-[16px] text-primary shrink-0 mt-0.5">
              check_circle
            </span>
            <span>
              <strong className="text-on-surface">Respectful Discourse:</strong> Encourage beginner
              homesteaders and traditional farmers equally.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="material-symbols-outlined text-[16px] text-error shrink-0 mt-0.5">
              warning
            </span>
            <span>
              <strong className="text-on-surface">Severe Distress:</strong> Always dispatch local
              Upazila vet for downer cows, bloat, or anthrax suspicions.
            </span>
          </li>
        </ul>
        <div className="pt-1">
          <button
            type="button"
            onClick={onOpenCharter}
            className="text-primary hover:underline text-xs font-semibold"
          >
            Read Community Charter &gt;
          </button>
        </div>
      </div>

      {/* Direct Emergency Vet Helpline Card */}
      <div className="bg-secondary-fixed text-on-secondary-fixed rounded-xl p-6 flex flex-col gap-3 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
            Toll-Free SOS · 24/7
          </span>
          <span className="material-symbols-outlined text-[24px] text-secondary">call</span>
        </div>
        <div>
          <h4 className="font-display text-lg font-bold">16123 Livestock Line</h4>
          <p className="text-xs text-on-secondary-fixed-variant mt-0.5 leading-relaxed">
            Bangladesh National Krishi &amp; Veterinary Emergency Call Center.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenHelpline}
          className="inline-flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-on-secondary-fixed text-surface text-sm font-semibold hover:bg-on-secondary-fixed-variant transition-colors shadow-sm"
        >
          <span className="material-symbols-outlined text-[18px]">phone_in_talk</span>
          <span>Dial 16123 Now</span>
        </button>
      </div>
    </aside>
  );
};
