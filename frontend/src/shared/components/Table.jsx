// columns: [{ key, label, render? }]  render receives (value, row)
export default function Table({ columns, rows, empty = 'No records match this view.' }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-canvas text-muted">
          <tr>
            {columns.map(({ key, label }) => (
              <th scope="col" key={key} className="px-4 py-3 font-semibold whitespace-nowrap">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-line hover:bg-canvas">
              {columns.map(({ key, render }) => (
                <td key={key} className="px-4 py-2.5">
                  {render ? render(row[key], row) : (row[key] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && <p className="p-6 text-muted">{empty}</p>}
    </div>
  )
}