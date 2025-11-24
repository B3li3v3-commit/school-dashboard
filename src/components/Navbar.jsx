export default function Navbar() {
  return (
    <div className="w-full bg-sky-100 shadow p-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold text-primary">Believe School Dashboard</h1>
      <div className="flex items-center space-x-4">
        <span className="text-gray-600">👤 Admin</span>
      </div>
    </div>
  );
}
