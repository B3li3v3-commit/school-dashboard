export default function AssessmentCard({ name, firstTest, secondTest, exam }) {
  return (
    <div className="bg-white shadow rounded-lg p-4 flex justify-between items-center hover:shadow-lg transition">
      <div>
        <h2 className="text-lg font-semibold text-textPrimary">{name}</h2>
        <p className="text-sm text-gray-500">Student Performance</p>
      </div>
      <div className="flex space-x-6">
        <div className="text-center">
          <p className="text-xs text-gray-500">1st Test</p>
          <p className="text-lg font-semibold text-info">{firstTest}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500">2nd Test</p>
          <p className="text-lg font-semibold text-success">{secondTest}</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500">Exam</p>
          <p className="text-lg font-semibold text-accent">{exam}</p>
        </div>
      </div>
    </div>
  );
}
