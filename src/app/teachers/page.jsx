import ProfileCard from "@/components/ProfileCard";
import Image from "next/image";

export default function TeachersPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Teachers</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ProfileCard
          name="Mr. Leonard Obila"
          role="Mathematics"
          image="/male-p.jpg"
        />
        <ProfileCard
          name="Mrs. Faith Nduka"
          role="English"
          image="/female-p.jpg"
        />

        <ProfileCard
          name="Mr. Joe Joseph"
          role="Chemistry"
          image="/male-p.jpg"
        />
        <ProfileCard
          name="Mrs. Praise Randy"
          role="Accounting"
          image="/female-p.jpg"
        />
        <ProfileCard
          name="Mr. Uzoma Peter"
          role="History"
          image="/male-p.jpg"
        />
        <ProfileCard
          name="Mrs. Harrieta Nzemeka"
          role="Home Econs"
          image="/female-p.jpg"
        />
      </div>
    </div>
  );
}
