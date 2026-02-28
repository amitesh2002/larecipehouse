import { useState } from 'react';
import { useCaseStore } from '../../store/useCaseStore';
import { generateCaseProposal } from '../../services/geminiService';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Select } from '../ui/select';
import { Textarea } from '../ui/textarea';

const subjects = [
  'Marketing Management', 'Operations Management', 'Strategic Management', 'Human Resource Management',
  'Financial Management', 'Organizational Behavior', 'Business Ethics', 'Supply Chain Management',
  'Entrepreneurship', 'Digital Transformation', 'Business Analytics', 'International Business'
];

export default function Stage1CaseIdeation() {
  const { caseData, setCaseIdeation, setStage, setLoading, loading, setError } = useCaseStore();
  const [subject, setSubject] = useState(subjects[0]);
  const [objective, setObjective] = useState('');
  const [revision, setRevision] = useState('');

  const generate = async () => {
    try {
      setLoading('stage1', true);
      const payload = await generateCaseProposal(subject, objective, revision);
      setCaseIdeation({ subject, teachingObjective: objective, caseData: payload });
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading('stage1', false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <h1 className="text-3xl font-bold text-gold">CaseForge</h1>
        <p className="text-slate-300">AI-powered Case Builder Tool for management education</p>
      </Card>
      <Card className="space-y-3">
        <label className="text-sm">Select Managerial Subject</label>
        <Select value={subject} onChange={(e) => setSubject(e.target.value)}>{subjects.map((s) => <option key={s}>{s}</option>)}</Select>
        <label className="text-sm">What do you want to teach?</label>
        <Textarea rows={5} placeholder="Describe the concept, dilemma, or situation you want students to explore..." value={objective} onChange={(e) => setObjective(e.target.value)} />
        <Button onClick={generate}>{loading.stage1 ? 'Generating...' : 'Generate Case →'}</Button>
      </Card>
      {caseData && (
        <Card className="space-y-4">
          <h2 className="text-2xl font-bold">{caseData.caseTitle}</h2>
          {caseData.storyline.split('\n').map((p, i) => <p key={i} className="text-slate-300">{p}</p>)}
          <div className="grid gap-2 md:grid-cols-2">
            {caseData.learningOutcomes.map((lo, i) => (
              <Card key={lo} className="bg-slate-950">
                <h4 className="font-semibold">{i + 1}. {lo}</h4>
                <p className="text-sm text-slate-400">{caseData.learningOutcomeDescriptions[i]}</p>
              </Card>
            ))}
          </div>
          <div className="space-y-2">{caseData.exhibits.map((ex) => <Card key={ex.exhibitId} className="bg-slate-950"><p className="font-semibold">{ex.exhibitId}: {ex.exhibitTitle}</p><p className="text-sm text-slate-400">{ex.exhibitDescription}</p></Card>)}</div>
          <Textarea placeholder="Suggest changes and regenerate..." value={revision} onChange={(e) => setRevision(e.target.value)} />
          <div className="flex gap-3">
            <Button onClick={() => setStage(2)}>✅ Approve & Continue</Button>
            <Button variant="outline" onClick={generate}>🔄 Regenerate</Button>
          </div>
        </Card>
      )}
    </div>
  );
}
