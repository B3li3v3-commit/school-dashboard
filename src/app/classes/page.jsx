import SectionHeader from "@/components/SectionHeader";
import DataTable from "@/components/DataTable";

export default function ClassesPage() {
  const classes = [
    { ID: 1, Class: "JSS 1", Students: 35 },
    { ID: 2, Class: "JSS 2", Students: 40 },
    { ID: 3, Class: "SS 1", Students: 45 },
    { ID: 4, Class: "SS 2", Students: 50 },
  ];

  return (
    <div className="bg-gradient-to-br from-purple-50 to-white p-6 rounded-2xl">
      <SectionHeader title="Classes" subtitle="All class sections in the school" />
      <DataTable
        columns={["ID", "Class", "Students"]}
        data={classes}
      />
    </div>
  );
}
