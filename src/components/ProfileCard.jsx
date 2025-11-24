export default function ProfileCard({ name, role, image }) {
  return (
    <div className="bg-sky-200ccd rounded-xl shadow-md p-6 flex items-center space-x-4 hover:shadow-lg transition">
      <img
        src={image}
        alt={name}
        className="w-20 h-20 rounded-full object-cover border-4 border-primary"
      />
      <div>
        <h3 className="text-xl font-semibold text-primary">{name}</h3>
        <p className="text-black">{role}</p>
        <button className="mt-3 px-4 py-2 bg-primary text-blue-300 text-sm rounded-md hover:bg-primaryDark transition">
          View Profile
        </button>
      </div>
    </div>
  );
}
