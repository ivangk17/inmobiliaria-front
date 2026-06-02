export default function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white border border-[#e7e0d5] rounded-xl p-5 flex items-center gap-4">
      <span className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#1f6fa8]/10 flex items-center justify-center">
        {icon ? (
          icon
        ) : (
          <svg className="w-6 h-6 text-[#1f6fa8]" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
        )}
      </span>
      <div>
        <p className="font-display text-2xl font-bold text-[#1c1917] leading-none">{value}</p>
        <p className="font-body text-sm text-[#78716c] mt-1">{title}</p>
      </div>
    </div>
  );
}
