import StatCard from "@/components/StatCard";
import DataTable from "@/components/DataTable";

export default function Home() {
  const stats = [
    { title: "Students", value: 512, icon: "🎓" },
    { title: "Teachers", value: 45, icon: "🧑‍🏫" },
    { title: "Classes", value: 24, icon: "🏫" },
  ];

  const students = [
    { ID: 1, Name: "Leonard Obila", Grade: "10" },
    { ID: 2, Name: "Faith Nduka", Grade: "11" },
    { ID: 3, Name: "Joe Joseph", Grade: "10" },
    { ID: 4, Name: "Praise Randy", Grade: "11" },
    { ID: 5, Name: "John DoeUzoma Peter", Grade: "10" },
    { ID: 6, Name: "Harrieta Nzemeka", Grade: "11" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      <h2 className="text-lg font-semibold mb-4">Recent Students</h2>
      <DataTable columns={["ID", "Name", "Grade"]} data={students} />
    </div>
  );
}
