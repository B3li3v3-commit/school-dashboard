export default function StatCard({ title, value, icon }) {
  return (
    <div className="bg-sky-200 shadow rounded-xl p-6 flex items-center hover:shadow-lg transition">
      <div className="text-3xl bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center">
        {icon}
      </div>
      <div className="ml-4">
        <p className="text-sm text-gray-500">{title}</p>
        <h2 className="text-xl font-semibold text-gray-800">{value}</h2>
      </div>
    </div>
  );
}
