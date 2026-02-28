export function Tabs({ tabs, activeTab, setActiveTab }) {
  return (
    <div className="mb-4 flex gap-2">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`rounded-md px-4 py-2 text-sm ${activeTab === tab ? 'bg-gold text-slate-950' : 'bg-slate-800 text-slate-100'}`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
