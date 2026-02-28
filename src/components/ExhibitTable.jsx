import { Card } from './ui/card';

export default function ExhibitTable({ exhibit, onCellEdit }) {
  return (
    <Card className="overflow-x-auto">
      <h4 className="mb-2 text-lg font-semibold text-gold">{exhibit.exhibitTitle}</h4>
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr>
            {exhibit.headers?.map((h) => (
              <th key={h} className="border border-slate-700 p-2 text-left">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {exhibit.rows?.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td key={cIdx} className="border border-slate-700 p-2">
                  {onCellEdit ? (
                    <input
                      className="w-full bg-transparent"
                      value={cell}
                      onChange={(e) => onCellEdit(exhibit.exhibitId, rIdx, cIdx, e.target.value)}
                    />
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-2 text-xs text-slate-400">Unit: {exhibit.unit} | Source: {exhibit.source}</p>
      <p className="text-xs text-slate-500">{exhibit.footnote}</p>
    </Card>
  );
}
