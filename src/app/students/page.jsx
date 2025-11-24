import DataTable from "@/components/DataTable";
import ProfileCard from "@/components/ProfileCard";
import SectionHeader from "@/components/SectionHeader";

export default function StudentsPage() {
  const students = [
    { ID: 1, Name: "Tony Johnson", Grade: "10" },
    { ID: 2, Name: "Gibson", Grade: "11" },
    { ID: 3, Name: "Chicken", Grade: "10" },
    { ID: 4, Name: "Kene", Grade: "11" },
    { ID: 5, Name: "Great", Grade: "10" },
    { ID: 6, Name: "Chris", Grade: "11" },
  ];

  return (
    <div className="bg-gradient-to-br from-blue-300 to-gray-400 p-6 rounded-2xl shadow-inner">
      <SectionHeader
        title="Students"
        subtitle="Manage and view all student profiles and academic grades"
      />

      <DataTable columns={["ID", "Name", "Grade"]} data={students} />

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-primary mb-4">
          Featured Student
        </h2>
        <ProfileCard
          name="Tony Johnson"
          role="Grade 10 Student"
          image="https://via.placeholder.com/100"
        />
      </div>
    </div>
  );
}
