export default function StatCard({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-lg border border-[#e7e0d5]">
      <h2 className="font-body text-sm font-medium text-[#78716c] mb-1">{title}</h2>
      <p className="font-display text-3xl font-bold text-[#1a2e44]">{value}</p>
    </div>
  );
}
