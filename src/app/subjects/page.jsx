import SectionHeader from "@/components/SectionHeader";
import DataTable from "@/components/DataTable";

export default function SubjectsPage() {
  const subjects = [
    { ID: 1, Subject: "Mathematics", Teacher: "Mr. James Carter" },
    { ID: 2, Subject: "English", Teacher: "Mrs. Lisa Green" },
    { ID: 3, Subject: "Physics", Teacher: "Dr. Emily White" },
    { ID: 4, Subject: "Chemistry", Teacher: "Mr. Robert Cole" },
  ];

  return (
    <div className="bg-gradient-to-br from-yellow-100 to-sky-200 p-6 rounded-2xl">
      <SectionHeader title="Subjects" subtitle="Manage all school subjects" />
      <DataTable
        columns={["ID", "Subject", "Teacher"]}
        data={subjects}
      />
    </div>
  );
}
