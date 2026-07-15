export default function StatCard({ label, value, tone = "green" }) {
  const tones = {
    green: "bg-green-50 text-agri-green",
    blue: "bg-sky-50 text-agri-blue",
    yellow: "bg-yellow-50 text-yellow-700",
    orange: "bg-orange-50 text-agri-orange"
  };

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-bold text-slate-500">{label}</p>
      <p className={`mt-4 inline-flex rounded-md px-3 py-2 text-3xl font-black ${tones[tone]}`}>{value}</p>
    </div>
  );
}
