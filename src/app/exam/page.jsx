import SectionHeader from "@/components/SectionHeader";
import AssessmentCard from "@/components/AssessmentCard";

export default function ExamAssessmentPage() {
  const scores = [
    { name: "John Doe", firstTest: "-", secondTest: "-", exam: 78 },
    { name: "Mary Ann", firstTest: "-", secondTest: "-", exam: 65 },
    { name: "Peter Jones", firstTest: "-", secondTest: "-", exam: 90 },
  ];

  return (
    <div className="bg-gradient-to-br from-pink-50 to-white p-6 rounded-2xl">
      <SectionHeader title="Exam Assessment" subtitle="Students’ final exam results" />
      <div className="space-y-4">
        {scores.map((s, i) => (
          <AssessmentCard key={i} {...s} />
        ))}
      </div>
    </div>
  );
}
