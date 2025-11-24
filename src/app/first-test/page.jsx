import SectionHeader from "@/components/SectionHeader";
import AssessmentCard from "@/components/AssessmentCard";

export default function FirstTestPage() {
  const scores = [
    { name: "John Doe", firstTest: 18, secondTest: "-", exam: "-" },
    { name: "Mary Ann", firstTest: 15, secondTest: "-", exam: "-" },
    { name: "Peter Jones", firstTest: 20, secondTest: "-", exam: "-" },
  ];

  return (
    <div className="bg-gradient-to-br from-green-50 to-white p-6 rounded-2xl">
      <SectionHeader title="1st Test Assessment" subtitle="Scores for the first test" />
      <div className="space-y-4">
        {scores.map((s, i) => (
          <AssessmentCard key={i} {...s} />
        ))}
      </div>
    </div>
  );
}
