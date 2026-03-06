export default function ProgressBar({ step, total }: { step: number; total: number }) {
  const percentage = (step / total) * 100;

  return (
    <div className="h-1 w-full rounded-sm bg-divider">
      <div
        className="h-full rounded-sm bg-brand transition-all duration-300"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
