import { useEffect, useState } from 'react';
import { useCaseStore } from '../../store/useCaseStore';
import { generateRubrics } from '../../services/geminiService';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import RubricCard from '../RubricCard';

export default function Stage4RubricBuilder() {
  const { caseData, inputItems, rubrics, setRubrics, setLoading, loading, setError, setStage } = useCaseStore();
  const [instruction, setInstruction] = useState('');
  const [enabled, setEnabled] = useState({});

  const generate = async () => {
    try {
      setLoading('stage4', true);
      const out = await generateRubrics({ caseTitle: caseData.caseTitle, inputItems, instruction });
      setRubrics(out);
      setEnabled(Object.fromEntries(out.map((r) => [r.itemId, true])));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading('stage4', false);
    }
  };

  useEffect(() => {
    if (!rubrics.length && inputItems.length) generate();
  }, []);

  return (
    <div className="space-y-4">
      <Card className="space-y-3">
        <h2 className="text-xl font-bold text-gold">Define Assessment Rubrics</h2>
        <Input placeholder="Also evaluate students on..." value={instruction} onChange={(e) => setInstruction(e.target.value)} />
        <Button onClick={generate}>{loading.stage4 ? 'Generating...' : 'Regenerate Rubrics with Instruction →'}</Button>
      </Card>
      {rubrics.map((rubric) => (
        <RubricCard
          key={rubric.itemId}
          rubric={rubric}
          item={inputItems.find((i) => i.itemId === rubric.itemId)}
          enabled={enabled[rubric.itemId] ?? true}
          onToggle={() => setEnabled({ ...enabled, [rubric.itemId]: !(enabled[rubric.itemId] ?? true) })}
          onUpdate={(next) => setRubrics(rubrics.map((r) => (r.itemId === next.itemId ? next : r)))}
        />
      ))}
      <Button onClick={() => setStage(5)}>🏁 Finalize Case →</Button>
    </div>
  );
}
