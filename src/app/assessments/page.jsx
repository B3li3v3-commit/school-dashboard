import SectionHeader from "@/components/SectionHeader";
import Link from "next/link";

export default function AssessmentsPage() {
  const links = [
    { name: "1st Test Assessment", href: "/assessments/first-test" },
    { name: "2nd Test Assessment", href: "/assessments/second-test" },
    { name: "Exam Assessment", href: "/assessments/exam" },
  ];

  return (
    <div className="bg-gradient-to-br from-yellow-50 to-white p-6 rounded-2xl">
      <SectionHeader title="Assessments" subtitle="Track students’ test and exam performance" />
      <ul className="space-y-4">
        {links.map((link, i) => (
          <li key={i}>
            <Link
              href={link.href}
              className="block bg-white p-4 rounded-lg shadow hover:shadow-lg transition text-primary font-medium"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

