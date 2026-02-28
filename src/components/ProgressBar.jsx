import { useCaseStore } from '../store/useCaseStore';

const stages = ['Stage 1', 'Stage 2', 'Stage 3', 'Stage 4', 'Stage 5'];

export default function ProgressBar() {
  const { currentStage, setStage } = useCaseStore();

  const navigate = (idx) => {
    if (idx + 1 < currentStage && !window.confirm('Going back may overwrite AI-generated content. Continue?')) return;
    setStage(idx + 1);
  };

  return (
    <div className="mb-8 grid grid-cols-5 gap-2">
      {stages.map((stage, idx) => (
        <button
          key={stage}
          onClick={() => navigate(idx)}
          className={`rounded-md px-2 py-3 text-xs md:text-sm ${currentStage >= idx + 1 ? 'bg-gold text-slate-950' : 'bg-slate-800 text-slate-300'}`}
        >
          {stage}
        </button>
      ))}
    </div>
  );
}
