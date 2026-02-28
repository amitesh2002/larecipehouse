import ProgressBar from './components/ProgressBar';
import { Toast } from './components/ui/toast';
import Stage1CaseIdeation from './components/stages/Stage1CaseIdeation';
import Stage2InputBuilder from './components/stages/Stage2InputBuilder';
import Stage3ExhibitGeneration from './components/stages/Stage3ExhibitGeneration';
import Stage4RubricBuilder from './components/stages/Stage4RubricBuilder';
import Stage5PreviewExport from './components/stages/Stage5PreviewExport';
import { useCaseStore } from './store/useCaseStore';

function MissingKeyScreen() {
  return (
    <div className="mx-auto mt-24 max-w-xl rounded-xl border border-slate-700 bg-slate-900 p-8 text-center">
      <h1 className="text-3xl font-bold text-gold">CaseForge Setup Required</h1>
      <p className="mt-3 text-slate-300">Add <code>VITE_GEMINI_API_KEY</code> to your <code>.env</code> file and restart the app.</p>
    </div>
  );
}

export default function App() {
  const { currentStage, error, setError } = useCaseStore();
  const missingKey = !import.meta.env.VITE_GEMINI_API_KEY;

  if (missingKey) return <MissingKeyScreen />;

  return (
    <main className="min-h-screen bg-gradient-to-b from-navy to-slate-950 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <ProgressBar />
        {currentStage === 1 && <Stage1CaseIdeation />}
        {currentStage === 2 && <Stage2InputBuilder />}
        {currentStage === 3 && <Stage3ExhibitGeneration />}
        {currentStage === 4 && <Stage4RubricBuilder />}
        {currentStage === 5 && <Stage5PreviewExport />}
      </div>
      <Toast message={error} onRetry={() => setError(null)} />
    </main>
  );
}
