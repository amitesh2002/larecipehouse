import { Card } from './ui/card';
import { Textarea } from './ui/textarea';

export default function RubricCard({ rubric, item, onUpdate, enabled, onToggle }) {
  return (
    <Card className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="font-semibold">{item?.label}</h4>
        <label className="text-xs">
          <input type="checkbox" checked={enabled} onChange={onToggle} className="mr-1" /> Enabled
        </label>
      </div>
      {rubric?.rubricLevels?.map((lvl, idx) => (
        <div key={lvl.level}>
          <p className="text-xs text-gold">{lvl.level} ({lvl.scoreRange})</p>
          <Textarea value={lvl.description} onChange={(e) => {
            const next = structuredClone(rubric);
            next.rubricLevels[idx].description = e.target.value;
            onUpdate(next);
          }} />
        </div>
      ))}
    </Card>
  );
}
