export default function DataTable({ columns, data }) {
  return (
    <div className="overflow-x-auto bg-sky-200 rounded-lg shadow">
      <table className="min-w-full divide-y divide-gray-300">
        <thead className="bg-primary text-white">
          <tr>
            {columns.map((col, i) => (
              <th
                key={i}
                className="px-6 py-3 text-left text-sm font-semibold uppercase tracking-wider"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white">
          {data.map((row, i) => (
            <tr key={i} className="hover:bg-gray-200 transition">
              {columns.map((col, j) => (
                <td
                  key={j}
                  className="px-6 py-3 text-sm text-black whitespace-nowrap"
                >
                  {row[col]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
