import Link from "next/link";

export default function Sidebar() {
    return (
        <aside className="w-64 bg-white shadow-lg h-screen sticky top-0">
            <div className="p-6 border-b">
                <h2 className="text-2xl font-bold text-primary">Believe</h2>
            </div>
            <nav className="mt-6">
                <ul className="space-y-2">
                    <li>
                        <Link href="/" className="block px-6 py-3 hover:bg-primary hover:text-sky-400 rounded-md">
                            Dashboard
                        </Link>
                    </li>
                    <li>
                        <Link href="/students" className="block px-6 py-3 hover:bg-primary hover:text-sky-400 rounded-md">
                            Students
                        </Link>
                    </li>
                    <li>
                        <Link href="/teachers" className="block px-6 py-3 hover:bg-primary hover:text-sky-400 rounded-md">
                            Teachers
                        </Link>
                    </li>
                    <li>
                        <Link href="#" className="block px-6 py-3 hover:bg-primary hover:text-sky-400 rounded-md">
                            Classes
                        </Link>
                    </li>
                    <li>
                        <Link href="#" className="block px-6 py-3 hover:bg-primary hover:text-sky-400 rounded-md">
                            Finance
                        </Link>
                    </li>
                    <li>
                        <Link href="/subjects" className="block px-6 py-3 hover:bg-primaryDark rounded-md">Subjects</Link>
                    </li>
                    <li>
                        <Link href="/classes" className="block px-6 py-3 hover:bg-primaryDark rounded-md">Classes</Link>
                    </li>
                    <li>
                        <Link href="/assessments" className="block px-6 py-3 hover:bg-primaryDark rounded-md">Assessments</Link>
                    </li>

                </ul>
            </nav>
        </aside>
    );
}
