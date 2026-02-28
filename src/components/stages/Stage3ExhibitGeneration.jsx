import { useCaseStore } from '../../store/useCaseStore';
import { generateExhibitData } from '../../services/geminiService';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import ExhibitTable from '../ExhibitTable';

export default function Stage3ExhibitGeneration() {
  const { caseData, generatedExhibits, setGeneratedExhibits, updateSingleExhibit, setLoading, loading, setError, setStage } = useCaseStore();

  const generateOne = async (exhibit) => {
    try {
      setLoading(`ex_${exhibit.exhibitId}`, true);
      const data = await generateExhibitData({ caseDescription: caseData.caseDescription, exhibit });
      const exists = generatedExhibits.some((x) => x.exhibitId === exhibit.exhibitId);
      if (exists) updateSingleExhibit(exhibit.exhibitId, data);
      else setGeneratedExhibits([...generatedExhibits, data]);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(`ex_${exhibit.exhibitId}`, false);
    }
  };

  const generateAll = async () => {
    for (const exhibit of caseData.exhibits) await generateOne(exhibit);
  };

  const editCell = (id, row, col, value) => {
    const exhibit = generatedExhibits.find((x) => x.exhibitId === id);
    if (!exhibit) return;
    const next = structuredClone(exhibit);
    next.rows[row][col] = value;
    updateSingleExhibit(id, next);
  };

  return (
    <div className="space-y-4">
      <Card className="flex items-center justify-between"><h2 className="text-xl font-bold text-gold">Exhibit Generation</h2><Button onClick={generateAll}>Generate All Exhibits</Button></Card>
      {caseData.exhibits.map((ex) => {
        const data = generatedExhibits.find((g) => g.exhibitId === ex.exhibitId);
        return (
          <Card key={ex.exhibitId} className="space-y-3">
            <div className="flex items-center justify-between">
              <h3>{ex.exhibitTitle}</h3>
              <Button variant="outline" onClick={() => generateOne(ex)}>🔄 Regenerate</Button>
            </div>
            {loading[`ex_${ex.exhibitId}`] ? <p className="animate-pulse text-sm text-slate-400">Generating exhibit data for {ex.exhibitTitle}...</p> : data ? <ExhibitTable exhibit={data} onCellEdit={editCell} /> : <p className="text-sm text-slate-500">Not generated yet.</p>}
          </Card>
        );
      })}
      <Button onClick={() => setStage(4)}>✅ Confirm Exhibits →</Button>
    </div>
  );
}
