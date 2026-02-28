import { Card } from './ui/card';
import { Input } from './ui/input';

export default function InputItemCard({ item, onChange, onDelete }) {
  return (
    <Card className="space-y-2">
      <Input value={item.label} onChange={(e) => onChange({ ...item, label: e.target.value })} />
      <div className="grid grid-cols-2 gap-2">
        <Input value={item.inputType} onChange={(e) => onChange({ ...item, inputType: e.target.value })} />
        <Input type="number" value={item.marks} onChange={(e) => onChange({ ...item, marks: Number(e.target.value) })} />
      </div>
      <Input value={item.hint || ''} onChange={(e) => onChange({ ...item, hint: e.target.value })} />
      <button className="text-xs text-red-300" onClick={() => onDelete(item.itemId)}>Delete</button>
    </Card>
  );
}
