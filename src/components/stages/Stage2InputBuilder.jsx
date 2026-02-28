import { useState } from 'react';
import { useCaseStore } from '../../store/useCaseStore';
import { generateInputItems } from '../../services/geminiService';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Select } from '../ui/select';
import { Tabs } from '../ui/tabs';
import { Textarea } from '../ui/textarea';
import InputItemCard from '../InputItemCard';

const exhibitTypes = ['Financial Table', 'Operational Data Table', 'Market Data Table', 'Comparative Analysis Table', 'Timeline/Gantt Chart Data', 'Survey/Research Data Table', 'P&L Statement', 'Balance Sheet', 'Ratio Analysis Table', 'Org Chart Data', 'Custom'];

export default function Stage2InputBuilder() {
  const { caseData, inputItems, setInputItems, updateCaseData, setStage, setLoading, loading, setError } = useCaseStore();
  const [tab, setTab] = useState('Manual Builder');
  const [instruction, setInstruction] = useState('');

  const addManual = () => {
    const label = window.prompt('Question/Label');
    if (!label) return;
    const inputType = window.prompt('Input Type (numeric/text/dropdown/reasoning/calculation/percentage/yesno/ranking/mcq)', 'text');
    const marks = Number(window.prompt('Marks/Weightage', '5'));
    setInputItems([...inputItems, { itemId: `Q${String(inputItems.length + 1).padStart(2, '0')}`, label, inputType, hint: '', marks }]);
  };

  const runAiGenerate = async () => {
    try {
      setLoading('stage2ai', true);
      const output = await generateInputItems({
        caseTitle: caseData.caseTitle,
        caseDescription: caseData.caseDescription,
        learningOutcomes: caseData.learningOutcomes,
        exhibits: caseData.exhibits,
        prompt: instruction
      });
      setInputItems(output);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading('stage2ai', false);
    }
  };

  const updateExhibitType = (id, exhibitType) => {
    updateCaseData({ ...caseData, exhibits: caseData.exhibits.map((e) => (e.exhibitId === id ? { ...e, exhibitType } : e)) });
  };

  return (
    <div className="space-y-4">
      <Card><h2 className="text-xl font-bold text-gold">Define Student Input Items</h2></Card>
      <Card>
        <Tabs tabs={['Manual Builder', 'AI Generate']} activeTab={tab} setActiveTab={setTab} />
        {tab === 'Manual Builder' ? (
          <div className="space-y-3"><Button onClick={addManual}>Add Input Item</Button></div>
        ) : (
          <div className="space-y-3"><Textarea rows={4} value={instruction} onChange={(e) => setInstruction(e.target.value)} placeholder="Describe what you want students to solve or demonstrate..." /><Button onClick={runAiGenerate}>{loading.stage2ai ? 'Generating...' : 'Generate Input Items →'}</Button></div>
        )}
      </Card>
      <div className="space-y-3">{inputItems.map((item) => <InputItemCard key={item.itemId} item={item} onChange={(next) => setInputItems(inputItems.map((x) => (x.itemId === next.itemId ? next : x)))} onDelete={(id) => setInputItems(inputItems.filter((x) => x.itemId !== id))} />)}</div>
      <Card className="space-y-3">
        <h3 className="font-semibold">Assign Exhibit Types</h3>
        {caseData.exhibits.map((ex) => (
          <div key={ex.exhibitId} className="grid gap-2 md:grid-cols-2">
            <p>{ex.exhibitId} - {ex.exhibitTitle}</p>
            <Select value={ex.exhibitType || ''} onChange={(e) => updateExhibitType(ex.exhibitId, e.target.value)}>
              <option value="">Select type</option>
              {exhibitTypes.map((type) => <option key={type}>{type}</option>)}
            </Select>
          </div>
        ))}
      </Card>
      <Button onClick={() => setStage(3)}>💾 Save & Generate →</Button>
    </div>
  );
}
