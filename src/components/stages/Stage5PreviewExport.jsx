import { useRef } from 'react';
import { useCaseStore } from '../../store/useCaseStore';
import { validateCaseForgeJson } from '../../utils/jsonValidator';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import ExhibitTable from '../ExhibitTable';

export default function Stage5PreviewExport() {
  const fileRef = useRef(null);
  const { subject, caseData, generatedExhibits, inputItems, rubrics, importCase } = useCaseStore();

  const exported = {
    caseForgeVersion: '1.0',
    exportedAt: new Date().toISOString(),
    subject,
    caseTitle: caseData?.caseTitle,
    storyline: caseData?.storyline,
    learningOutcomes: caseData?.learningOutcomes || [],
    learningOutcomeDescriptions: caseData?.learningOutcomeDescriptions || [],
    caseDescription: caseData?.caseDescription,
    exhibits: generatedExhibits,
    inputItems,
    rubrics
  };

  const download = () => {
    const blob = new Blob([JSON.stringify(exported, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `caseforge-${Date.now()}.json`;
    a.click();
  };

  const upload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const data = JSON.parse(await file.text());
    const result = validateCaseForgeJson(data);
    if (!result.valid) return window.alert(`Invalid schema. Missing: ${result.missing.join(', ')}`);
    importCase(data);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="space-y-3">
        <h2 className="text-2xl font-bold">{caseData?.caseTitle}</h2>
        <p className="inline-block rounded bg-gold/20 px-2 py-1 text-xs text-gold">{subject}</p>
        {caseData?.storyline?.split('\n').map((p, i) => <p key={i} className="text-slate-300">{p}</p>)}
        <div className="space-y-1">{caseData?.learningOutcomes?.map((lo, i) => <p key={lo}><span className="text-gold">{i + 1}.</span> {lo}</p>)}</div>
        <div className="space-y-3">{generatedExhibits.map((ex) => <ExhibitTable key={ex.exhibitId} exhibit={ex} />)}</div>
        <div className="space-y-2">
          {inputItems.map((item) => <div key={item.itemId} className="rounded border border-slate-700 p-2"><p>{item.label}</p><input disabled className="mt-1 w-full rounded border border-slate-700 bg-slate-900 p-2" placeholder="Preview Mode" /></div>)}
          <button disabled className="w-full rounded bg-slate-700 py-2 text-sm">Submit (Preview Mode)</button>
        </div>
      </Card>
      <Card className="space-y-3">
        <h3 className="text-xl font-bold text-gold">Faculty Controls</h3>
        <Button onClick={download}>⬇️ Download Case JSON</Button>
        <Button variant="outline" onClick={() => fileRef.current?.click()}>⬆️ Upload Existing Case</Button>
        <input ref={fileRef} type="file" accept=".json" onChange={upload} className="hidden" />
        <p className="text-xs text-slate-400">Loaded rubrics: {rubrics.length}</p>
      </Card>
    </div>
  );
}
