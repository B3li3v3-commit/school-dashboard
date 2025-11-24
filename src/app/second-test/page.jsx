import SectionHeader from "@/components/SectionHeader";
import AssessmentCard from "@/components/AssessmentCard";

export default function SecondTestPage() {
  const scores = [
    { name: "John Doe", firstTest: "-", secondTest: 19, exam: "-" },
    { name: "Mary Ann", firstTest: "-", secondTest: 17, exam: "-" },
    { name: "Peter Jones", firstTest: "-", secondTest: 20, exam: "-" },
  ];

  return (
    <div className="bg-gradient-to-br from-sky-200 to-white p-6 rounded-2xl">
      <SectionHeader title="2nd Test Assessment" subtitle="Scores for the second test" />
      <div className="space-y-4">
        {scores.map((s, i) => (
          <AssessmentCard key={i} {...s} />
        ))}
      </div>
    </div>
  );
}
