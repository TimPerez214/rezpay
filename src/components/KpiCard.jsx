export default function KpiCard({ title, value, status }) {
  const statusColors = {
    healthy:
      "bg-green-900/40 text-green-400 border border-green-800",
    warning:
      "bg-yellow-900/40 text-yellow-400 border border-yellow-800",
    critical:
      "bg-red-900/40 text-red-400 border border-red-800",
  };

  return (
    <div className="bg-[#111827] border border-gray-800 rounded-xl p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-gray-400 text-sm font-medium">
          {title}
        </h3>
        <span
          className={`px-2 py-1 text-xs rounded-full ${
            statusColors[status] || ""
          }`}
        >
          {status}
        </span>
      </div>

      <div className="text-3xl font-semibold text-white">
        {value}
      </div>
    </div>
  );
}