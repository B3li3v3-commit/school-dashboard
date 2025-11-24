export async function GET() {
  const students = [
    { id: 1, name: "John Doe", grade: "10" },
    { id: 2, name: "Jane Smith", grade: "9" },
  ];
  return Response.json(students);
}
