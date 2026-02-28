export function Toast({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="fixed bottom-4 right-4 z-50 rounded-lg border border-red-500 bg-red-950 p-4 text-sm text-red-100">
      <p>{message}</p>
      {onRetry && (
        <button className="mt-2 rounded bg-red-600 px-3 py-1 text-xs" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}
